import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { doc, getDoc, serverTimestamp, setDoc, writeBatch } from "firebase/firestore";
import { categoryLabels, type Lang } from "@/lib/content";
import { auth, db } from "@/lib/firebase";
import { sections as defaultSections, type Section } from "@/lib/menu-data";

export type MenuLabel = Record<Lang, string>;
export type MenuSubcategory = { key: string; categoryKey: string; label?: MenuLabel };
export type MenuSection = { key: string; label?: MenuLabel; subcategories: MenuSubcategory[] };
// Keep the structure document inside the already-readable menuCategories collection
// so existing deployments do not need a new collection rule just to show categories.
const STRUCTURE_REF = doc(db, "menuCategories", "menu-structure-config");

export async function fetchMenuSections(): Promise<MenuSection[]> {
  const snapshot = await getDoc(STRUCTURE_REF);
  if (!snapshot.exists()) return defaultSections as MenuSection[];
  const stored = snapshot.data().data?.sections;
  return Array.isArray(stored) ? stored as MenuSection[] : defaultSections as MenuSection[];
}

export function useMenuSections() {
  return useQuery({ queryKey: ["menu-structure"], queryFn: fetchMenuSections, staleTime: 60_000 });
}

export function menuLabel(key: string, lang: Lang, custom?: MenuLabel) {
  return custom?.[lang] || categoryLabels[key]?.[lang] || key;
}

export async function addMenuSubcategory(sectionKey: string, label: MenuLabel) {
  await auth.authStateReady();
  if (!auth.currentUser) throw new Error("Vous devez être connecté.");
  const slug = label.fr.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!slug) throw new Error("Le nom français est obligatoire.");
  const current = await fetchMenuSections();
  const section = current.find((item) => item.key === sectionKey);
  if (!section) throw new Error("Catégorie introuvable.");
  const key = slug;
  if (current.some((item) => item.subcategories.some((sub) => sub.categoryKey === key))) {
    throw new Error("Une sous-catégorie avec ce nom existe déjà.");
  }
  const next = current.map((item) => item.key === sectionKey
    ? { ...item, subcategories: [...item.subcategories, { key, categoryKey: key, label }] }
    : item);
  await setDoc(doc(db, "menuCategories", key), { data: [], updatedAt: serverTimestamp() });
  await setDoc(STRUCTURE_REF, { data: { sections: next }, updatedAt: serverTimestamp() });
  return next;
}

export function useAddMenuSubcategory() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ sectionKey, label }: { sectionKey: string; label: MenuLabel }) =>
      addMenuSubcategory(sectionKey, label),
    onSuccess: (sections) => client.setQueryData(["menu-structure"], sections),
  });
}

export async function deleteMenuSubcategory(categoryKey: string) {
  await auth.authStateReady();
  if (!auth.currentUser) throw new Error("Vous devez être connecté.");
  const current = await fetchMenuSections();
  const next = current.map((section) => ({
    ...section,
    subcategories: section.subcategories.filter((subcategory) => subcategory.categoryKey !== categoryKey),
  }));
  if (next.every((section, index) => section.subcategories.length === current[index].subcategories.length)) {
    throw new Error("Sous-catégorie introuvable.");
  }

  const batch = writeBatch(db);
  batch.set(STRUCTURE_REF, { data: { sections: next }, updatedAt: serverTimestamp() });
  batch.delete(doc(db, "menuCategories", categoryKey));
  await batch.commit();
  return next;
}

export function useDeleteMenuSubcategory() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: deleteMenuSubcategory,
    onSuccess: async (sections, categoryKey) => {
      client.setQueryData(["menu-structure"], sections);
      await client.invalidateQueries({ queryKey: ["menu", categoryKey] });
    },
  });
}

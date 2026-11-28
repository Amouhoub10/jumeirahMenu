import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { auth, db } from "./firebase";

import { menuData, type MenuItem } from "./menu-data";



export type CategoryData = unknown;



/** Firestore rejects `undefined` values — strip them before write. */

function sanitizeForFirestore<T>(value: T): T {

  return JSON.parse(JSON.stringify(value)) as T;

}

async function requireAuthUser() {

  await auth.authStateReady();

  const user = auth.currentUser;

  if (!user) {

    throw new Error("Vous devez être connecté pour modifier le menu.");

  }

  await user.getIdToken(true);

  return user;

}



function staticCategory(categoryKey: string): CategoryData | undefined {

  return (menuData.menu as Record<string, CategoryData>)[categoryKey];

}



export async function fetchCategory(categoryKey: string): Promise<CategoryData | undefined> {

  const snap = await getDoc(doc(db, "menuCategories", categoryKey));

  if (snap.exists()) {

    return snap.data().data as CategoryData;

  }

  return staticCategory(categoryKey);

}



export async function saveCategory(categoryKey: string, data: CategoryData) {

  await requireAuthUser();

  await setDoc(

    doc(db, "menuCategories", categoryKey),

    { data: sanitizeForFirestore(data), updatedAt: serverTimestamp() },

    { merge: true },

  );

}



export function isMenuItemArray(data: CategoryData): data is MenuItem[] {

  return Array.isArray(data);

}



export function useCategoryData(categoryKey: string) {

  return useQuery({

    queryKey: ["menu", categoryKey],

    queryFn: () => fetchCategory(categoryKey),

    staleTime: 5 * 60 * 1000,

  });

}



export function useSaveCategory(categoryKey: string) {

  const qc = useQueryClient();

  return useMutation({

    mutationFn: (data: CategoryData) => saveCategory(categoryKey, data),

    onSuccess: () => {

      qc.invalidateQueries({ queryKey: ["menu", categoryKey] });

    },

  });

}

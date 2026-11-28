import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Trash2 } from "lucide-react";
import { AdminUserActions } from "@/components/admin/user-actions";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { categoryLabels } from "@/lib/content";
import { sections } from "@/lib/menu-data";
import { languages, type Lang } from "@/lib/content";
import { menuLabel, useAddMenuSubcategory, useDeleteMenuSubcategory, useMenuSections, type MenuLabel } from "@/lib/menu-structure";
import { useState } from "react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const { logOut } = useAuth();
  const navigate = useNavigate();
  const { data: menuSections = sections } = useMenuSections();
  const addSubcategory = useAddMenuSubcategory();
  const deleteSubcategory = useDeleteMenuSubcategory();
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [labels, setLabels] = useState<MenuLabel>({ fr: "", en: "", ar: "", nl: "", es: "" });
  const [addError, setAddError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const handleDeleteSubcategory = async (categoryKey: string, label: string) => {
    if (!window.confirm(`Supprimer « ${label} » et tous ses plats du menu ? Cette action est définitive.`)) return;
    setDeleteError("");
    try {
      await deleteSubcategory.mutateAsync(categoryKey);
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "Impossible de supprimer la sous-catégorie.");
    }
  };

  const submitSubcategory = async (sectionKey: string) => {
    setAddError("");
    try {
      await addSubcategory.mutateAsync({ sectionKey, label: labels });
      setAddingTo(null);
      setLabels({ fr: "", en: "", ar: "", nl: "", es: "" });
    } catch (error) {
      setAddError(error instanceof Error ? error.message : "Impossible d'ajouter la sous-catégorie.");
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-5 py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-10">
        <div>
          <h1 className="font-serif text-3xl text-navy tracking-wider">Menu Admin</h1>
          <p className="text-sm text-navy/60 mt-1">Gérer les catégories et les plats</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <AdminUserActions />
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              await logOut();
              navigate({ to: "/admin/login" });
            }}
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </Button>
        </div>
      </header>

      <div className="space-y-8">
        {menuSections.map((section) => (
          <section key={section.key}>
            <h2 className="text-xs uppercase tracking-[0.2em] text-gold mb-3">
              {menuLabel(section.key, "fr", section.label)}
            </h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {section.subcategories.map((sub) => (
                <li key={sub.categoryKey} className="flex items-center gap-2">
                  <Link
                    to="/admin/menu/$categoryKey"
                    params={{ categoryKey: sub.categoryKey }}
                    className="min-w-0 flex-1 rounded-lg border border-border/70 bg-paper px-4 py-3 text-sm text-navy hover:border-navy/40 hover:bg-navy/5 transition-colors"
                  >
                    {menuLabel(sub.key, "fr", sub.label)}
                  </Link>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Supprimer ${menuLabel(sub.key, "fr", sub.label)}`}
                    title="Supprimer la sous-catégorie"
                    disabled={deleteSubcategory.isPending}
                    className="shrink-0 text-destructive hover:bg-destructive/10"
                    onClick={() => void handleDeleteSubcategory(sub.categoryKey, menuLabel(sub.key, "fr", sub.label))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
            {deleteError && <p role="alert" className="mt-2 text-sm text-destructive">{deleteError}</p>}
            <div className="mt-3">
              {addingTo !== section.key ? (
                <Button variant="outline" size="sm" onClick={() => { setAddingTo(section.key); setAddError(""); }}>
                  + Ajouter une sous-catégorie
                </Button>
              ) : (
                <div className="rounded-lg border border-border/70 bg-paper p-4 space-y-3">
                  <p className="text-sm font-medium text-navy">Nouvelle sous-catégorie</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {languages.map(({ code, label }) => (
                      <label key={code} className="space-y-1 text-xs text-navy/70">
                        {label}{code === "fr" ? " (obligatoire)" : ""}
                        <input
                          value={labels[code as Lang]}
                          dir={code === "ar" ? "rtl" : "ltr"}
                          onChange={(event) => setLabels((old) => ({ ...old, [code]: event.target.value }))}
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-navy"
                        />
                      </label>
                    ))}
                  </div>
                  {addError && <p role="alert" className="text-sm text-destructive">{addError}</p>}
                  <div className="flex gap-2">
                    <Button size="sm" disabled={addSubcategory.isPending || !labels.fr.trim()} onClick={() => void submitSubcategory(section.key)}>
                      {addSubcategory.isPending ? "Ajout…" : "Créer"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setAddingTo(null)}>Annuler</Button>
                  </div>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

import { createFileRoute, Link, useBlocker } from "@tanstack/react-router";
import { ChevronLeft, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ItemArrayEditor } from "@/components/admin/item-editor";
import { Button } from "@/components/ui/button";
import { categoryLabels, languages, type Lang } from "@/lib/content";
import {
  isMenuItemArray,
  useCategoryData,
  useSaveCategory,
  type CategoryData,
} from "@/lib/menu-api";
import { type MenuItem } from "@/lib/menu-data";
import { menuLabel, useMenuSections } from "@/lib/menu-structure";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/admin/menu/$categoryKey")({
  component: AdminCategoryPage,
});

function AdminCategoryPage() {
  const { categoryKey } = Route.useParams();
  const { data, isLoading, isError, refetch } = useCategoryData(categoryKey);
  const { data: menuSections = [] } = useMenuSections();
  const save = useSaveCategory(categoryKey);
  const [local, setLocal] = useState<CategoryData | undefined>(undefined);
  const isDirty = local !== undefined && data !== undefined &&
    JSON.stringify(local) !== JSON.stringify(data);

  useBlocker({
    shouldBlockFn: () =>
      window.confirm("Vous avez des modifications non enregistrées. Quitter cette page ?"),
    enableBeforeUnload: isDirty,
    disabled: !isDirty,
  });

  const customLabel = menuSections.flatMap((section) => section.subcategories)
    .find((subcategory) => subcategory.categoryKey === categoryKey)?.label;
  const displayLabel = menuLabel(categoryKey, "fr", customLabel) || categoryLabels[categoryKey]?.fr || categoryKey;

  useEffect(() => {
    if (data !== undefined) setLocal(structuredClone(data));
  }, [data]);

  if (isLoading) {
    return <p className="p-10 text-center text-navy/60">Chargement…</p>;
  }

  if (isError || local === undefined) {
    return (
      <main className="mx-auto max-w-xl px-5 py-16 text-center">
        <p className="text-destructive">Impossible de charger cette catégorie.</p>
        <p className="mt-2 text-sm text-navy/60">
          Vérifiez votre connexion puis réessayez. Si le problème persiste, vos permissions ou la
          configuration Firebase peuvent être en cause.
        </p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-4 rounded-md border border-border px-4 py-2 text-sm text-navy hover:bg-navy/5"
        >
          Réessayer
        </button>
      </main>
    );
  }

  const handleSave = () => {
    if (local !== undefined) save.mutate(local);
  };

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <Link
        to="/admin"
        className="inline-flex items-center gap-1 text-sm text-navy/70 hover:text-navy mb-6"
      >
        <ChevronLeft className="h-4 w-4" />
        Retour
      </Link>

      <h1 className="font-serif text-2xl text-navy mb-8">{displayLabel}</h1>

      {isDirty && (
        <p role="status" className="mb-5 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Modifications non enregistrées. Enregistrez avant de quitter cette page.
        </p>
      )}

      {isMenuItemArray(local) && (
        <ItemArrayEditor
          items={local}
          onChange={(items) => setLocal(items)}
          onSave={handleSave}
          saving={save.isPending}
        />
      )}

      {!isMenuItemArray(local) && typeof local === "object" && local !== null && (
        <ComplexCategoryEditor data={local} onChange={setLocal} onSave={handleSave} saving={save.isPending} />
      )}

      {save.isSuccess && (
        <p className="mt-4 text-sm text-green-700">Enregistré avec succès.</p>
      )}
      {save.isError && (
        <p className="mt-4 text-sm text-destructive">
          Erreur lors de l&apos;enregistrement. Vérifiez vos permissions Firestore.
        </p>
      )}
    </main>
  );
}

function ComplexCategoryEditor({
  data,
  onChange,
  onSave,
  saving,
}: {
  data: Record<string, unknown>;
  onChange: (data: CategoryData) => void;
  onSave: () => void;
  saving: boolean;
}) {
  const updateField = <K extends string>(key: K, value: unknown) => {
    onChange({ ...data, [key]: value });
  };

  const sections: { key: string; label: string; items: MenuItem[] }[] = [];

  if (Array.isArray(data.plats)) {
    sections.push({ key: "plats", label: "Plats", items: data.plats as MenuItem[] });
  }
  if (Array.isArray(data.normaux)) {
    sections.push({ key: "normaux", label: "Jus normaux", items: data.normaux as MenuItem[] });
  }
  if (Array.isArray(data.presses)) {
    sections.push({ key: "presses", label: "Jus pressés", items: data.presses as MenuItem[] });
  }
  return (
    <div className="space-y-10">
      {typeof data.prix === "number" && (
        <div className="space-y-1 max-w-xs">
          <label className="text-xs font-medium text-navy">Prix fixe (DH)</label>
          <input
            type="number"
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
            value={data.prix}
            onChange={(e) => updateField("prix", Number(e.target.value))}
          />
        </div>
      )}

      {typeof data.prix_boule === "number" && (
        <div className="space-y-1 max-w-xs">
          <label className="text-xs font-medium text-navy">Prix par boule (DH)</label>
          <input
            type="number"
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
            value={data.prix_boule}
            onChange={(e) => updateField("prix_boule", Number(e.target.value))}
          />
        </div>
      )}

      {Array.isArray(data.types) && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-medium text-navy">Types de pâtes</h3>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => updateField("types", [...data.types as unknown[], { fr: "", en: "", ar: "", nl: "", es: "" }])}
              >
                <Plus className="h-4 w-4" />
                Ajouter
              </Button>
              <Button type="button" size="sm" onClick={onSave} disabled={saving}>
                <Save className="h-4 w-4" />
                {saving ? "Enregistrement…" : "Enregistrer"}
              </Button>
            </div>
          </div>
          {data.types.map((item, index) => {
            const localized = (typeof item === "object" && item !== null ? item : {}) as Partial<Record<Lang, string>>;
            return (
              <div key={index} className="rounded-lg border border-border/70 bg-paper p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h4 className="text-sm font-medium text-navy">
                    {localized.fr?.trim() || `Type ${index + 1}`}
                  </h4>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Supprimer le type ${index + 1}`}
                    className="text-destructive"
                    onClick={() => updateField("types", data.types.filter((_, typeIndex) => typeIndex !== index))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {languages.map(({ code, label }) => (
                    <label key={code} className="space-y-1 text-xs font-medium text-navy">
                      {label}
                      <input
                        value={localized[code] ?? ""}
                        dir={code === "ar" ? "rtl" : "ltr"}
                        onChange={(event) => {
                          const nextTypes = [...data.types as unknown[]];
                          nextTypes[index] = { ...localized, [code]: event.target.value };
                          updateField("types", nextTypes);
                        }}
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
                      />
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {Array.isArray(data.options) && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-medium text-navy">Options du menu enfants</h3>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => updateField("options", [...data.options as unknown[], { fr: "", en: "", ar: "", nl: "", es: "" }])}
              >
                <Plus className="h-4 w-4" />
                Ajouter
              </Button>
              <Button type="button" size="sm" onClick={onSave} disabled={saving}>
                <Save className="h-4 w-4" />
                {saving ? "Enregistrement…" : "Enregistrer"}
              </Button>
            </div>
          </div>
          {data.options.map((option, index) => {
            const localized = (typeof option === "object" && option !== null ? option : {}) as Partial<Record<Lang, string>>;
            return (
              <div key={index} className="rounded-lg border border-border/70 bg-paper p-4 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-medium text-navy">
                    {localized.fr?.trim() || `Option ${index + 1}`}
                  </h4>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Supprimer l'option ${index + 1}`}
                    className="text-destructive"
                    onClick={() => updateField("options", data.options.filter((_, optionIndex) => optionIndex !== index))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {languages.map(({ code, label }) => (
                    <label key={code} className="space-y-1 text-xs font-medium text-navy">
                      {label}
                      <Textarea
                        rows={2}
                        value={localized[code] ?? ""}
                        dir={code === "ar" ? "rtl" : "ltr"}
                        onChange={(event) => {
                          const nextOptions = [...data.options as unknown[]];
                          nextOptions[index] = { ...localized, [code]: event.target.value };
                          updateField("options", nextOptions);
                        }}
                      />
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {sections.map(({ key, label, items }) => (
        <ItemArrayEditor
          key={key}
          label={label}
          items={items}
          onChange={(next) => updateField(key, next)}
          onSave={onSave}
          saving={saving}
        />
      ))}

    </div>
  );
}

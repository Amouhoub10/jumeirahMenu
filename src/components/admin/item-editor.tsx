import { type Lang, languages } from "@/lib/content";
import { type MenuItem } from "@/lib/menu-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";

const emptyNom = (): Record<Lang, string> => ({
  fr: "",
  en: "",
  ar: "",
  nl: "",
  es: "",
});

export function emptyMenuItem(): MenuItem {
  return { nom: emptyNom() };
}

type ItemArrayEditorProps = {
  items: MenuItem[];
  onChange: (items: MenuItem[]) => void;
  onSave: () => void;
  saving: boolean;
  label?: string;
};

export function ItemArrayEditor({
  items,
  onChange,
  onSave,
  saving,
  label = "Plats",
}: ItemArrayEditorProps) {
  const [expanded, setExpanded] = useState<number | null>(null);

  const updateItem = (index: number, patch: Partial<MenuItem>) => {
    const next = items.map((item, i) => (i === index ? { ...item, ...patch } : item));
    onChange(next);
  };

  const updateNom = (index: number, lang: Lang, value: string) => {
    const item = items[index];
    updateItem(index, { nom: { ...item.nom, [lang]: value } });
  };

  const addItem = () => {
    onChange([...items, emptyMenuItem()]);
    setExpanded(items.length);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
    setExpanded(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-navy">{label}</h3>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" onClick={addItem}>
            <Plus className="h-4 w-4" />
            Ajouter
          </Button>
          <Button type="button" size="sm" onClick={onSave} disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Enregistrement…" : "Enregistrer"}
          </Button>
        </div>
      </div>

      {items.length === 0 && (
        <p className="text-sm text-navy/50 italic">Aucun élément. Cliquez sur Ajouter.</p>
      )}

      <ul className="space-y-3">
        {items.map((item, index) => (
          <li
            key={index}
            className="rounded-lg border border-border/70 bg-paper p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <button
                type="button"
                className="text-left flex-1"
                onClick={() => setExpanded(expanded === index ? null : index)}
              >
                <span className="font-medium text-navy">
                  {item.nom.fr || item.nom.en || `Élément ${index + 1}`}
                </span>
                {typeof item.prix === "number" && (
                  <span className="ml-2 text-sm text-gold">{item.prix} DH</span>
                )}
              </button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-destructive shrink-0"
                onClick={() => removeItem(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {expanded === index && (
              <div className="mt-4 space-y-4 border-t border-border/50 pt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  {languages.map(({ code, label: langLabel }) => (
                    <div key={code} className="space-y-1">
                      <Label className="text-xs">{langLabel}</Label>
                      <Input
                        value={item.nom[code]}
                        onChange={(e) => updateNom(index, code, e.target.value)}
                        dir={code === "ar" ? "rtl" : "ltr"}
                      />
                    </div>
                  ))}
                </div>
                <div className="space-y-1 max-w-xs">
                  <Label className="text-xs">Prix (DH)</Label>
                  <Input
                    type="number"
                    value={item.prix ?? ""}
                    onChange={(e) =>
                      updateItem(index, {
                        prix: e.target.value === "" ? undefined : Number(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs">Description</Label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {languages.map(({ code, label: langLabel }) => (
                      <div key={code} className="space-y-1">
                        <Label className="text-xs">{langLabel}</Label>
                        <Textarea
                          rows={2}
                          value={item.description?.[code] ?? ""}
                          dir={code === "ar" ? "rtl" : "ltr"}
                          onChange={(e) =>
                            updateItem(index, {
                              description: {
                                ...(item.description ?? emptyNom()),
                                [code]: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

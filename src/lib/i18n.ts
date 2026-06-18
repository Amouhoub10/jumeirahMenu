export type Lang = "fr" | "en" | "ar" | "nl";

export const languages: { code: Lang; label: string; flag: string; native: string }[] = [
  { code: "fr", label: "Français", flag: "🇫🇷", native: "Français" },
  { code: "en", label: "English", flag: "🇬🇧", native: "English" },
  { code: "ar", label: "العربية", flag: "🇸🇦", native: "العربية" },
  { code: "nl", label: "Nederlands", flag: "🇳🇱", native: "Nederlands" },
];

type Dict = Record<string, { fr: string; en: string; ar: string; nl: string }>;

export const t: Dict = {
  select_language: { fr: "Veuillez sélectionner votre langue", en: "Please select your language", ar: "الرجاء اختيار لغتك", nl: "Selecteer uw taal" },
  menu: { fr: "Menu", en: "Menu", ar: "القائمة", nl: "Menu" },
  home: { fr: "Accueil", en: "Home", ar: "الرئيسية", nl: "Home" },
  back: { fr: "Retour", en: "Back", ar: "رجوع", nl: "Terug" },
  currency: { fr: "DH", en: "DH", ar: "د.م.", nl: "DH" },
  tagline: { fr: "Restaurant & Café", en: "Restaurant & Café", ar: "مطعم ومقهى", nl: "Restaurant & Café" },
  est: { fr: "Carte", en: "Menu", ar: "قائمة الطعام", nl: "Menukaart" },
  sauces_au_choix: { fr: "Sauces au choix", en: "Sauces to choose", ar: "اختر الصلصة", nl: "Sauzen naar keuze" },
  types_de_pates: { fr: "Types de pâtes au choix", en: "Pasta types", ar: "أنواع المعكرونة", nl: "Pasta types" },
  parfums: { fr: "Parfums", en: "Flavours", ar: "النكهات", nl: "Smaken" },
  par_boule: { fr: "la boule", en: "per scoop", ar: "الكرة الواحدة", nl: "per bolletje" },
  milk_shake: { fr: "Milk-shake", en: "Milkshake", ar: "ميلك شيك", nl: "Milkshake" },
  extra_gingembre: { fr: "Extra gingembre", en: "Extra ginger", ar: "زنجبيل إضافي", nl: "Extra gember" },
  presses: { fr: "Jus pressés", en: "Pressed juices", ar: "عصائر معصورة", nl: "Geperste sappen" },
  options: { fr: "Options", en: "Options", ar: "الخيارات", nl: "Opties" },
};

// Section / category translations
export const cat: Record<string, { fr: string; en: string; ar: string; nl: string }> = {
  // sections
  petit_dejeuner_section: { fr: "Petit-déjeuner & Brunch", en: "Breakfast & Brunch", ar: "الإفطار", nl: "Ontbijt & Brunch" },
  entrees_section: { fr: "Entrées", en: "Starters", ar: "المقبلات", nl: "Voorgerechten" },
  plats_section: { fr: "Plats principaux", en: "Main Courses", ar: "الأطباق الرئيسية", nl: "Hoofdgerechten" },
  pates_pizzas_section: { fr: "Pâtes & Pizzas", en: "Pasta & Pizza", ar: "المعكرونة والبيتزا", nl: "Pasta & Pizza" },
  snacks_section: { fr: "Snacks & Sandwichs", en: "Snacks & Sandwiches", ar: "الوجبات الخفيفة", nl: "Snacks & Broodjes" },
  enfants_section: { fr: "Menu Enfants", en: "Kids' Menu", ar: "قائمة الأطفال", nl: "Kindermenu" },
  desserts_section: { fr: "Desserts", en: "Desserts", ar: "الحلويات", nl: "Desserts" },
  boissons_section: { fr: "Boissons", en: "Drinks", ar: "المشروبات", nl: "Dranken" },

  // categories
  omelettes: { fr: "Omelettes", en: "Omelettes", ar: "أومليت", nl: "Omeletten" },
  croques: { fr: "Croques", en: "Croques", ar: "كروك", nl: "Croques" },
  oeufs_au_plat: { fr: "Œufs au plat", en: "Fried Eggs", ar: "بيض مقلي", nl: "Gebakken eieren" },
  brunchs: { fr: "Brunchs", en: "Brunch", ar: "برانش", nl: "Brunch" },
  entrees_froides: { fr: "Entrées froides", en: "Cold Starters", ar: "مقبلات باردة", nl: "Koude voorgerechten" },
  entrees_chaudes: { fr: "Entrées chaudes", en: "Hot Starters", ar: "مقبلات ساخنة", nl: "Warme voorgerechten" },
  viandes: { fr: "Viandes", en: "Meats", ar: "اللحوم", nl: "Vlees" },
  poulet: { fr: "Poulet", en: "Chicken", ar: "الدجاج", nl: "Kip" },
  poissons: { fr: "Poissons", en: "Fish", ar: "الأسماك", nl: "Vis" },
  garnitures: { fr: "Garnitures", en: "Sides", ar: "أطباق جانبية", nl: "Bijgerechten" },
  pates: { fr: "Pâtes", en: "Pasta", ar: "معكرونة", nl: "Pasta" },
  pizzas: { fr: "Pizzas", en: "Pizzas", ar: "بيتزا", nl: "Pizza's" },
  burgers: { fr: "Burgers", en: "Burgers", ar: "برغر", nl: "Burgers" },
  wraps: { fr: "Wraps", en: "Wraps", ar: "راب", nl: "Wraps" },
  tacos: { fr: "Tacos", en: "Tacos", ar: "تاكو", nl: "Taco's" },
  panini: { fr: "Panini", en: "Panini", ar: "بانيني", nl: "Panini" },
  risotto: { fr: "Risotto", en: "Risotto", ar: "ريزوتو", nl: "Risotto" },
  wok: { fr: "Wok", en: "Wok", ar: "ووك", nl: "Wok" },
  crepes_sucrees: { fr: "Crêpes sucrées", en: "Sweet Crêpes", ar: "كريب حلو", nl: "Zoete crêpes" },
  crepes_speciales: { fr: "Crêpes spéciales", en: "Special Crêpes", ar: "كريب خاص", nl: "Speciale crêpes" },
  crepes_salees: { fr: "Crêpes salées", en: "Savoury Crêpes", ar: "كريب مالح", nl: "Hartige crêpes" },
  gaufres: { fr: "Gaufres", en: "Waffles", ar: "وافل", nl: "Wafels" },
  pancakes: { fr: "Pancakes", en: "Pancakes", ar: "بانكيك", nl: "Pannenkoeken" },
  patisserie: { fr: "Pâtisserie", en: "Pastries", ar: "حلويات", nl: "Gebak" },
  glaces: { fr: "Glaces", en: "Ice Cream", ar: "آيس كريم", nl: "IJs" },
  jus: { fr: "Jus", en: "Juices", ar: "العصائر", nl: "Sappen" },
  smoothies: { fr: "Smoothies", en: "Smoothies", ar: "سموذي", nl: "Smoothies" },
  detox: { fr: "Detox", en: "Detox", ar: "ديتوكس", nl: "Detox" },
  mojitos: { fr: "Mojitos", en: "Mojitos", ar: "موهيتو", nl: "Mojito's" },
  boissons_fraiches: { fr: "Boissons fraîches", en: "Cold Drinks", ar: "مشروبات باردة", nl: "Koude dranken" },
  boissons_chaudes: { fr: "Boissons chaudes", en: "Hot Drinks", ar: "مشروبات ساخنة", nl: "Warme dranken" },
  thes: { fr: "Thés & Infusions", en: "Teas & Infusions", ar: "الشاي", nl: "Thee & Infusies" },
  petit_dejeuner: { fr: "Formules petit-déjeuner", en: "Breakfast Sets", ar: "وجبات الإفطار", nl: "Ontbijtmenu's" },
  extras_petit_dejeuner: { fr: "Extras petit-déjeuner", en: "Breakfast Extras", ar: "إضافات الإفطار", nl: "Ontbijt extra's" },
  formule_enfants: { fr: "Formule Enfants", en: "Kids' Menu", ar: "قائمة الأطفال", nl: "Kindermenu" },
  extras_plats: { fr: "Extras plats", en: "Dish Extras", ar: "إضافات", nl: "Extra's" },
};

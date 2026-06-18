export type MenuItem = {
  nom: string;
  prix?: number;
  description?: string;
  ingredients?: string;
};

export type CategoryKey = string;

export const menuData = {
  restaurant: "Jumeirah",
  menu: {
    omelettes: [
      { nom: "Omelette nature", prix: 26 },
      { nom: "Omelette au fromage", prix: 32 },
      { nom: "Omelette à la dinde fumée", prix: 36 },
      { nom: "Omelette aux champignons", prix: 35 },
      { nom: "Omelette végétarienne", prix: 35 },
      { nom: "Omelette au khlii", prix: 36 },
      { nom: "Omelette aux crevettes", prix: 50 },
    ],
    croques: [
      { nom: "Croque dinde-fromage", prix: 35 },
      { nom: "Croque fromage Edam", prix: 30 },
      { nom: "Croque Jumaira (saumon)", prix: 45 },
      { nom: "Croque Madame", prix: 45 },
      { nom: "Croque Monsieur", prix: 40 },
    ],
    oeufs_au_plat: [
      { nom: "1 œuf au plat", prix: 16 },
      { nom: "2 œufs au plat", prix: 22 },
      { nom: "3 œufs au plat", prix: 28 },
      { nom: "1 œuf au khlii", prix: 24 },
      { nom: "2 œufs au khlii", prix: 30 },
      { nom: "3 œufs au khlii", prix: 36 },
    ],
    brunchs: [
      { nom: "Jumeirah", prix: 65, description: "Deux œufs pochés, fromage tartiné, épinard, saumon fumé, sauce hollandaise" },
      { nom: "Eggs Benedict", prix: 60, description: "Deux œufs pochés, bacon de bœuf, sauce hollandaise" },
      { nom: "Friend Eggs Avocat", prix: 55, description: "Deux œufs, guacamole, smoked turkey" },
    ],
    entrees_froides: [
      { nom: "Salade Maison", prix: 78, description: "Fruits de mer, tomates cerises, quinoa, avocat, mangue, ananas, fruits secs, sauce du Chef" },
      { nom: "Salade Niçoise", prix: 65, description: "Salade verte, tomates cerises, oignon, haricots verts, œuf, maïs, thon, olives, anchois, poivrons rouge et vert, sauce vinaigrette" },
      { nom: "Tartare de Saumon", prix: 80, description: "Saumon frais, ciboulette, avocat, mangue, échalote" },
      { nom: "Salade César", prix: 68, description: "Poulet, tomates cerises, salade romaine, croûtons, parmesan, œuf, anchois, sauce César" },
      { nom: "Salade Pêcheur", prix: 75, description: "Fruits de mer, surimi, cœurs de palmier, tomate cerise, maïs, poivron, olive noire, sauce cocktail" },
    ],
    entrees_chaudes: [
      { nom: "Gamba tempora", prix: 70 },
      { nom: "Gratin fruits de mer", prix: 85 },
      { nom: "Lasagne bolognaise", prix: 70 },
    ],
    viandes: {
      plats: [
        { nom: "Filet de bœuf", prix: 150 },
        { nom: "Brochette de bœuf", prix: 140 },
        { nom: "Château Brillant (maison)", prix: 160 },
        { nom: "Émincé de bœuf", prix: 145 },
      ],
      sauces: ["Sauce champignon", "Sauce poivre", "Sauce roquefort", "Crème aux champignons"],
    },
    poulet: [
      { nom: "Émincé de poulet", prix: 90 },
      { nom: "Brochette de poulet", prix: 90 },
      { nom: "Poulet milanaise", prix: 95 },
    ],
    poissons: {
      plats: [
        { nom: "Pavé de saumon", prix: 170 },
        { nom: "Filet de dorade", prix: 150 },
        { nom: "Filet de Saint-Pierre", prix: 160 },
      ],
      sauces: ["Sauce crevettes", "Sauce vierge", "Sauce agrumes"],
    },
    garnitures: [
      { nom: "Riz basmati", prix: 15 },
      { nom: "Légumes sautés", prix: 15 },
      { nom: "Purée", prix: 12 },
      { nom: "Pommes lyonnaise", prix: 15 },
      { nom: "Frites", prix: 18 },
    ],
    pates: {
      types: ["Penne", "Spaghetti", "Tagliatelle"],
      plats: [
        { nom: "Bolognaise", prix: 75, description: "Viande hachée, sauce bolognaise, parmesan" },
        { nom: "Carbonara", prix: 70, description: "Sauce blanche, dinde fumée, jaune d'œuf, parmesan" },
        { nom: "Poulet champignons", prix: 70, description: "Sauce blanche, poulet, champignons frais, parmesan" },
        { nom: "Fruits de mer", prix: 95, description: "Sauce blanche, fruits de mer, parmesan" },
        { nom: "Paysanne", prix: 90, description: "Sauce blanche, bacon de bœuf, chorizo, parmesan" },
        { nom: "Arabiata", prix: 65, description: "Sauce tomate, piment fort, parmesan" },
        { nom: "Saumon", prix: 95, description: "Sauce blanche, saumon frais, parmesan" },
        { nom: "Quatre fromages", prix: 78, description: "Sauce blanche, bleu, parmesan, Edam, ricotta" },
      ],
    },
    pizzas: [
      { nom: "Margherita", prix: 50, description: "Sauce tomate, mozzarella, olives noires, origan" },
      { nom: "Poulet", prix: 68, description: "Sauce tomate, poulet, mozzarella, champignons frais, olives noires, origan" },
      { nom: "Viande Hachée", prix: 70, description: "Sauce tomate, viande hachée, mozzarella, olives noires, origan" },
      { nom: "Jumaira", prix: 95, description: "Sauce tomate, viande hachée, poulet, fruits de mer, pepperoni, champignons frais, mozzarella, olives noires, origan" },
      { nom: "Thon", prix: 70, description: "Sauce tomate, thon, champignons frais, oignons, mozzarella, olives noires, origan" },
      { nom: "Végétarienne", prix: 55, description: "Sauce tomate, courgettes, aubergines, poivrons rouges et verts, champignons frais, oignons, mozzarella, olives noires, origan" },
      { nom: "Quatre Saisons", prix: 80, description: "Sauce tomate, viande hachée, poulet, fruits de mer, légumes, mozzarella, origan" },
      { nom: "Quatre Fromages", prix: 65, description: "Sauce blanche, bleu, parmesan, Edam, mozzarella, origan" },
      { nom: "Peperoni", prix: 70, description: "Sauce tomate, pepperoni, mozzarella, olive noire, origan" },
      { nom: "Saumon", prix: 85, description: "Sauce blanche, saumon, câpres, mozzarella, olive noire, origan" },
      { nom: "Fruits de Mer", prix: 90, description: "Sauce tomate, fruits de mer, champignons frais, olive noire, mozzarella" },
      { nom: "Régina", prix: 70, description: "Sauce tomate, dinde fumée, olive noire, mozzarella" },
      { nom: "Américain", prix: 85, description: "Sauce tomate, bacon de bœuf, chorizo, olive noire, origan" },
      { nom: "Moitié-Moitié", prix: 85, description: "Au choix" },
    ],
    burgers: [
      { nom: "Black Burger Jumeirah", prix: 85, description: "Double steak haché, oignons caramélisés, salade romaine, tomate, bacon de bœuf, cheddar" },
      { nom: "Cheese Burger", prix: 65, description: "Steak haché, oignons caramélisés, salade verte, tomate, cheddar" },
      { nom: "Egg Burger", prix: 70, description: "Steak haché, oignons caramélisés, œuf, salade verte, tomate, cheddar" },
      { nom: "Chicken Burger", prix: 60, description: "Poulet pané, oignons caramélisés, salade verte, tomate, cheddar" },
    ],
    wraps: [
      { nom: "Wrap Poulet", prix: 55, description: "Poulet, salade romaine, tomate, Edam" },
      { nom: "Wrap Poulet Avocat", prix: 65, description: "Poulet, salade romaine, tomate, avocat, Edam" },
      { nom: "Wrap Fruits de Mer", prix: 80, description: "Crevettes, calamar, salade romaine, tomate, Edam" },
    ],
    tacos: [
      { nom: "Tacos poulet", prix: 55 },
      { nom: "Tacos viande hachée", prix: 60 },
      { nom: "Tacos Jumeirah (poulet pané gratiné)", prix: 70 },
      { nom: "Tacos Mixte", prix: 65 },
    ],
    panini: [
      { nom: "Panini Poulet", prix: 55, description: "Poulet, mozzarella, sauce bigui" },
      { nom: "Panini Viande Hachée", prix: 60, description: "Viande hachée, mozzarella, sauce bigui" },
      { nom: "Panini Crevettes", prix: 70, description: "Crevettes, mozzarella, sauce bigui" },
      { nom: "Panini Mixte", prix: 75, description: "Crevette, poulet, mozzarella, sauce bigui" },
    ],
    risotto: [
      { nom: "Risotto fruits de mer", prix: 95 },
      { nom: "Risotto crevettes", prix: 90 },
      { nom: "Risotto poulet champignons", prix: 85 },
    ],
    wok: [
      { nom: "Poulet", prix: 80 },
      { nom: "Viande", prix: 90 },
      { nom: "Mixte (poulet, crevettes)", prix: 110 },
    ],
    crepes_sucrees: [
      { nom: "Crêpe nature sucre glace", prix: 26 },
      { nom: "Crêpe miel", prix: 28 },
      { nom: "Crêpe Nutella", prix: 30 },
      { nom: "Crêpe Nutella banane", prix: 35 },
      { nom: "Crêpe Amlou", prix: 30 },
    ],
    crepes_speciales: [
      { nom: "Crêpe Jumeirah", prix: 60, description: "Fruits de saison, glace" },
      { nom: "Crêpe Lotus", prix: 45 },
      { nom: "Crêpe Conafa", prix: 50 },
      { nom: "Crêpe Pistache", prix: 45 },
    ],
    crepes_salees: [
      { nom: "Crêpe fromage", prix: 32 },
      { nom: "Crêpe dinde fumée fromage", prix: 45 },
      { nom: "Crêpe poulet champignons", prix: 50 },
      { nom: "Crêpe Mixte", prix: 55 },
    ],
    gaufres: [
      { nom: "Gaufre nature sucre glace", prix: 28 },
      { nom: "Gaufre Nutella", prix: 35 },
      { nom: "Gaufre miel", prix: 30 },
    ],
    pancakes: [
      { nom: "Pancake sucre", prix: 28 },
      { nom: "Pancake Nutella", prix: 30 },
      { nom: "Pancake miel", prix: 30 },
    ],
    patisserie: [
      { nom: "San Sebastian", prix: 35 },
      { nom: "Cheesecake fruits rouges", prix: 28 },
      { nom: "Tarte citron", prix: 28 },
      { nom: "Tiramisu", prix: 28 },
      { nom: "Salade de fruits", prix: 60 },
    ],
    glaces: {
      prix_boule: 18,
      parfums: ["Mangue", "Fraise", "Citron", "Vanille", "Chocolat", "Yaourt", "Pistache", "Chewing-gum", "Noisette"],
      milk_shake: { prix: 38 },
    },
    jus: {
      normaux: [
        { nom: "Orange", prix: 24 },
        { nom: "Mangue", prix: 30 },
        { nom: "Citron", prix: 26 },
        { nom: "Ananas", prix: 35 },
        { nom: "Banane", prix: 26 },
        { nom: "Fruits rouges", prix: 38 },
        { nom: "Avocat", prix: 30 },
        { nom: "Dragon", prix: 50 },
        { nom: "Avocat fruits secs", prix: 36 },
        { nom: "Pomme", prix: 26 },
        { nom: "Mixte fruits", prix: 32 },
        { nom: "Fraise orange", prix: 30 },
        { nom: "Jus Jumeirah", prix: 48, description: "Orange, mangue, kiwi, boule glace" },
        { nom: "Carotte orange", prix: 28 },
        { nom: "Betterave orange", prix: 30 },
        { nom: "Citron gingembre", prix: 30 },
      ],
      presses: [
        { nom: "Ananas", prix: 50 },
        { nom: "Pastèque", prix: 25 },
        { nom: "Pomme verte", prix: 40 },
        { nom: "Melon", prix: 27 },
        { nom: "Carotte", prix: 28 },
        { nom: "Raisin", prix: 40 },
      ],
      extra_gingembre: 12,
    },
    smoothies: [
      { nom: "Tropical", prix: 38, description: "Ananas, mangue, banane, yaourt" },
      { nom: "Fruit Rouge", prix: 38, description: "Framboise, fraise, myrtille, orange" },
      { nom: "Énergie Boost", prix: 38, description: "Carottes, orange, gingembre" },
      { nom: "Soléro", prix: 38, description: "Fruit de la passion, mangue, orange" },
      { nom: "Boost de Vitamine C", prix: 38, description: "Kiwi, fraise, ananas, orange" },
    ],
    detox: [
      { nom: "Menthe Limon", prix: 38, description: "Citron, menthe" },
      { nom: "Grem", prix: 38, description: "Concombre, pomme, épinard, poire" },
      { nom: "Top Vitamine", prix: 38, description: "Betterave, pomme, carotte, gingembre" },
      { nom: "Top Énergie", prix: 38, description: "Ananas, carotte, orange, gingembre" },
    ],
    boissons_fraiches: [
      { nom: "Eau minérale (33 cL)", prix: 6 },
      { nom: "Eau minérale (50 cL)", prix: 15 },
      { nom: "Oulmès", prix: 16 },
      { nom: "Red Bull", prix: 35 },
      { nom: "Thé glacé", prix: 25 },
      { nom: "Boisson gazeuse", prix: 20 },
    ],
    boissons_chaudes: [
      { nom: "Café noir", prix: 18 },
      { nom: "Café crème", prix: 20 },
      { nom: "Café américain", prix: 18 },
      { nom: "Double expresso", prix: 24 },
      { nom: "Nescafé", prix: 18 },
      { nom: "Chocolat chaud", prix: 18 },
      { nom: "Café Royal", prix: 25 },
      { nom: "Cappuccino italien", prix: 25 },
      { nom: "Cappuccino viennois", prix: 30 },
      { nom: "Lavazza", prix: 24 },
    ],
    thes: [
      { nom: "Thé vert", prix: 18 },
      { nom: "Thé américain", prix: 18 },
      { nom: "Thé noir", prix: 18 },
      { nom: "Infusion au lait", prix: 18 },
      { nom: "Thé spécial", prix: 20 },
    ],
    mojitos: [
      { nom: "Mojito Blue", prix: 40 },
      { nom: "Mojito Red", prix: 40 },
      { nom: "Mojito Red Bull", prix: 50 },
      { nom: "Mojito Virgin Green", prix: 35 },
      { nom: "Mojito Fruit Rouges", prix: 40 },
      { nom: "Mojito Tropical", prix: 45 },
    ],
    petit_dejeuner: [
      { nom: "Parisien", prix: 60, description: "Croissant, pain au chocolat, pain aux raisins, pain suisse, toast complet, olives, miel, confiture, beurre, jus d'orange, boisson chaude au choix" },
      { nom: "Espagnol", prix: 60, description: "Pain varié, manchego, purée de tomate aromatisée, fromage tartiné, tapenade, jus d'orange, boisson chaude au choix" },
      { nom: "British", prix: 70, description: "2 œufs au plat, saucisses, tomates cerises, Edam, dinde fumée, jus d'orange, boisson chaude au choix" },
      { nom: "Marocaine", prix: 55, description: "Harcha, msemen, baghrir, jben arabi, amlou, huile d'olive, beurre, miel, jus d'orange, boisson chaude au choix" },
      { nom: "Fassi", prix: 65, description: "Œuf au khlii, pain, olives, jus d'orange, boisson chaude au choix" },
      { nom: "Healthy", prix: 70, description: "Pain brioché au guacamole, œuf poché, salade de fruits, jus d'orange, yaourt, boisson chaude au choix" },
      { nom: "Catalan", prix: 65, description: "Pain grillé, thon, avocat, sauce tomate, manchego, pâte d'olive, sauce aux herbes, boisson chaude" },
    ],
    extras_petit_dejeuner: [
      { nom: "Fromage Edam", prix: 12 },
      { nom: "Fromage tartiné", prix: 10 },
      { nom: "Jben arabi", prix: 8 },
      { nom: "Amlou", prix: 10 },
      { nom: "Miel", prix: 6 },
      { nom: "Beurre baldi", prix: 8 },
      { nom: "Harcha/Msemen/Baghrir", prix: 8 },
      { nom: "Viennoiserie", prix: 10 },
      { nom: "Nutella", prix: 10 },
    ],
    formule_enfants: {
      prix: 55,
      options: [
        "Mini Burger (viande hachée ou poulet) + boisson froide",
        "Mini Pizza (viande, poulet ou margarita) + frites + boisson froide",
        "Pâtes Junior (bolognaise ou poulet) + frites + boisson froide",
      ],
    },
    extras_plats: [
      { nom: "Fromage parmesan", prix: 15 },
      { nom: "Dinde fumée", prix: 15 },
      { nom: "Saumon", prix: 35 },
      { nom: "Thon", prix: 15 },
    ],
  },
} as const;

// Group categories into top-level sections (with subcategories where applicable)
export type Section = {
  key: string;
  subcategories: { key: string; categoryKey: string }[];
};

export const sections: Section[] = [
  { key: "petit_dejeuner_section", subcategories: [
    { key: "petit_dejeuner", categoryKey: "petit_dejeuner" },
    { key: "extras_petit_dejeuner", categoryKey: "extras_petit_dejeuner" },
    { key: "omelettes", categoryKey: "omelettes" },
    { key: "oeufs_au_plat", categoryKey: "oeufs_au_plat" },
    { key: "croques", categoryKey: "croques" },
    { key: "brunchs", categoryKey: "brunchs" },
  ]},
  { key: "entrees_section", subcategories: [
    { key: "entrees_froides", categoryKey: "entrees_froides" },
    { key: "entrees_chaudes", categoryKey: "entrees_chaudes" },
  ]},
  { key: "plats_section", subcategories: [
    { key: "viandes", categoryKey: "viandes" },
    { key: "poulet", categoryKey: "poulet" },
    { key: "poissons", categoryKey: "poissons" },
    { key: "garnitures", categoryKey: "garnitures" },
    { key: "risotto", categoryKey: "risotto" },
    { key: "wok", categoryKey: "wok" },
  ]},
  { key: "pates_pizzas_section", subcategories: [
    { key: "pates", categoryKey: "pates" },
    { key: "pizzas", categoryKey: "pizzas" },
  ]},
  { key: "snacks_section", subcategories: [
    { key: "burgers", categoryKey: "burgers" },
    { key: "wraps", categoryKey: "wraps" },
    { key: "tacos", categoryKey: "tacos" },
    { key: "panini", categoryKey: "panini" },
  ]},
  { key: "enfants_section", subcategories: [
    { key: "formule_enfants", categoryKey: "formule_enfants" },
  ]},
  { key: "desserts_section", subcategories: [
    { key: "crepes_sucrees", categoryKey: "crepes_sucrees" },
    { key: "crepes_speciales", categoryKey: "crepes_speciales" },
    { key: "crepes_salees", categoryKey: "crepes_salees" },
    { key: "gaufres", categoryKey: "gaufres" },
    { key: "pancakes", categoryKey: "pancakes" },
    { key: "patisserie", categoryKey: "patisserie" },
    { key: "glaces", categoryKey: "glaces" },
  ]},
  { key: "boissons_section", subcategories: [
    { key: "jus", categoryKey: "jus" },
    { key: "smoothies", categoryKey: "smoothies" },
    { key: "detox", categoryKey: "detox" },
    { key: "mojitos", categoryKey: "mojitos" },
    { key: "boissons_fraiches", categoryKey: "boissons_fraiches" },
    { key: "boissons_chaudes", categoryKey: "boissons_chaudes" },
    { key: "thes", categoryKey: "thes" },
  ]},
];

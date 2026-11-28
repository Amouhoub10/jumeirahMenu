import { type Lang } from "./content";

export type MenuItem = {
  nom: Record<Lang, string>;
  prix?: number;
  description?: Record<Lang, string>;
  ingredients?: Record<Lang, string>;
};

export type CategoryKey = string;

export const menuData = {
  restaurant: "Jumeirah Tanger",
  menu: {
    omelettes: [
      {
        nom: {
          fr: "Omelette nature",
          en: "Plain omelette",
          ar: "أومليت سادة",
          nl: "Naturel omelet",
          es: "Tortilla francesa",
        },
        prix: 26,
      },
      {
        nom: {
          fr: "Omelette fromage",
          en: "Cheese omelette",
          ar: "أومليت بالجبن",
          nl: "Kaasomelet",
          es: "Tortilla de queso",
        },
        prix: 32,
      },
      {
        nom: {
          fr: "Omelette dinde fumée",
          en: "Smoked turkey omelette",
          ar: "أومليت بالديك الرومي المدخن",
          nl: "Gerookte kalkoen omelet",
          es: "Tortilla de pavo ahumado",
        },
        prix: 36,
      },
      {
        nom: {
          fr: "Omelette champignons",
          en: "Mushroom omelette",
          ar: "أومليت بالفطر",
          nl: "Champignonomelet",
          es: "Tortilla de champiñones",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Omelette végétarienne",
          en: "Vegetarian omelette",
          ar: "أومليت بالخضار",
          nl: "Vegetarische omelet",
          es: "Tortilla vegetariana",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Omelette khlii",
          en: "Khlii omelette",
          ar: "أومليت بالخليع",
          nl: "Khlii omelet",
          es: "Tortilla de khlii",
        },
        prix: 36,
      },
      {
        nom: {
          fr: "Omelette crevettes",
          en: "Shrimp omelette",
          ar: "أومليت بالروبيان",
          nl: "Garnalenomelet",
          es: "Tortilla de gambas",
        },
        prix: 50,
      },
    ],
    croques: [
      {
        nom: {
          fr: "Croque dinde-fromage",
          en: "Turkey & cheese croque",
          ar: "كروك الديك الرومي والجبن",
          nl: "Tosti kalkoen-kaas",
          es: "Croque de pavo y queso",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Croque fromage Edam",
          en: "Edam cheese toastie",
          ar: "كروك بجبن إيدام",
          nl: "Tosti Edammer kaas",
          es: "Croque de queso Edam",
        },
        prix: 30,
      },
      {
        nom: {
          fr: "Croque Jumaira (saumon)",
          en: "Jumaira croque (salmon)",
          ar: "كروك جميرا (سلمون)",
          nl: "Jumaira tosti (zalm)",
          es: "Croque Jumaira (salmón)",
        },
        prix: 45,
      },
      {
        nom: {
          fr: "Croque Madame",
          en: "Croque Madame",
          ar: "كروك مدام",
          nl: "Croque Madame",
          es: "Croque Madame",
        },
        prix: 45,
      },
      {
        nom: {
          fr: "Croque Monsieur",
          en: "Croque Monsieur",
          ar: "كروك موسيو",
          nl: "Croque Monsieur",
          es: "Croque Monsieur",
        },
        prix: 40,
      },
    ],
    oeufs_au_plat: [
      {
        nom: {
          fr: "1 œuf au plat",
          en: "1 fried egg",
          ar: "بيضة مقلية واحدة",
          nl: "1 gebakken ei",
          es: "1 huevo frito",
        },
        prix: 16,
      },
      {
        nom: {
          fr: "2 œufs au plat",
          en: "2 fried eggs",
          ar: "بيضتان مقليتان",
          nl: "2 gebakken eieren",
          es: "2 huevos fritos",
        },
        prix: 22,
      },
      {
        nom: {
          fr: "3 œufs au plat",
          en: "3 fried eggs",
          ar: "3 بيضات مقلية",
          nl: "3 gebakken eieren",
          es: "3 huevos fritos",
        },
        prix: 28,
      },
      {
        nom: {
          fr: "1 œuf au khlii",
          en: "1 fried egg with khlii",
          ar: "بيضة واحدة بالخليع",
          nl: "1 gebakken ei met khlii",
          es: "1 huevo con khlii",
        },
        prix: 24,
      },
      {
        nom: {
          fr: "2 œufs au khlii",
          en: "2 fried eggs with khlii",
          ar: "بيضتان بالخليع",
          nl: "2 gebakken eieren met khlii",
          es: "2 huevos con khlii",
        },
        prix: 30,
      },
      {
        nom: {
          fr: "3 œufs au khlii",
          en: "3 fried eggs with khlii",
          ar: "3 بيضات بالخليع",
          nl: "3 gebakken eieren met khlii",
          es: "3 huevos con khlii",
        },
        prix: 36,
      },
    ],
    brunchs: [
      {
        nom: {
          fr: "Jumeirah",
          en: "Jumeirah",
          ar: "جميرا",
          nl: "Jumeirah",
          es: "Jumeirah",
        },
        prix: 65,
        description: {
          fr: "Deux œufs pochés, fromage tartiné, épinard, saumon fumé, sauce hollandaise",
          en: "Two poached eggs, cream cheese, spinach, smoked salmon, hollandaise sauce",
          ar: "بيضان مسلوقان بطريقة بوشيه، جبنة قابلة للدهن، سبانخ، سلمون مدخن، صلصة هولنديز",
          nl: "Twee gepocheerde eieren, roomkaas, spinazie, gerookte zalm, hollandaisesaus",
          es: "Dos huevos pochados, queso para untar, espinacas, salmón ahumado, salsa holandesa",
        },
      },
      {
        nom: {
          fr: "Eggs Benedict",
          en: "Eggs Benedict",
          ar: "بيض بينيديكت",
          nl: "Eggs Benedict",
          es: "Eggs Benedict",
        },
        prix: 60,
        description: {
          fr: "Deux œufs pochés, bacon de bœuf, sauce hollandaise",
          en: "Two poached eggs, beef bacon, hollandaise sauce",
          ar: "بيضان مسلوقان بطريقة بوشيه، لحم بقري مقدد، صلصة هولنديز",
          nl: "Twee gepocheerde eieren, runderbacon, hollandaisesaus",
          es: "Dos huevos pochados, bacon de ternera, salsa holandesa",
        },
      },
      {
        nom: {
          fr: "Œufs fried avocat",
          en: "Fried eggs avocado",
          ar: "بيض مقلي مع الأفوكادو",
          nl: "Gebakken eieren avocado",
          es: "Huevos fritos con aguacate",
        },
        prix: 55,
        description: {
          fr: "Deux œufs, guacamole, dinde fumée",
          en: "Two eggs, guacamole, smoked turkey",
          ar: "بيضان، غواكامولي، ديك رومي مدخن",
          nl: "Twee eieren, guacamole, gerookte kalkoen",
          es: "Dos huevos, guacamole, pavo ahumado",
        },
      },
    ],
    entrees_froides: [
      {
        nom: {
          fr: "Salade Maison",
          en: "House Salad",
          ar: "سلطة البيت",
          nl: "Huissalade",
          es: "Ensalada de la Casa",
        },
        prix: 78,
        description: {
          fr: "Fruits de mer, tomates cerises, quinoa, avocat, mangue, ananas, fruits secs, sauce du Chef",
          en: "Seafood, cherry tomatoes, quinoa, avocado, mango, pineapple, dried fruits, Chef's sauce",
          ar: "فواكه البحر، طماطم كرزية، كينوا، أفوكادو، مانجو، أناناس، فواكه مجففة، صلصة الشيف",
          nl: "Zeevruchten, kerstomaten, quinoa, avocado, mango, ananas, gedroogd fruit, saus van de chef",
          es: "Mariscos, tomates cherry, quinoa, aguacate, mango, piña, frutos secos, salsa del Chef",
        },
      },
      {
        nom: {
          fr: "Salade Niçoise",
          en: "Niçoise Salad",
          ar: "سلطة نيسواز",
          nl: "Salade Niçoise",
          es: "Ensalada Nizarda",
        },
        prix: 65,
        description: {
          fr: "Salade verte, tomates cerises, oignon, haricots verts, œuf, maïs, thon, olives, anchois, poivrons rouge et vert, sauce vinaigrette",
          en: "Green salad, cherry tomatoes, onion, green beans, egg, corn, tuna, olives, anchovies, red and green peppers, vinaigrette sauce",
          ar: "سلطة خضراء، طماطم كرزية، بصل، فاصوليا خضراء، بيض، ذرة، تونة، زيتون، أنشوجة، فلفل أحمر وأخضر، صلصة فينيجريت",
          nl: "Groene salade, kerstomaten, ui, sperziebonen, ei, maïs, tonijn, olijven, ansjovis, rode en groene paprika, vinaigrettesaus",
          es: "Lechuga, tomates cherry, cebolla, judías verdes, huevo, maíz, atún, olivas, anchoas, pimientos rojo y verde, salsa vinagreta",
        },
      },
      {
        nom: {
          fr: "Tartare Saumon",
          en: "Salmon Tartare",
          ar: "تارتار السلمون",
          nl: "Zalmtartaar",
          es: "Tartar de Salmón",
        },
        prix: 80,
        description: {
          fr: "Saumon frais, ciboulette, avocat, mangue, échalote",
          en: "Fresh salmon, chives, avocado, mango, shallot",
          ar: "سلمون طازج، ثوم قصبي، أفوكادو، مانجو، كراث أندلسي",
          nl: "Verse zalm, bieslook, avocado, mango, sjalot",
          es: "Salmón fresco, cebollino, aguacate, mango, chalota",
        },
      },
      {
        nom: {
          fr: "Salade César",
          en: "Caesar Salad",
          ar: "سلطة سيزر",
          nl: "Caesarsalade",
          es: "Ensalada César",
        },
        prix: 68,
        description: {
          fr: "Poulet, tomates cerises, salade romaine, croûtons, parmesan, œuf, anchois, sauce César",
          en: "Chicken, cherry tomatoes, romaine lettuce, croutons, parmesan, egg, anchovies, Caesar sauce",
          ar: "دجاج، طماطم كرزية، خس روماني، قطع خبز محمص، بارميزان، بيض، أنشوجة، صلصة سيزر",
          nl: "Kip, kerstomaten, Romeinse sla, croutons, parmezaanse kaas, ei, ansjovis, Caesarsaus",
          es: "Pollo, tomates cherry, lechuga romana, picatostes, parmesano, huevo, anchoas, salsa César",
        },
      },
      {
        nom: {
          fr: "Salade Pêcheur",
          en: "Fisherman's Salad",
          ar: "سلطة الصياد",
          nl: "Visserssalade",
          es: "Ensalada del Pescador",
        },
        prix: 75,
        description: {
          fr: "Fruits de mer, surimi, cœurs de palmier, tomate cerise, maïs, poivron, olive noire, sauce cocktail",
          en: "Seafood, surimi, hearts of palm, cherry tomato, corn, pepper, black olive, cocktail sauce",
          ar: "فواكه البحر، سوريمي، قلوب النخيل، طماطم كرزية، ذرة، فلفل، زيتون أسود، صلصة الكوكتيل",
          nl: "Zeevruchten, surimi, palmharten, kerstomaat, maïs, paprika, zwarte olijf, cocktailsaus",
          es: "Mariscos, surimi, palmitos, tomate cherry, maíz, pimiento, oliva negra, salsa cóctel",
        },
      },
    ],
    entrees_chaudes: [
      {
        nom: {
          fr: "Gamba tempura",
          en: "Prawn tempura",
          ar: "جمبري تمبورا",
          nl: "Gamba tempura",
          es: "Tempura de gambas",
        },
        prix: 70,
      },
      {
        nom: {
          fr: "Gratin fruits de mer",
          en: "Seafood gratin",
          ar: "غراتان فواكه البحر",
          nl: "Gratin met zeevruchten",
          es: "Gratinado de mariscos",
        },
        prix: 85,
      },
      {
        nom: {
          fr: "Lasagne bolognaise",
          en: "Beef lasagna",
          ar: "لازانيا بولونيز",
          nl: "Lasagne bolognese",
          es: "Lasaña boloñesa",
        },
        prix: 70,
      },
    ],
    viandes: {
      plats: [
        {
          nom: {
            fr: "Filet bœuf",
            en: "Beef fillet",
            ar: "فيليه لحم البقر",
            nl: "Ossenhaas",
            es: "Solomillo de ternera",
          },
          prix: 150,
        },
        {
          nom: {
            fr: "Brochette bœuf",
            en: "Beef skewers",
            ar: "أسياخ لحم البقر",
            nl: "Runderspiesjes",
            es: "Brochetas de ternera",
          },
          prix: 140,
        },
        {
          nom: {
            fr: "Château Brillant (maison)",
            en: "Château Brillant (house special)",
            ar: "شاتو بريان",
            nl: "Chateaubriand (van het huis)",
            es: "Chateaubriand (de la casa)",
          },
          prix: 160,
        },
        {
          nom: {
            fr: "Émincé bœuf",
            en: "Sliced beef",
            ar: "شرائح لحم البقر",
            nl: "Gesneden rundvlees",
            es: "Tiras de ternera",
          },
          prix: 145,
        },
      ],
      sauces: [
        {
          fr: "Sauce champignon",
          en: "Mushroom sauce",
          ar: "صلصة الفطر",
          nl: "Champignonsaus",
          es: "Salsa de champiñones",
        },
        {
          fr: "Sauce poivre",
          en: "Pepper sauce",
          ar: "صلصة الفلفل",
          nl: "Pepersaus",
          es: "Salsa de pimienta",
        },
        {
          fr: "Sauce roquefort",
          en: "Roquefort sauce",
          ar: "صلصة الروكفور",
          nl: "Roquefortsaus",
          es: "Salsa roquefort",
        },
        {
          fr: "Crème aux champignons",
          en: "Mushroom cream",
          ar: "كريمة الفطر",
          nl: "Champignonroom",
          es: "Crema de champiñones",
        },
      ],
    },
    poulet: {
      plats: [
        {
          nom: {
            fr: "Émincé poulet",
            en: "Sliced chicken",
            ar: "شرائح الدجاج",
            nl: "Gesneden kipfilet",
            es: "Tiras de pollo",
          },
          prix: 90,
        },
        {
          nom: {
            fr: "Brochette poulet",
            en: "Chicken skewers",
            ar: "أسياخ الدجاج",
            nl: "Kipspiesjes",
            es: "Brochetas de pollo",
          },
          prix: 90,
        },
        {
          nom: {
            fr: "Poulet milanaise",
            en: "Chicken Milanese",
            ar: "دجاج ميلانيز",
            nl: "Kip Milanese",
            es: "Pollo a la milanesa",
          },
          prix: 95,
        },
        {
          nom: {
            fr: "+ Riz Basmati",
            en: "+ Basmati Rice",
            ar: "+ أرز بسمتي",
            nl: "+ Basmatirijst",
            es: "+ Arroz basmati",
          },
          prix: 15,
        },
        {
          nom: {
            fr: "+ Légumes sautés",
            en: "+ Sautéed vegetables",
            ar: "+ خضار سوتيه",
            nl: "+ Geroerbakte groenten",
            es: "+ Verduras salteadas",
          },
          prix: 15,
        },
        {
          nom: {
            fr: "+ Purée",
            en: "+ Mashed potatoes",
            ar: "+ بطاطس مهروسة",
            nl: "+ Aardappelpuree",
            es: "+ Puré de patatas",
          },
          prix: 12,
        },
        {
          nom: {
            fr: "+ Pommes lyonnaise",
            en: "+ Lyonnaise potatoes",
            ar: "+ بطاطس ليونيز",
            nl: "+ Lyonnaise aardappelen",
            es: "+ Patatas lionesas",
          },
          prix: 15,
        },
        {
          nom: {
            fr: "+ Frites",
            en: "+ French fries",
            ar: "+ بطاطس مقلية",
            nl: "+ Friet",
            es: "+ Patatas fritas",
          },
          prix: 18,
        },
      ],
      sauces: [
        {
          fr: "Crème champignons",
          en: "Mushroom cream",
          ar: "كريمة الفطر",
          nl: "Champignonroom",
          es: "Crema de champiñones",
        },
        {
          fr: "Sauce suprême",
          en: "Supreme sauce",
          ar: "صلصة سوبريم",
          nl: "Supremesaus",
          es: "Salsa suprema",
        },
        {
          fr: "Sauce champignons",
          en: "Mushroom sauce",
          ar: "صلصة الفطر",
          nl: "Champignonsaus",
          es: "Salsa de champiñones",
        },
      ],
    },
    poissons: {
      plats: [
        {
          nom: {
            fr: "Pavé saumon",
            en: "Salmon fillet",
            ar: "شريحة سلمون",
            nl: "Zalmmoot",
            es: "Lomo de salmón",
          },
          prix: 170,
        },
        {
          nom: {
            fr: "Filet dorade",
            en: "Sea bream fillet",
            ar: "فيليه سمك الوراطة",
            nl: "Karperfilet (Dorade)",
            es: "Filete de dorada",
          },
          prix: 150,
        },
        {
          nom: {
            fr: "Filet Saint-Pierre",
            en: "John Dory fillet",
            ar: "فيليه سمك سان بيير",
            nl: "Sint-pietersvisfilet",
            es: "Filete de San Pedro",
          },
          prix: 160,
        },
      ],
      sauces: [
        {
          fr: "Sauce crevettes",
          en: "Shrimp sauce",
          ar: "صلصة الروبيان",
          nl: "Garnalensaus",
          es: "Salsa de gambas",
        },
        {
          fr: "Sauce vierge",
          en: "Vierge sauce",
          ar: "صلصة فيرج",
          nl: "Sauce vierge",
          es: "Salsa virgen",
        },
        {
          fr: "Sauce agrumes",
          en: "Citrus sauce",
          ar: "صلصة الحمضيات",
          nl: "Citrussaus",
          es: "Salsa de cítricos",
        },
      ],
      garnitures: [
        {
          fr: "Légumes sautés",
          en: "Sautéed vegetables",
          ar: "خضار سوتيه",
          nl: "Geroerbakte groenten",
          es: "Verduras salteadas",
        },
        {
          fr: "Riz basmati",
          en: "Basmati rice",
          ar: "أرز بسمتي",
          nl: "Basmatirijst",
          es: "Arroz basmati",
        },
        {
          fr: "Frites",
          en: "French fries",
          ar: "بطاطس مقلية",
          nl: "Friet",
          es: "Patatas fritas",
        },
        {
          fr: "Purée de pommes de terre",
          en: "Mashed potatoes",
          ar: "بطاطس مهروسة",
          nl: "Aardappelpuree",
          es: "Puré de patatas",
        },
      ],
    },
    pates: {
      types: [
        { fr: "Penne", en: "Penne", ar: "بيني", nl: "Penne", es: "Penne" },
        { fr: "Spaghetti", en: "Spaghetti", ar: "سباغيتي", nl: "Spaghetti", es: "Espaguetis" },
        { fr: "Tagliatelle", en: "Tagliatelle", ar: "تاغلياتيلي", nl: "Tagliatelle", es: "Tallarines" },
      ],
      plats: [
        {
          nom: {
            fr: "Bolognaise",
            en: "Bolognese",
            ar: "بولونيز",
            nl: "Bolognese",
            es: "Boloñesa",
          },
          prix: 75,
          description: {
            fr: "Viande hachée, sauce bolognaise, parmesan",
            en: "Minced beef, bolognese sauce, parmesan",
            ar: "لحم مفروم، صلصة بولونيز، جبن بارميزان",
            nl: "Gehakt, bolognesesaus, parmezaanse kaas",
            es: "Carne picada, salsa boloñesa, parmesano",
          },
        },
        {
          nom: {
            fr: "Carbonara",
            en: "Carbonara",
            ar: "كاربونارا",
            nl: "Carbonara",
            es: "Carbonara",
          },
          prix: 70,
          description: {
            fr: "Sauce blanche, dinde fumée, jaune d'œuf, parmesan",
            en: "White sauce, smoked turkey, egg yolk, parmesan",
            ar: "صلصة بيضاء، ديك رومي مدخن، صفار بيض، جبن بارميزان",
            nl: "Witte saus, gerookte kalkoen, eigeel, parmezaanse kaas",
            es: "Salsa blanca, pavo ahumado, yema de huevo, parmesano",
          },
        },
        {
          nom: {
            fr: "Poulet champignons",
            en: "Chicken & Mushroom",
            ar: "دجاج وفطر",
            nl: "Kip met champignons",
            es: "Pollo con champiñones",
          },
          prix: 70,
          description: {
            fr: "Sauce blanche, poulet, champignons frais, parmesan",
            en: "White sauce, chicken, fresh mushrooms, parmesan",
            ar: "صلصة بيضاء، دجاج، فطر طازج، جبن بارميزان",
            nl: "Witte saus, kip, verse champignons, parmezaanse kaas",
            es: "Salsa blanca, pollo, champiñones frescos, parmesano",
          },
        },
        {
          nom: {
            fr: "Fruits de mer",
            en: "Seafood",
            ar: "فواكه البحر",
            nl: "Zeevruchten",
            es: "Mariscos",
          },
          prix: 95,
          description: {
            fr: "Sauce blanche, fruits de mer, parmesan",
            en: "White sauce, seafood, parmesan",
            ar: "صلصة بيضاء، فواكه البحر، جبن بارميزان",
            nl: "Witte saus, zeevruchten, parmezaanse kaas",
            es: "Salsa blanca, mariscos, parmesano",
          },
        },
        {
          nom: {
            fr: "Paysanne",
            en: "Peasant style",
            ar: "الريفية",
            nl: "Paysanne",
            es: "Campesina",
          },
          prix: 90,
          description: {
            fr: "Sauce blanche, bacon de bœuf, chorizo, parmesan",
            en: "White sauce, beef bacon, chorizo, parmesan",
            ar: "صلصة بيضاء، لحم بقري مقدد، شوريزو، جبن بارميزان",
            nl: "Witte saus, runderbacon, chorizo, parmezaanse kaas",
            es: "Salsa blanca, bacon de ternera, chorizo, parmesano",
          },
        },
        {
          nom: {
            fr: "Arrabbiata ",
            en: "Arrabbiata",
            ar: "أرابيتا",
            nl: "Arrabbiata",
            es: "Arrabbiata",
          },
          prix: 65,
          description: {
            fr: "Sauce tomate, piment fort, parmesan",
            en: "Tomato sauce, hot chili, parmesan",
            ar: "صلصة طماطم، فلفل حار، جبن بارميزان",
            nl: "Tomatensaus, hete peper, parmezaanse kaas",
            es: "Salsa de tomate, chile picante, parmesano",
          },
        },
        {
          nom: {
            fr: "Saumon",
            en: "Salmon",
            ar: "سلمون",
            nl: "Zalm",
            es: "Salmón",
          },
          prix: 95,
          description: {
            fr: "Sauce blanche, saumon frais, parmesan",
            en: "White sauce, fresh salmon, parmesan",
            ar: "صلصة بيضاء، سلمون طازج، جبن بارميزان",
            nl: "Witte saus, verse zalm, parmezaanse kaas",
            es: "Salsa blanca, salmón fresco, parmesano",
          },
        },
        {
          nom: {
            fr: "Quatre fromages",
            en: "Four Cheese",
            ar: "الأجبان الأربعة",
            nl: "Vier kazen",
            es: "Cuatro Quesos",
          },
          prix: 78,
          description: {
            fr: "Sauce blanche, bleu, parmesan, Edam, ricotta",
            en: "White sauce, blue cheese, parmesan, Edam, ricotta",
            ar: "صلصة بيضاء، جبن أزرق، بارميزان، إيدام، ريكوتا",
            nl: "Witte saus, blauwe kaas, parmezaanse kaas, Edammer, ricotta",
            es: "Salsa blanca, queso azul, parmesano, Edam, ricotta",
          },
        },
      ],
    },
    pizzas: [
      {
        nom: {
          fr: "Margherita",
          en: "Margherita",
          ar: "مارغريتا",
          nl: "Margherita",
          es: "Margherita",
        },
        prix: 50,
        description: {
          fr: "Sauce tomate, mozzarella, olives noires, origan",
          en: "Tomato sauce, mozzarella, black olives, oregano",
          ar: "صلصة طماطم، موزاريللا، زيتون أسود، زعتر بري",
          nl: "Tomatensaus, mozzarella, zwarte olijven, oregano",
          es: "Salsa de tomate, mozzarella, olivas negras, orégano",
        },
      },
      {
        nom: {
          fr: "Poulet",
          en: "Chicken",
          ar: "الدجاج",
          nl: "Kip",
          es: "Pollo",
        },
        prix: 68,
        description: {
          fr: "Sauce tomate, poulet, mozzarella, champignons frais, olives noires, origan",
          en: "Tomato sauce, chicken, mozzarella, fresh mushrooms, black olives, oregano",
          ar: "صلصة طماطم، دجاج، موزاريللا، فطر طازج، زيتون أسود، زعتر بري",
          nl: "Tomatensaus, kip, mozzarella, verse champignons, zwarte olijven, oregano",
          es: "Salsa de tomate, pollo, mozzarella, champiñones frescos, olivas negras, orégano",
        },
      },
      {
        nom: {
          fr: "Viande Hachée",
          en: "Minced Meat",
          ar: "اللحم المفروم",
          nl: "Gehakt",
          es: "Carne Picada",
        },
        prix: 70,
        description: {
          fr: "Sauce tomate, viande hachée, mozzarella, olives noires, origan",
          en: "Tomato sauce, minced beef, mozzarella, black olives, oregano",
          ar: "صلصة طماطم، لحم مفروم، موزاريللا، زيتون أسود، زعتر بري",
          nl: "Tomatensaus, gehakt, mozzarella, zwarte olijven, oregano",
          es: "Salsa de tomate, carne picada, mozzarella, olivas negras, orégano",
        },
      },
      {
        nom: {
          fr: "Jumaira",
          en: "Jumaira",
          ar: "جميرا",
          nl: "Jumaira",
          es: "Jumaira",
        },
        prix: 95,
        description: {
          fr: "Sauce tomate, viande hachée, poulet, fruits de mer, pepperoni, champignons frais, mozzarella, olives noires, origan",
          en: "Tomato sauce, minced beef, chicken, seafood, pepperoni, fresh mushrooms, mozzarella, black olives, oregano",
          ar: "صلصة طماطم، لحم مفروم، دجاج، فواكه البحر، بيبيروني، فطر طازج، موزاريللا، زيتون أسود، زعتر بري",
          nl: "Tomatensaus, gehakt, kip, zeevruchten, pepperoni, verse champignons, mozzarella, zwarte olijven, oregano",
          es: "Salsa de tomate, carne picada, pollo, mariscos, pepperoni, champiñones frescos, mozzarella, olivas negras, orégano",
        },
      },
      {
        nom: {
          fr: "Thon",
          en: "Tuna",
          ar: "التونة",
          nl: "Tonijn",
          es: "Atún",
        },
        prix: 70,
        description: {
          fr: "Sauce tomate, thon, champignons frais, oignons, mozzarella, olives noires, origan",
          en: "Tomato sauce, tuna, fresh mushrooms, onions, mozzarella, black olives, oregano",
          ar: "صلصة طماطم، تونة، فطر طازج، بصل، موزاريللا، زيتون أسود، زعتر بري",
          nl: "Tomatensaus , Tonijn, verse champignons, uien, mozzarella, zwarte olijven, oregano",
          es: "Salsa de tomate, atún, champiñones frescos, cebollas, mozzarella, olivas negras, orégano",
        },
      },
      {
        nom: {
          fr: "Végétarienne",
          en: "Vegetarian",
          ar: "نباتية",
          nl: "Vegetarisch",
          es: "Vegetariana",
        },
        prix: 55,
        description: {
          fr: "Sauce tomate, courgettes, aubergines, poivrons rouges et verts, champignons frais, oignons, mozzarella, olives noires, origan",
          en: "Tomato sauce, zucchini, eggplant, red and green peppers, fresh mushrooms, onions, mozzarella, black olives, oregano",
          ar: "صلصة طماطم، كوسا، باذنجان، فلفل أحمر وأخضر، فطر طازج، بصل، موزاريللا، زيتون أسود، زعتر بري",
          nl: "Tomatensaus, courgette, aubergine, rode en groene paprika, verse champignons, uien, mozzarella, zwarte olijven, oregano",
          es: "Salsa de tomate, calabacín, berenjena, pimientos rojo y verde, champiñones frescos, cebollas, mozzarella, olivas negras, orégano",
        },
      },
      {
        nom: {
          fr: "Quatre Saisons",
          en: "Four Seasons",
          ar: "الفصول الأربعة",
          nl: "Quatre Saisons",
          es: "Cuatro Estaciones",
        },
        prix: 80,
        description: {
          fr: "Sauce tomate, viande hachée, poulet, fruits de mer, légumes, mozzarella, origan",
          en: "Tomato sauce, minced beef, chicken, seafood, vegetables, mozzarella, oregano",
          ar: "صلصة طماطم، لحم مفروم، دجاج، فواكه البحر، خضروات، موزاريللا، زعتر بري",
          nl: "Tomatensaus, gehakt, kip, zeevruchten, groenten, mozzarella, oregano",
          es: "Salsa de tomate, carne picada, pollo, mariscos, verduras, mozzarella, orégano",
        },
      },
      {
        nom: {
          fr: "Quatre Fromages",
          en: "Four Cheese",
          ar: "الأجبان الأربعة",
          nl: "Vier Kazen",
          es: "Cuatro Quesos",
        },
        prix: 65,
        description: {
          fr: "Sauce blanche, bleu, parmesan, Edam, mozzarella, origan",
          en: "White sauce, blue cheese, parmesan, Edam, mozzarella, oregano",
          ar: "صلصة بيضاء، جبن أزرق، بارميزان، إيدام، موزاريللا، زعتر بري",
          nl: "Witte saus, blauwe kaas, parmezaanse kaas, Edammer, mozzarella, oregano",
          es: "Salsa blanca, queso azul, parmesano, Edam, mozzarella, orégano",
        },
      },
      {
        nom: {
          fr: "Peperoni",
          en: "Pepperoni",
          ar: "بيبروني",
          nl: "Pepperoni",
          es: "Pepperoni",
        },
        prix: 70,
        description: {
          fr: "Sauce tomate, pepperoni, mozzarella, olive noire, origan",
          en: "Tomato sauce, pepperoni, mozzarella, black olives, oregano",
          ar: "صلصة طماطم، بيبيروني، موزاريللا، زيتون أسود، زعتر بري",
          nl: "Tomatensaus, pepperoni, mozzarella, zwarte olijven, oregano",
          es: "Salsa de tomate, pepperoni, mozzarella, oliva negra, orégano",
        },
      },
      {
        nom: {
          fr: "Saumon",
          en: "Salmon",
          ar: "السلمون",
          nl: "Zalm",
          es: "Salmón",
        },
        prix: 85,
        description: {
          fr: "Sauce blanche, saumon, câpres, mozzarella, olive noire, origan",
          en: "White sauce, salmon, capers, mozzarella, black olives, oregano",
          ar: "صلصة بيضاء، سلمون، كبار، موزاريللا، زيتون أسود، زعتر بري",
          nl: "Witte saus, zalm, kappertjes, mozzarella, zwarte olijven, oregano",
          es: "Salsa blanca, salmón, alcaparras, mozzarella, oliva negra, orégano",
        },
      },
      {
        nom: {
          fr: "Fruits de Mer",
          en: "Seafood",
          ar: "فواكه البحر",
          nl: "Zeevruchten",
          es: "Mariscos",
        },
        prix: 90,
        description: {
          fr: "Sauce tomate, fruits de mer, champignons frais, olive noire, mozzarella",
          en: "Tomato sauce, seafood, fresh mushrooms, black olives, mozzarella",
          ar: "صلصة طماطم، فواكه البحر، فطر طازج، زيتون أسود، موزاريللا",
          nl: "Tomatensaus, zeevruchten, verse champignons, zwarte olijven, mozzarella",
          es: "Salsa de tomate, mariscos, champiñones frescos, oliva negra, mozzarella",
        },
      },
      {
        nom: {
          fr: "Régina",
          en: "Regina",
          ar: "ريجينا",
          nl: "Regina",
          es: "Regina",
        },
        prix: 70,
        description: {
          fr: "Sauce tomate, dinde fumée, olive noire, mozzarella",
          en: "Tomato sauce, smoked turkey, black olives, mozzarella",
          ar: "صلصة طماطم، ديك رومي مدخن، زيتون أسود، موزاريللا",
          nl: "Tomatensaus, gerookte kalkoen, zwarte olijven, mozzarella",
          es: "Salsa de tomate, pavo ahumado, oliva negra, mozzarella",
        },
      },
      {
        nom: {
          fr: "Américain",
          en: "American",
          ar: "الأمريكية",
          nl: "American",
          es: "Americana",
        },
        prix: 85,
        description: {
          fr: "Sauce tomate, bacon de bœuf, chorizo, olive noire, origan",
          en: "Tomato sauce, beef bacon, chorizo, black olives, oregano",
          ar: "صلصة طماطم، لحم بقري مقدد، شوريزو، زيتون أسود، زعتر بري",
          nl: "Tomatensaus, runderbacon, chorizo, zwarte olijven, oregano",
          es: "Salsa de tomate, bacon de ternera, chorizo, oliva negra, orégano",
        },
      },
      {
        nom: {
          fr: "Moitié-Moitié",
          en: "Half & Half",
          ar: "نصف نصف",
          nl: "Half-om-half",
          es: "Mitad y Mitad",
        },
        prix: 85,
        description: {
          fr: "Au choix",
          en: "Your choice",
          ar: "حسب الاختيار",
          nl: "Naar keuze",
          es: "A elegir",
        },
      },
    ],
    burgers: [
      {
        nom: {
          fr: "Black Burger Jumeirah",
          en: "Black Burger Jumeirah",
          ar: "بلاك برجر جميرا",
          nl: "Black Burger Jumeirah",
          es: "Black Burger Jumeirah",
        },
        prix: 85,
        description: {
          fr: "Double steak haché, oignons caramélisés, salade romaine, tomate, bacon de bœuf, cheddar",
          en: "Double beef patty, caramelized onions, romaine lettuce, tomato, beef bacon, cheddar",
          ar: "شريحتا لحم بقري مفروم، بصل مكرمل، خس روماني، طماطم، لحم بقري مقدد، جبن شيدر",
          nl: "Dubbele rundvleesburger, gecarameliseerde uien, Romeinse sla, tomaat, runderbacon, cheddar",
          es: "Doble carne picada, cebolla caramelizada, lechuga romana, tomate, bacon de ternera, cheddar",
        },
      },
      {
        nom: {
          fr: "Cheese Burger",
          en: "Cheeseburger",
          ar: "تشيز برجر",
          nl: "Cheeseburger",
          es: "Hamburguesa de Queso",
        },
        prix: 65,
        description: {
          fr: "Steak haché, oignons caramélisés, salade verte, tomate, cheddar",
          en: "Beef patty, caramelized onions, green salad, tomato, cheddar",
          ar: "شريحة لحم بقري مفروم، بصل مكرمل، سلطة خضراء، طماطم، جبن شيدر",
          nl: "Rundvleesburger, gecarameliseerde uien, sla, tomaat, cheddar",
          es: "Carne picada, cebolla caramelizada, lechuga, tomate, cheddar",
        },
      },
      {
        nom: {
          fr: "Egg Burger",
          en: "Egg Burger",
          ar: "برجر بالبيض",
          nl: "Egg Burger",
          es: "Egg Burger",
        },
        prix: 70,
        description: {
          fr: "Steak haché, oignons caramélisés, œuf, salade verte, tomate, cheddar",
          en: "Beef patty, caramelized onions, egg, green salad, tomato, cheddar",
          ar: "شريحة لحم بقري مفروم، بصل مكرمل، بيض، سلطة خضراء، طماطم، جبن شيدر",
          nl: "Rundvleesburger, gecarameliseerde uien, ei, sla, tomaat, cheddar",
          es: "Carne picada, cebolla caramelizada, huevo, lechuga, tomate, cheddar",
        },
      },
      {
        nom: {
          fr: "Chicken Burger",
          en: "Chicken Burger",
          ar: "برجر دجاج",
          nl: "Chicken Burger",
          es: "Hamburguesa de Pollo",
        },
        prix: 60,
        description: {
          fr: "Poulet pané, oignons caramélisés, salade verte, tomate, cheddar",
          en: "Crispy chicken, caramelized onions, green salad, tomato, cheddar",
          ar: "دجاج مقرمش بانيه، بصل مكرمل، سلطة خضراء، طماطم، جبن شيدر",
          nl: "Kipburger, gecarameliseerde uien, sla, tomaat, cheddar",
          es: "Pollo empanado, cebolla caramelizada, lechuga, tomate, cheddar",
        },
      },
    ],
    wraps: [
      {
        nom: {
          fr: "Wrap Poulet",
          en: "Chicken Wrap",
          ar: "راب الدجاج",
          nl: "Kipwrap",
          es: "Wrap de Pollo",
        },
        prix: 55,
        description: {
          fr: "Poulet, salade romaine, tomate, Edam",
          en: "Chicken, romaine lettuce, tomato, Edam",
          ar: "دجاج، خس روماني، طماطم، جبن إيدام",
          nl: "Kip, Romeinse sla, tomaat, Edammer kaas",
          es: "Pollo, lechuga romana, tomate, Edam",
        },
      },
      {
        nom: {
          fr: "Wrap Poulet Avocat",
          en: "Chicken Avocado Wrap",
          ar: "راب الدجاج والأفوكادو",
          nl: "Kip-avocadowrap",
          es: "Wrap de Pollo y Aguacate",
        },
        prix: 65,
        description: {
          fr: "Poulet, salade romaine, tomate, avocat, Edam",
          en: "Chicken, romaine lettuce, tomato, avocado, Edam",
          ar: "دجاج، خس روماني، طماطم، أفوكادو، جبن إيدام",
          nl: "Kip, Romeinse sla, tomaat, avocado, Edammer kaas",
          es: "Pollo, lechuga romana, tomate, aguacate, Edam",
        },
      },
      {
        nom: {
          fr: "Wrap Fruits de Mer",
          en: "Seafood Wrap",
          ar: "راب فواكه البحر",
          nl: "Zeevruchtenwrap",
          es: "Wrap de Mariscos",
        },
        prix: 80,
        description: {
          fr: "Crevettes, calamar, salade romaine, tomate, Edam",
          en: "Shrimp, squid, romaine lettuce, tomato, Edam",
          ar: "روبيان، كلمار، خس روماني، طماطم، جبن إيدام",
          nl: "Garnalen, inktvis, Romeinse sla, tomaat, Edammer kaas",
          es: "Gambas, calamar, lechuga romana, tomate, Edam",
        },
      },
    ],
    tacos: {
      plats: [
        {
          nom: {
            fr: "Tacos poulet",
            en: "Chicken tacos",
            ar: "طاكوس الدجاج",
            nl: "Kiptaco's",
            es: "Tacos de pollo",
          },
          prix: 55,
        },
        {
          nom: {
            fr: "Tacos viande hachée",
            en: "Minced beef tacos",
            ar: "طاكوس اللحم المفروم",
            nl: "Gehakttaco's",
            es: "Tacos de carne picada",
          },
          prix: 60,
        },
        {
          nom: {
            fr: "Tacos Jumeirah (poulet pané gratiné)",
            en: "Jumeirah Tacos (gratin crispy chicken)",
            ar: "طاكوس جميرا (دجاج بانيه غراتان)",
            nl: "Jumeirah Taco's (gegratineerde krokante kip)",
            es: "Tacos Jumeirah (pollo empanado gratinado)",
          },
          prix: 70,
        },
        {
          nom: {
            fr: "Tacos Mixte",
            en: "Mixed tacos",
            ar: "طاكوس مشكل",
            nl: "Mix taco's",
            es: "Tacos mixtos",
          },
          prix: 65,
        },
      ],
      sauces: [
        { fr: "Andalouse", en: "Andalouse", ar: "أندلسية", nl: "Andalouse", es: "Andaluza" },
        { fr: "Algérienne", en: "Algerian", ar: "جزائرية", nl: "Algerijnse", es: "Argelina" },
        { fr: "Barbecue", en: "Barbecue", ar: "باربكيو", nl: "Barbecue", es: "Barbacoa" },
        { fr: "Bigui-burger", en: "Biggy Burger", ar: "بيجي برجر", nl: "Biggy Burger", es: "Biggy Burger" },
      ],
    },
    panini: [
      {
        nom: {
          fr: "Panini Poulet",
          en: "Chicken Panini",
          ar: "بانيني الدجاج",
          nl: "Panini Kip",
          es: "Panini de Pollo",
        },
        prix: 55,
        description: {
          fr: "Poulet, mozzarella, sauce biggy",
          en: "Chicken, mozzarella, biggy sauce",
          ar: "دجاج، موزاريللا، صلصة بيجي",
          nl: "Kip, mozzarella, biggysaus",
          es: "Pollo, mozzarella, salsa biggy",
        },
      },
      {
        nom: {
          fr: "Panini Viande Hachée",
          en: "Minced Meat Panini",
          ar: "بانيني اللحم المفروم",
          nl: "Panini Gehakt",
          es: "Panini de Carne Picada",
        },
        prix: 60,
        description: {
          fr: "Viande hachée, mozzarella, sauce biggy",
          en: "Minced beef, mozzarella, biggy sauce",
          ar: "لحم مفروم، موزاريللا، صلصة بيجي",
          nl: "Gehakt, mozzarella, biggysaus",
          es: "Carne picada, mozzarella, salsa biggy",
        },
      },
      {
        nom: {
          fr: "Panini Crevettes",
          en: "Shrimp Panini",
          ar: "بانيني الروبيان",
          nl: "Panini Garnalen",
          es: "Panini de Gambas",
        },
        prix: 70,
        description: {
          fr: "Crevettes, mozzarella, sauce biggy",
          en: "Shrimp, mozzarella, biggy sauce",
          ar: "روبيان، موزاريللا، صلصة بيجي",
          nl: "Garnalen, mozzarella, biggysaus",
          es: "Gambas, mozzarella, salsa biggy",
        },
      },
      {
        nom: {
          fr: "Panini Mixte",
          en: "Mixed Panini",
          ar: "بانيني مشكل",
          nl: "Panini Mix",
          es: "Panini Mixto",
        },
        prix: 75,
        description: {
          fr: "Crevette, poulet, mozzarella, sauce biggy",
          en: "Shrimp, chicken, mozzarella, biggy sauce",
          ar: "روبيان، دجاج، موزاريللا، صلصة بيجي",
          nl: "Garnalen, kip, mozzarella, biggysaus",
          es: "Gambas, pollo, mozzarella, salsa biggy",
        },
      },
    ],
    risotto: [
      {
        nom: {
          fr: "Risotto fruits de mer",
          en: "Seafood risotto",
          ar: "ريزوتو فواكه البحر",
          nl: "Risotto met zeevruchten",
          es: "Risotto de mariscos",
        },
        prix: 95,
      },
      {
        nom: {
          fr: "Risotto crevettes",
          en: "Shrimp risotto",
          ar: "ريزوتو الروبيان",
          nl: "Risotto met garnalen",
          es: "Risotto de gambas",
        },
        prix: 90,
      },
      {
        nom: {
          fr: "Risotto poulet champignons",
          en: "Chicken & mushroom risotto",
          ar: "ريزوتو الدجاج والفطر",
          nl: "Risotto met kip en champignons",
          es: "Risotto de pollo y champiñones",
        },
        prix: 85,
      },
    ],
    wok: [
      {
        nom: {
          fr: "Poulet",
          en: "Chicken",
          ar: "دجاج",
          nl: "Kip",
          es: "Pollo",
        },
        prix: 80,
      },
      {
        nom: {
          fr: "Viande",
          en: "Beef",
          ar: "لحم",
          nl: "Rundvlees",
          es: "Carne",
        },
        prix: 90,
      },
      {
        nom: {
          fr: "Mixte (poulet, crevettes)",
          en: "Mixed (chicken, shrimp)",
          ar: "مشكل (دجاج، روبيان)",
          nl: "Mix (kip, garnalen)",
          es: "Mixto (pollo, gambas)",
        },
        prix: 110,
      },
      {
        nom: {
          fr: "+ Fromage parmesan",
          en: "+ Parmesan cheese",
          ar: "+ جبن بارميزان",
          nl: "+ Parmezaanse kaas",
          es: "+ Queso parmesano",
        },
        prix: 15,
      },
      {
        nom: {
          fr: "+ Dinde fumée",
          en: "+ Smoked turkey",
          ar: "+ ديك رومي مدخن",
          nl: "+ Gerookte kalkoen",
          es: "+ Pavo ahumado",
        },
        prix: 15,
      },
      {
        nom: {
          fr: "+ Saumon",
          en: "+ Salmon",
          ar: "+ سلمون",
          nl: "+ Zalm",
          es: "+ Salmón",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "+ Thon",
          en: "+ Tuna",
          ar: "+ تونة",
          nl: "+ Tonijn",
          es: "+ Atún",
        },
        prix: 15,
      },
    ],
    crepes_sucrees: [
      {
        nom: {
          fr: "Crêpe nature sucre glace",
          en: "Plain crêpe with icing sugar",
          ar: "كريب سادة بالسكر الصقيل",
          nl: "Naturel crêpe met poedersuiker",
          es: "Crêpe clásico con azúcar glass",
        },
        prix: 26,
      },
      {
        nom: {
          fr: "Crêpe miel",
          en: "Crêpe with honey",
          ar: "كريب بالعسل",
          nl: "Crêpe met honing",
          es: "Crêpe con miel",
        },
        prix: 28,
      },
      {
        nom: {
          fr: "Crêpe Nutella",
          en: "Crêpe with Nutella",
          ar: "كريب بنوتيلا",
          nl: "Crêpe met Nutella",
          es: "Crêpe con Nutella",
        },
        prix: 30,
      },
      {
        nom: {
          fr: "Crêpe Nutella banane",
          en: "Nutella & banana crêpe",
          ar: "كريب بنوتيلا والموز",
          nl: "Crêpe met Nutella en banaan",
          es: "Crêpe con Nutella y plátano",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Crêpe Amlou",
          en: "Crêpe with Amlou",
          ar: "كريب بأملو",
          nl: "Crêpe met Amlou",
          es: "Crêpe con Amlou",
        },
        prix: 30,
      },
    ],
    crepes_speciales: [
      {
        nom: {
          fr: "Crêpe Jumeirah",
          en: "Jumeirah Crêpe",
          ar: "كريب جميرا",
          nl: "Jumeirah Crêpe",
          es: "Crêpe Jumeirah",
        },
        prix: 60,
        description: {
          fr: "Fruits de saison, glace",
          en: "Seasonal fruits, ice cream",
          ar: "فواكه الموسم، آيس كريم",
          nl: "Seizoensfruit, ijs",
          es: "Frutas de temporada, helado",
        },
      },
      {
        nom: {
          fr: "Crêpe Lotus",
          en: "Lotus crêpe",
          ar: "كريب لوتس",
          nl: "Lotus crêpe",
          es: "Crêpe Lotus",
        },
        prix: 45,
      },
      {
        nom: {
          fr: "Crêpe Conafa",
          en: "Kunafa crêpe",
          ar: "كريب كنافة",
          nl: "Kunafa crêpe",
          es: "Crêpe Knafeh",
        },
        prix: 50,
      },
      {
        nom: {
          fr: "Crêpe Pistache",
          en: "Pistachio crêpe",
          ar: "كريب بالفستق",
          nl: "Pistache crêpe",
          es: "Crêpe de pistacho",
        },
        prix: 45,
      },
    ],
    crepes_salees: [
      {
        nom: {
          fr: "Crêpe fromage",
          en: "Cheese crêpe",
          ar: "كريب بالجبن",
          nl: "Crêpe met kaas",
          es: "Crêpe de queso",
        },
        prix: 32,
      },
      {
        nom: {
          fr: "Crêpe dinde fumée fromage",
          en: "Smoked turkey & cheese crêpe",
          ar: "كريب بالديك الرومي المدخن والجبن",
          nl: "Crêpe met gerookte kalkoen en kaas",
          es: "Crêpe de pavo ahumado y queso",
        },
        prix: 45,
      },
      {
        nom: {
          fr: "Crêpe poulet champignons",
          en: "Chicken & mushroom crêpe",
          ar: "كريب بالدجاج والفطر",
          nl: "Crêpe met kip en champignons",
          es: "Crêpe de pollo y champiñones",
        },
        prix: 50,
      },
      {
        nom: {
          fr: "Crêpe Mixte",
          en: "Mixed crêpe",
          ar: "كريب مشكل",
          nl: "Mix crêpe",
          es: "Crêpe mixto",
        },
        prix: 55,
      },
    ],
    gaufres: [
      {
        nom: {
          fr: "Gaufre nature sucre glace",
          en: "Plain waffle with icing sugar",
          ar: "وافل سادة بالسكر الصقيل",
          nl: "Wafel met poedersuiker",
          es: "Gofre clásico con azúcar glass",
        },
        prix: 28,
      },
      {
        nom: {
          fr: "Gaufre Nutella",
          en: "Waffle with Nutella",
          ar: "وافل بنوتيلا",
          nl: "Wafel met Nutella",
          es: "Gofre con Nutella",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Gaufre miel",
          en: "Waffle with honey",
          ar: "وافل بالعسل",
          nl: "Wafel met honing",
          es: "Gofre con miel",
        },
        prix: 30,
      },
    ],
    pancakes: [
      {
        nom: {
          fr: "Pancake sucre",
          en: "Pancake with sugar",
          ar: "بانكيك بالسكر",
          nl: "Pancake met suiker",
          es: "Tortita con azúcar",
        },
        prix: 28,
      },
      {
        nom: {
          fr: "Pancake Nutella",
          en: "Pancake with Nutella",
          ar: "بانكيك بنوتيلا",
          nl: "Pancake met Nutella",
          es: "Tortita con Nutella",
        },
        prix: 30,
      },
      {
        nom: {
          fr: "Pancake miel",
          en: "Pancake with honey",
          ar: "بانكيك بالعسل",
          nl: "Pancake met honing",
          es: "Tortita con miel",
        },
        prix: 30,
      },
    ],
    patisserie: [
      {
        nom: {
          fr: "San Sebastian",
          en: "San Sebastian",
          ar: "سان سيباستيان",
          nl: "San Sebastian",
          es: "San Sebastián",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Cheesecake fruits rouges",
          en: "Red fruit cheesecake",
          ar: "تشيز كيك بالفواكه الحمراء",
          nl: "Cheesecake met rood fruit",
          es: "Cheesecake de frutos rojos",
        },
        prix: 28,
      },
      {
        nom: {
          fr: "Tarte citron",
          en: "Lemon tart",
          ar: "تارت الليمون",
          nl: "Citroentaart",
          es: "Tarta de limón",
        },
        prix: 28,
      },
      {
        nom: {
          fr: "Tiramisu",
          en: "Tiramisu",
          ar: "تيراميسو",
          nl: "Tiramisu",
          es: "Tiramisú",
        },
        prix: 28,
      },
      {
        nom: {
          fr: "Salade de fruits",
          en: "Fruit salad",
          ar: "سلطة الفواكه",
          nl: "Fruitsalade",
          es: "Ensalada de frutas",
        },
        prix: 60,
      },
      {
        nom: {
          fr: "+Extra Crème Chantilly",
          en: "+Extra Whipped Cream",
          ar: "+كريمة شانتيه إضافية",
          nl: "+Extra slagroom",
          es: "+Crema batida extra",
        },
        prix: 12,
      },
    ],
    glaces: {
      prix_boule: 18,
      parfums: [
        { fr: "Mangue", en: "Mango", ar: "مانجو", nl: "Mango", es: "Mango" },
        { fr: "Fraise", en: "Strawberry", ar: "فراولة", nl: "Aardbei", es: "Fresa" },
        { fr: "Citron", en: "Lemon", ar: "ليمون", nl: "Citroen", es: "Limón" },
        { fr: "Vanille", en: "Vanilla", ar: "فانيليا", nl: "Vanille", es: "Vainilla" },
        { fr: "Chocolat", en: "Chocolate", ar: "شوكولاتة", nl: "Chocolade", es: "Chocolate" },
        { fr: "Yaourt", en: "Yogurt", ar: "زبادي", nl: "Yoghurt", es: "Yogur" },
        { fr: "Pistache", en: "Pistachio", ar: "فستق", nl: "Pistache", es: "Pistacho" },
        { fr: "Chewing-gum", en: "Bubblegum", ar: "علكة", nl: "Kauwgom", es: "Chicle" },
        { fr: "Noisette", en: "Hazelnut", ar: "بندق", nl: "Hazelnoot", es: "Avellana" },
      ],
      milk_shake: { prix: 38 },
    },
    jus: {
      normaux: [
        {
          nom: {
            fr: "Orange",
            en: "Orange",
            ar: "برتقال",
            nl: "Sinaasappel",
            es: "Naranja",
          },
          prix: 24,
        },
        {
          nom: {
            fr: "Mangue",
            en: "Mango",
            ar: "مانجو",
            nl: "Mango",
            es: "Mango",
          },
          prix: 30,
        },
        {
          nom: {
            fr: "Citron",
            en: "Lemon",
            ar: "ليمون",
            nl: "Citroen",
            es: "Limón",
          },
          prix: 26,
        },
        {
          nom: {
            fr: "Ananas",
            en: "Pineapple",
            ar: "أناناس",
            nl: "Ananas",
            es: "Piña",
          },
          prix: 35,
        },
        {
          nom: {
            fr: "Banane",
            en: "Banana",
            ar: "موز",
            nl: "Banaan",
            es: "Plátano",
          },
          prix: 26,
        },
        {
          nom: {
            fr: "Fruits rouges",
            en: "Red fruits",
            ar: "فواكه حمراء",
            nl: "Rood fruit",
            es: "Frutos rojos",
          },
          prix: 38,
        },
        {
          nom: {
            fr: "Avocat",
            en: "Avocado",
            ar: "أفوكادو",
            nl: "Avocado",
            es: "Aguacate",
          },
          prix: 30,
        },
        {
          nom: {
            fr: "Dragon",
            en: "Dragon fruit",
            ar: "فاكهة التنين",
            nl: "Drakenvrucht",
            es: "Fruta del dragón",
          },
          prix: 50,
        },
        {
          nom: {
            fr: "Avocat fruits secs",
            en: "Avocado with dried fruits",
            ar: "أفوكادو بالفواكه المجففة",
            nl: "Avocado met gedroogd fruit",
            es: "Aguacate con frutos secos",
          },
          prix: 36,
        },
        {
          nom: {
            fr: "Pomme",
            en: "Apple",
            ar: "تفاح",
            nl: "Appel",
            es: "Manzana",
          },
          prix: 26,
        },
        {
          nom: {
            fr: "Mixte fruits",
            en: "Mixed fruits",
            ar: "فواكه مشكلة",
            nl: "Gemengd fruit",
            es: "Frutas mixtas",
          },
          prix: 32,
        },
        {
          nom: {
            fr: "Fraise orange",
            en: "Strawberry & orange",
            ar: "فراولة وبرتقال",
            nl: "Aardbei-sinaasappel",
            es: "Fresa y naranja",
          },
          prix: 30,
        },
        {
          nom: {
            fr: "Jus Jumeirah",
            en: "Jumeirah Juice",
            ar: "عصير جميرا",
            nl: "Jumeirah Sap",
            es: "Zumo Jumeirah",
          },
          prix: 48,
          description: {
            fr: "Orange, mangue, kiwi, boule glace",
            en: "Orange, mango, kiwi, ice cream scoop",
            ar: "برتقال، مانجو، كيوي، كرة آيس كريم",
            nl: "Sinaasappel, mango, kiwi, bolletje ijs",
            es: "Naranja, mango, kiwi, bola de helado",
          },
        },
        {
          nom: {
            fr: "Carotte orange",
            en: "Carrot & orange",
            ar: "جزر وبرتقال",
            nl: "Wortel-sinaasappel",
            es: "Zanahoria y naranja",
          },
          prix: 28,
        },
        {
          nom: {
            fr: "Betterave orange",
            en: "Beetroot & orange",
            ar: "شمندر وبرتقال",
            nl: "Bieten-sinaasappel",
            es: "Remolacha y naranja",
          },
          prix: 30,
        },
        {
          nom: {
            fr: "Citron gingembre",
            en: "Lemon & ginger",
            ar: "ليمون وزنجبيل",
            nl: "Citroen-gember",
            es: "Limón y jengibre",
          },
          prix: 30,
        },
      ],
      presses: [
        {
          nom: {
            fr: "Ananas",
            en: "Pineapple",
            ar: "أناناس",
            nl: "Ananas",
            es: "Piña",
          },
          prix: 50,
        },
        {
          nom: {
            fr: "Pastèque",
            en: "Watermelon",
            ar: "بطيخ أحمر",
            nl: "Watermeloen",
            es: "Sandía",
          },
          prix: 25,
        },
        {
          nom: {
            fr: "Pomme verte",
            en: "Green apple",
            ar: "تفاح أخضر",
            nl: "Groene appel",
            es: "Manzana verde",
          },
          prix: 40,
        },
        {
          nom: {
            fr: "Melon",
            en: "Melon",
            ar: "بطيخ أصفر",
            nl: "Melon",
            es: "Melón",
          },
          prix: 27,
        },
        {
          nom: {
            fr: "Carotte",
            en: "Carrot",
            ar: "جزر",
            nl: "Wortel",
            es: "Zanahoria",
          },
          prix: 28,
        },
        {
          nom: {
            fr: "Raisin",
            en: "Grape",
            ar: "عنب",
            nl: "Druif",
            es: "Uva",
          },
          prix: 40,
        },
      ],
      extra_gingembre: 12,
    },
    smoothies: [
      {
        nom: {
          fr: "Tropical",
          en: "Tropical",
          ar: "استوائي",
          nl: "Tropisch",
          es: "Tropical",
        },
        prix: 38,
        description: {
          fr: "Ananas, mangue, banane, yaourt",
          en: "Pineapple, mango, banana, yogurt",
          ar: "أناناس، مانجو، موز، زبادي",
          nl: "Ananas, mango, banaan, yoghurt",
          es: "Piña, mango, plátano, yogur",
        },
      },
      {
        nom: {
          fr: "Fruit Rouge",
          en: "Red Fruit",
          ar: "الفواكه الحمراء",
          nl: "Rood Fruit",
          es: "Frutos Rojos",
        },
        prix: 35,
        description: {
          fr: "Framboise, fraise, myrtille, orange",
          en: "Raspberry, strawberry, blueberry, orange",
          ar: "توت العليق، فراولة، توت أزرق، برتقال",
          nl: "Framboos, aardbei, blauwe bes, sinaasappel",
          es: "Frambuesa, fresa, arándano, naranja",
        },
      },
      {
        nom: {
          fr: "Énergie Boost",
          en: "Energy Boost",
          ar: "معزّز الطاقة",
          nl: "Energie Boost",
          es: "Impulso de Energía",
        },
        prix: 40,
        description: {
          fr: "Carottes, orange, gingembre",
          en: "Carrots, orange, ginger",
          ar: "جزر، برتقال، زنجبيل",
          nl: "Wortel, sinaasappel, gember",
          es: "Zanahoria, naranja, jengibre",
        },
      },
      {
        nom: {
          fr: "Soléro",
          en: "Solero",
          ar: "سوليرو",
          nl: "Solero",
          es: "Solero",
        },
        prix: 35,
        description: {
          fr: "Fruit de la passion, mangue, orange",
          en: "Passion fruit, mango, orange",
          ar: "ماراكوجا، مانجو، برتقال",
          nl: "Passievrucht, mango, sinaasappel",
          es: "Fruta de la pasión, mango, naranja",
        },
      },
      {
        nom: {
          fr: "Boost de Vitamine C",
          en: "Vitamin C Boost",
          ar: "معزّز فيتامين C",
          nl: "Vitamine C Boost",
          es: "Impulso de Vitamina C",
        },
        prix: 40,
        description: {
          fr: "Kiwi, fraise, ananas, orange",
          en: "Kiwi, strawberry, pineapple, orange",
          ar: "كيوي، فراولة، أناناس، برتقال",
          nl: "Kiwi, aardbei, ananas, sinaasappel",
          es: "Kiwi, fresa, piña, naranja",
        },
      },
    ],
    detox: [
      {
        nom: {
          fr: "Menthe Limon",
          en: "Mint Limon",
          ar: "ليمون ونعناع",
          nl: "Munt Citroen",
          es: "Menta Limón",
        },
        prix: 30,
        description: {
          fr: "Citron, menthe",
          en: "Lemon, mint",
          ar: "ليمون، نعناع",
          nl: "Citroen, munt",
          es: "Limón, menta",
        },
      },
      {
        nom: {
          fr: "Green",
          en: "Green",
          ar: "غرين",
          nl: "Green",
          es: "Green",
        },
        prix: 37,
        description: {
          fr: "Concombre, pomme, épinard, poire",
          en: "Cucumber, apple, spinach, pear",
          ar: "خيار، تفاح، سبانخ، إجاص",
          nl: "Komkommer, appel, spinazie, peer",
          es: "Pepino, manzana, espinaca, pera",
        },
      },
      {
        nom: {
          fr: "Top Vitamine",
          en: "Top Vitamin",
          ar: "توب فيتامين",
          nl: "Top Vitamine",
          es: "Top Vitamina",
        },
        prix: 48,
        description: {
          fr: "Betterave, pomme, carotte, gingembre",
          en: "Beetroot, apple, carrot, ginger",
          ar: "شمندر، تفاح، جزر، زنجبيل",
          nl: "Biet, appel, wortel, gember",
          es: "Remolacha, manzana, zanahoria, jengibre",
        },
      },
      {
        nom: {
          fr: "Top Énergie",
          en: "Top Energy",
          ar: "توب طاقة",
          nl: "Top Energie",
          es: "Top Energía",
        },
        prix: 39,
        description: {
          fr: "Ananas, carotte, orange, gingembre",
          en: "Pineapple, carrot, orange, ginger",
          ar: "أناناس، جزر، برتقال، زنجبيل",
          nl: "Ananas, wortel, sinaasappel, gember",
          es: "Piña, zanahoria, naranja, jengibre",
        },
      },
    ],
    boissons_fraiches: [
      {
        nom: {
          fr: "Eau minérale (33 cL)",
          en: "Mineral water (33 cL)",
          ar: "مياه معدنية (33 سل)",
          nl: "Mineraalwater (33 cL)",
          es: "Agua mineral (33 cL)",
        },
        prix: 6,
      },
      {
        nom: {
          fr: "Eau minérale (50 cL)",
          en: "Mineral water (50 cL)",
          ar: "مياه معدنية (50 سل)",
          nl: "Mineraalwater (50 cL)",
          es: "Agua mineral (50 cL)",
        },
        prix: 15,
      },
      {
        nom: {
          fr: "Oulmès",
          en: "Oulmes",
          ar: "والماس",
          nl: "Oulmes",
          es: "Oulmes",
        },
        prix: 16,
      },
      {
        nom: {
          fr: "Red Bull",
          en: "Red Bull",
          ar: "ريد بول",
          nl: "Red Bull",
          es: "Red Bull",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Thé glacé",
          en: "Ice tea",
          ar: "شاي مثلج",
          nl: "IJsthee",
          es: "Té helado",
        },
        prix: 25,
      },
      {
        nom: {
          fr: "Boisson gazeuse",
          en: "Soft drink",
          ar: "مشروب غازي",
          nl: "Frisdrank",
          es: "Refresco",
        },
        prix: 20,
      },
    ],
    boissons_chaudes: [
      {
        nom: {
          fr: "Café noir",
          en: "Black coffee",
          ar: "قهوة سوداء",
          nl: "Zwarte koffie",
          es: "Café solo",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Café crème",
          en: "White coffee",
          ar: "قهوة بالحليب",
          nl: "Koffie met melk",
          es: "Café con leche",
        },
        prix: 20,
      },
      {
        nom: {
          fr: "Café américain",
          en: "Americano",
          ar: "قهوة أمريكية",
          nl: "Americano",
          es: "Café americano",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Double expresso",
          en: "Double espresso",
          ar: "إسبريسو مضاعف",
          nl: "Dubbele espresso",
          es: "Café expreso doble",
        },
        prix: 24,
      },
      {
        nom: {
          fr: "Nescafé",
          en: "Nescafe",
          ar: "نسكافيه",
          nl: "Nescafe",
          es: "Nescafé",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Chocolat chaud",
          en: "Hot chocolate",
          ar: "شوكولاتة ساخنة",
          nl: "Warme chocolademelk",
          es: "Chocolate caliente",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Café Royal",
          en: "Cafe Royal",
          ar: "قهوة رويال",
          nl: "Cafe Royal",
          es: "Café Royal",
        },
        prix: 25,
      },
      {
        nom: {
          fr: "Cappuccino italien",
          en: "Italian cappuccino",
          ar: "كابتشينو إيطالي",
          nl: "Italiaanse cappuccino",
          es: "Capuchino italiano",
        },
        prix: 25,
      },
      {
        nom: {
          fr: "Cappuccino viennois",
          en: "Viennese cappuccino",
          ar: "كابتشينو فييني",
          nl: "Weense cappuccino",
          es: "Capuchino vienés",
        },
        prix: 30,
      },
      {
        nom: {
          fr: "Lavazza",
          en: "Lavazza",
          ar: "لافازا",
          nl: "Lavazza",
          es: "Lavazza",
        },
        prix: 24,
      },
      {
        nom: {
          fr: "+Extra Sirop (vanille, caramel, noisette)",
          en: "+ Extra syrup (vanilla, caramel, hazelnut)",
          ar: "+ نكهة إضافية (فانيليا، كراميل، بندق)",
          nl: "+ Extra siroop (vanille, karamel, hazelnoot)",
          es: "+ Sirope extra (vainilla, caramelo, avellana)",
        },
        prix: 6,
      },
    ],
    thes: [
      {
        nom: {
          fr: "Thé vert",
          en: "Green tea",
          ar: "شاي أخضر",
          nl: "Groene thee",
          es: "Té verde",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Thé américain",
          en: "American tea",
          ar: "شاي أمريكي",
          nl: "Amerikaanse thee",
          es: "Té americano",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Thé noir",
          en: "Black tea",
          ar: "شاي أسود",
          nl: "Zwarte thee",
          es: "Té negro",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Infusion au lait",
          en: "Herbal tea with milk",
          ar: "بابونج بالحليب",
          nl: "Kruidenthee met melk",
          es: "Infusión con leche",
        },
        prix: 18,
      },
      {
        nom: {
          fr: "Thé spécial",
          en: "Special tea",
          ar: "شاي خاص",
          nl: "Speciale thee",
          es: "Té especial",
        },
        prix: 20,
      },
    ],
    mojitos: [
      {
        nom: {
          fr: "Mojito Blue",
          en: "Blue Mojito",
          ar: "موخيتو  أزرق",
          nl: "Blue Mojito",
          es: "Mojito Azul",
        },
        prix: 40,
      },
      {
        nom: {
          fr: "Mojito Red",
          en: "Red Mojito",
          ar: "موخيتو أحمر",
          nl: "Red Mojito",
          es: "Mojito Rojo",
        },
        prix: 40,
      },
      {
        nom: {
          fr: "Mojito Red Bull",
          en: "Red Bull Mojito",
          ar: "موخيتو ريد بول",
          nl: "Red Bull Mojito",
          es: "Mojito Red Bull",
        },
        prix: 50,
      },
      {
        nom: {
          fr: "Mojito Virgin Green",
          en: "Virgin Green Mojito",
          ar: "موخيتو  فيرجن أخضر",
          nl: "Virgin Green Mojito",
          es: "Mojito Verde Virgen",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Mojito Fruit Rouges",
          en: "Red Fruit Mojito",
          ar: "موخيتو بالفواكه الحمراء",
          nl: "Rood fruit Mojito",
          es: "Mojito de Frutos Rojos",
        },
        prix: 40,
      },
      {
        nom: {
          fr: "Mojito Tropical",
          en: "Tropical Mojito",
          ar: "موخيتو استوائي",
          nl: "Tropische Mojito",
          es: "Mojito Tropical",
        },
        prix: 45,
      },
    ],
    petit_dejeuner: [
      {
        nom: {
          fr: "Parisien",
          en: "Parisian",
          ar: "باريسيان",
          nl: "Parijs",
          es: "Parisino",
        },
        prix: 60,
        description: {
          fr: "Croissant, pain au chocolat, pain aux raisins, pain suisse, toast complet, olives, miel, confiture, beurre, jus d'orange, boisson chaude au choix",
          en: "Croissant, Chocolate bread, raisin bread, swiss brioche, whole wheat toast, olives, honey, jam, butter, orange juice, hot drink of choice",
          ar: "كرواسون،  الخبز بالشوكولاتة، خبز الزبيب، خبز سويسري، توست كامل، زيتون، عسل، مربى، زبدة، عصير برتقال، مشروب ساخن من اختيارك",
          nl: "Croissant, chocoladebroodje, rozijnenbrood, Zwitsers broodje, volkoren toast, olijven, honing, jam, boter, sinaasappelsap, warme drank naar keuze",
          es: "Croissant, napolitana de chocolate, caracola de pasas, pan suizo, tostadas de trigo entero, aceitunas, miel, mermelada, mantequilla, zumo de naranja, bebida caliente a elegir",
        },
      },
      {
        nom: {
          fr: "Espagnol",
          en: "Spanish",
          ar: "إسبانيول",
          nl: "Spaans",
          es: "Español",
        },
        prix: 60,
        description: {
          fr: "Pain varié, manchego, purée de tomate aromatisée, fromage tartiné, tapenade, jus d'orange, boisson chaude au choix",
          en: "Assorted bread, manchego, seasoned tomato puree, cream cheese, tapenade, orange juice, hot drink of choice",
          ar: "خبز متنوع، جبن مانشيجو، هريس طماطم منكه، جبنة قابلة للدهن، تابيناد، عصير برتقال، مشروب ساخن من اختيارك",
          nl: "Geassorteerd brood, manchego, gekruide tomatenpuree, roomkaas, tapenade, sinaasappelsap, warme drank naar keuze",
          es: "Pan variado, queso manchego, puré de tomate sazonado, queso para untar, tapenade, zumo de naranja, bebida caliente a elegir",
        },
      },
      {
        nom: {
          fr: "British",
          en: "British",
          ar: "بريتيش",
          nl: "Brits",
          es: "Británico",
        },
        prix: 70,
        description: {
          fr: "2 œufs au plat, saucisses, tomates cerises, Edam, dinde fumée, jus d'orange, boisson chaude au choix",
          en: "2 fried eggs, sausages, cherry tomatoes, Edam, smoked turkey, orange juice, hot drink of choice",
          ar: "بيضتان مقليتان، نقانق، طماطم كرزية، جبن إيدام، ديك رومي مدخن، عصير برتقال، مشروب ساخن من اختيارك",
          nl: "2 gebakken eieren, worstjes, kerstomaten, Edammer kaas, gerookte kalkoen, sinaasappelsap, warme drank naar keuze",
          es: "2 huevos fritos, salchichas, tomates cherry, queso Edam, pavo ahumado, zumo de naranja, bebida caliente a elegir",
        },
      },
      {
        nom: {
          fr: "Marocain",
          en: "Moroccan",
          ar: "مغربي",
          nl: "Marokkaans",
          es: "Marroquí",
        },
        prix: 55,
        description: {
          fr: "Harcha, msemen, baghrir, jben arabi, amlou, huile d'olive, beurre, miel, jus d'orange, boisson chaude au choix",
          en: "Harcha, msemen, baghrir, jben arabi, amlou, olive oil, butter, honey, orange juice, hot drink of choice",
          ar: "حرشة، مسمن، بغرير، جبن عربي، أملو، زيت زيتون، زبدة، عسل، عصير برتقال، مشروب ساخن من اختيارك",
          nl: "Harcha, msemen, baghrir, jben arabi, amlou, olijfolie, boter, honing, sinaasappelsap, warme drank naar keuze",
          es: "Harcha, msemen, baghrir, jben arabi, amlou, aceite de oliva, mantequilla, miel, zumo de naranja, bebida caliente a elegir",
        },
      },
      {
        nom: {
          fr: "Fassi",
          en: "Fassi",
          ar: "فاسي",
          nl: "Fassi",
          es: "Fassi",
        },
        prix: 65,
        description: {
          fr: "Œuf au khlii, pain, olives, jus d'orange, boisson chaude au choix",
          en: "Eggs with khlii, bread, olives, orange juice, hot drink of choice",
          ar: "بيض بالخليع، خبز، زيتون، عصير برتقال، مشروب ساخن من اختيارك",
          nl: "Eieren met khlii, brood, olijven, sinaasappelsap, warme drank naar keuze",
          es: "Huevos con khlii, pan, aceitunas, zumo de naranja, bebida caliente a elegir",
        },
      },
      {
        nom: {
          fr: "Healthy",
          en: "Healthy",
          ar: "صحي",
          nl: "Gezond",
          es: "Saludable",
        },
        prix: 70,
        description: {
          fr: "Pain brioché au guacamole, œuf poché, salade de fruits, jus d'orange, yaourt, boisson chaude au choix",
          en: "Brioche bread with guacamole, poached egg, fruit salad, orange juice, yogurt, hot drink of choice",
          ar: "خبز بريوش بالغواكامولي، بيض مسلوق ، سلطة فواكه، عصير برتقال، زبادي، مشروب ساخن من اختيارك",
          nl: "Briochebrood met guacamole, gepocheerd ei, fruitsalade, sinaasappelsap, yoghurt, warme drank naar keuze",
          es: "Pan brioche con guacamole, huevo pochado, ensalada de frutas, zumo de naranja, yogur, bebida caliente a elegir",
        },
      },
      {
        nom: {
          fr: "Catalan",
          en: "Catalan",
          ar: "كتالان",
          nl: "Catalaans",
          es: "Catalán",
        },
        prix: 65,
        description: {
          fr: "Pain grillé, thon, avocat, sauce tomate, manchego, pâte d'olive, sauce aux herbes, boisson chaude",
          en: "Toasted bread, tuna, avocado, tomato sauce, manchego, olive paste, herb sauce, hot drink",
          ar: "خبز محمص، تونة، أفوكادو، صلصة طماطم، جبن مانشيجو، معجون زيتون، صلصة أعشاب، مشروب ساخن",
          nl: "Geroosterd brood, tonijn, avocado, tomatensaus, manchego, olijvenpasta, kruidensaus, warme drank",
          es: "Pan tostado, atún, aguacate, salsa de tomate, queso manchego, pasta de aceitunas, salsa de hierbas, bebida caliente",
        },
      },
    ],
    extras_petit_dejeuner: [
      {
        nom: {
          fr: "Fromage Edam",
          en: "Edam cheese",
          ar: "جبن إيدام",
          nl: "Edammer kaas",
          es: "Queso Edam",
        },
        prix: 12,
      },
      {
        nom: {
          fr: "Fromage tartiné",
          en: "Cream cheese",
          ar: "جبن للدهن",
          nl: "Smeerkaas",
          es: "Queso de untar",
        },
        prix: 10,
      },
      {
        nom: {
          fr: "Jben arabi",
          en: "Jben arabi",
          ar: "جبن عربي",
          nl: "Jben arabi",
          es: "Jben arabi",
        },
        prix: 8,
      },
      {
        nom: {
          fr: "Amlou",
          en: "Amlou",
          ar: "أملو",
          nl: "Amlou",
          es: "Amlou",
        },
        prix: 10,
      },
      {
        nom: {
          fr: "Miel",
          en: "Honey",
          ar: "عسل",
          nl: "Honing",
          es: "Miel",
        },
        prix: 6,
      },
      {
        nom: {
          fr: "Beurre baldi",
          en: "Local butter",
          ar: "زبدة بلدية",
          nl: "Lokale boter",
          es: "Mantequilla artesanal",
        },
        prix: 8,
      },
      {
        nom: {
          fr: "Harcha/Msemen/Baghrir",
          en: "Harcha/Msemen/Baghrir",
          ar: "حرشة / مسمن / بغرير",
          nl: "Harcha/Msemen/Baghrir",
          es: "Harcha/Msemen/Baghrir",
        },
        prix: 8,
      },
      {
        nom: {
          fr: "Viennoiserie",
          en: "Pastry",
          ar: "معجنات",
          nl: "Viennoiserie",
          es: "Bollería",
        },
        prix: 10,
      },
      {
        nom: {
          fr: "Nutella",
          en: "Nutella",
          ar: "نوتيلا",
          nl: "Nutella",
          es: "Nutella",
        },
        prix: 10,
      },
      {
        nom: {
          fr: "Baghrira amlou",
          en: "Baghrira amlou",
          ar: "بغرير أملو",
          nl: "Baghrira amlou",
          es: "Baghrira amlou",
        },
        prix: 40,
      },
    ],
    formule_enfants: {
      prix: 55,
      options: [
        {
          fr: "Mini Burger (viande hachée ou poulet) + boisson froide",
          en: "Mini Burger (minced beef or chicken) + cold drink",
          ar: "ميني برجر (لحم مفروم أو دجاج) + مشروب بارد",
          nl: "Mini Burger (gehakt of kip) + koud drankje",
          es: "Mini Burger (carne picada o pollo) + bebida fría",
        },
        {
          fr: "Mini Pizza (viande, poulet ou margarita) + frites + boisson froide",
          en: "Mini Pizza (beef, chicken or margherita) + fries + cold drink",
          ar: "ميني بيتزا (لحم، دجاج أو مارغريتا) + بطاطس مقلية + مشروب بارد",
          nl: "Mini Pizza (gehakt, kip of margherita) + friet + koud drankje",
          es: "Mini Pizza (carne, pollo o margherita) + patatas fritas + bebida fría",
        },
        {
          fr: "Pâtes Junior (bolognaise ou poulet) + frites + boisson froide",
          en: "Junior Pasta (bolognese or chicken) + fries + cold drink",
          ar: "معكرونة جونيور (بولونيز أو دجاج) + بطاطس مقلية + مشروب بارد",
          nl: "Junior Pasta (bolognese of kip) + friet + koud drankje",
          es: "Pasta Junior (boloñesa o pollo) + patatas fritas + bebida fría",
        },
      ],
    },
    extras_plats: [
      {
        nom: {
          fr: "Fromage parmesan",
          en: "Parmesan cheese",
          ar: "جبن بارميزان",
          nl: "Parmezaanse kaas",
          es: "Queso parmesano",
        },
        prix: 15,
      },
      {
        nom: {
          fr: "Dinde fumée",
          en: "Smoked turkey",
          ar: "ديك رومي مدخن",
          nl: "Gerookte kalkoen",
          es: "Pavo ahumado",
        },
        prix: 15,
      },
      {
        nom: {
          fr: "Saumon",
          en: "Salmon",
          ar: "سلمون",
          nl: "Zalm",
          es: "Salmón",
        },
        prix: 35,
      },
      {
        nom: {
          fr: "Thon",
          en: "Tuna",
          ar: "تونة",
          nl: "Tonijn",
          es: "Atún",
        },
        prix: 15,
      },
    ],
  },
} as const;

// Group categories into top-level sections (with subcategories where applicable)
export type Section = {
  key: string;
  subcategories: { key: string; categoryKey: string }[];
};

export const sections: Section[] = [
  {
    key: "petit_dejeuner_section",
    subcategories: [
      { key: "petit_dejeuner", categoryKey: "petit_dejeuner" },
      { key: "extras_petit_dejeuner", categoryKey: "extras_petit_dejeuner" },
      { key: "omelettes", categoryKey: "omelettes" },
      { key: "oeufs_au_plat", categoryKey: "oeufs_au_plat" },
      { key: "croques", categoryKey: "croques" },
      { key: "brunchs", categoryKey: "brunchs" },
    ],
  },
  {
    key: "entrees_section",
    subcategories: [
      { key: "entrees_froides", categoryKey: "entrees_froides" },
      { key: "entrees_chaudes", categoryKey: "entrees_chaudes" },
    ],
  },
  {
    key: "plats_section",
    subcategories: [
      { key: "viandes", categoryKey: "viandes" },
      { key: "poulet", categoryKey: "poulet" },
      { key: "poissons", categoryKey: "poissons" },
      { key: "risotto", categoryKey: "risotto" },
      { key: "wok", categoryKey: "wok" },
    ],
  },
  {
    key: "pates_pizzas_section",
    subcategories: [
      { key: "pates", categoryKey: "pates" },
      { key: "pizzas", categoryKey: "pizzas" },
    ],
  },
  {
    key: "snacks_section",
    subcategories: [
      { key: "burgers", categoryKey: "burgers" },
      { key: "wraps", categoryKey: "wraps" },
      { key: "tacos", categoryKey: "tacos" },
      { key: "panini", categoryKey: "panini" },
    ],
  },
  {
    key: "enfants_section",
    subcategories: [{ key: "formule_enfants", categoryKey: "formule_enfants" }],
  },
  {
    key: "desserts_section",
    subcategories: [
      { key: "crepes_sucrees", categoryKey: "crepes_sucrees" },
      { key: "crepes_speciales", categoryKey: "crepes_speciales" },
      { key: "crepes_salees", categoryKey: "crepes_salees" },
      { key: "gaufres", categoryKey: "gaufres" },
      { key: "pancakes", categoryKey: "pancakes" },
      { key: "patisserie", categoryKey: "patisserie" },
      { key: "glaces", categoryKey: "glaces" },
    ],
  },
  {
    key: "boissons_section",
    subcategories: [
      { key: "jus", categoryKey: "jus" },
      { key: "smoothies", categoryKey: "smoothies" },
      { key: "detox", categoryKey: "detox" },
      { key: "mojitos", categoryKey: "mojitos" },
      { key: "boissons_fraiches", categoryKey: "boissons_fraiches" },
      { key: "boissons_chaudes", categoryKey: "boissons_chaudes" },
      { key: "thes", categoryKey: "thes" },
    ],
  },
];

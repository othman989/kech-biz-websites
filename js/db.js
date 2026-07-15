/**
 * Marrakech Pitch Proposals Hub - Businesses Database
 * Contains detailed metadata, styling tokens, English/French copy,
 * and web-designer sales pitch advice for 30 local establishments.
 */

const BUSINESSES = {
  // ==========================================
  // RESTAURANTS (15)
  // ==========================================
  "chez-lamine": {
    id: "chez-lamine",
    name: "Chez Lamine Hadj Mustapha",
    phone: "+212 661-732386",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(25, 75%, 45%)", // Terracotta orange
      bg: "dark",
      font: "serif",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "No website. Active on Instagram but has no digital menu or direct booking option. Relies purely on walk-ins.",
      pitchAngle: "Highlight their legendary legacy. Offer a gorgeous digital menu with direct WhatsApp order links for their famous Mechoui. Present a 'Skip the Line' reservation pitch.",
      targetAudience: "Food tourists, culinary critics, and visitors wanting authentic Moroccan clay-pot slow-cooked dishes."
    },
    languages: {
      en: {
        tagline: "The Legendary Home of Marrakech Mechoui & Tanjia",
        description: "For decades, Chez Lamine has been the ultimate culinary destination in the Medina. Our slow-cooked meats are prepared in traditional underground clay pits and clay jars, delivering an unmatched authentic flavor that has wowed global food explorers.",
        cta: "Book a Table",
        menuTitle: "Signature Dishes",
        bookingSub: "Secure your experience or pre-order slow-cooked specialties. Best enjoyed hot!",
        items: [
          { name: "Traditional Mechoui (1kg)", desc: "Whole lamb slow-roasted in our underground oven pits, seasoned with cumin and salt", price: "200 DH" },
          { name: "Tanjia Marrakchia", desc: "Slow-cooked beef knuckle with garlic, cumin, saffron, preserved lemon, and olive oil in a clay jar", price: "150 DH" },
          { name: "Medina Charcoal Skewers", desc: "Spiced minced beef or lamb skewers grilled over open red embers, served with warm khobz", price: "90 DH" }
        ]
      },
      fr: {
        tagline: "Le Temple Légendaire du Méchoui & de la Tanjia",
        description: "Depuis des décennies, Chez Lamine est l'adresse incontournable de la Médina. Nos viandes fondantes sont cuites lentement dans des fours traditionnels en terre battue et des jarres d'argile, offrant une saveur authentique qui séduit les gourmets du monde entier.",
        cta: "Réserver une Table",
        menuTitle: "Nos Spécialités",
        bookingSub: "Sécurisez votre table ou précommandez nos viandes mijotées. À d'éguster bien chaud !",
        items: [
          { name: "Méchoui Traditionnel (1kg)", desc: "Agneau entier rôti à l'étouffée dans nos puits d'argile souterrains, assaisonné de cumin et sel", price: "200 DH" },
          { name: "Tanjia Marrakchia", desc: "Jarret de bœuf mijoté à l'ail, cumin, safran, citron confit et huile d'olive dans une jarre en terre", price: "150 DH" },
          { name: "Brochettes de la Médina", desc: "Brochettes de bœuf ou d'agneau haché épicé grillées au charbon de bois, servies avec du pain chaud", price: "90 DH" }
        ]
      }
    }
  },

  "maison-couscous": {
    id: "maison-couscous",
    name: "La Maison du Couscous",
    phone: "+212 524-431090",
    type: "restaurant",
    location: "Gueliz",
    theme: {
      primary: "hsl(35, 80%, 42%)", // Warm Gold
      bg: "light",
      font: "serif",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "No website. Listed on TripAdvisor with outdated menu images and reviews asking about hours.",
      pitchAngle: "Pitch a dedicated Friday Couscous Pre-Order portal and corporate delivery menu for Gueliz office workers.",
      targetAudience: "Local business professionals, families, and tourists seeking the best hand-rolled semolina in Marrakech."
    },
    languages: {
      en: {
        tagline: "Savor the Authentic Art of Hand-Rolled Moroccan Couscous",
        description: "Welcome to La Maison du Couscous, where we prepare seven-vegetable couscous using ancestral recipes passed down through generations. Every grain of semolina is hand-rolled and steamed three times to perfection.",
        cta: "Reserve Friday Couscous",
        menuTitle: "Our Couscous Selection",
        bookingSub: "Couscous is traditionally served on Fridays, but available daily with reservation. Reserve in advance!",
        items: [
          { name: "Royal Couscous (7 Vegetables)", desc: "Hand-rolled semolina with chicken, beef, lamb, merguez, and caramelized sweet onions with raisins (Tfaya)", price: "120 DH" },
          { name: "Vegetarian Oasis Couscous", desc: "Steamed semolina topped with pumpkin, zucchini, carrots, turnips, cabbage, chickpeas, and sweet broth", price: "85 DH" },
          { name: "Berber Barley Couscous", desc: "Traditional rustic cracked barley grains topped with organic baby vegetables and slow-braised beef", price: "110 DH" }
        ]
      },
      fr: {
        tagline: "Découvrez l'Art Authentique du Couscous Roulé à la Main",
        description: "Bienvenue à La Maison du Couscous, où chaque plat est préparé selon des recettes ancestrales. Notre semoule est délicatement roulée à la main et cuite à la vapeur trois fois pour obtenir une texture d'une légèreté incomparable.",
        cta: "Réserver pour Vendredi",
        menuTitle: "Notre Carte de Couscous",
        bookingSub: "Le couscous est traditionnellement servi le vendredi, mais disponible tous les jours sur réservation.",
        items: [
          { name: "Couscous Royal (7 Légumes)", desc: "Semoule fine avec poulet, bœuf, agneau, merguez, légumes frais et oignons caramélisés aux raisins (Tfaya)", price: "120 DH" },
          { name: "Couscous Végétarien de l'Oasis", desc: "Semoule parfumée garnie de potiron, courgettes, carottes, navets, pois chiches et oignons fondants", price: "85 DH" },
          { name: "Couscous Belboula d'Orge", desc: "Couscous traditionnel à base de grains d'orge concassés, accompagné de légumes bio et bœuf mijoté", price: "110 DH" }
        ]
      }
    }
  },

  "bistro-arabe": {
    id: "bistro-arabe",
    name: "Le Bistro Arabe",
    phone: "+212 524-384910",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(340, 50%, 35%)", // Deep Maroon / Burgundy
      bg: "dark",
      font: "display",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Only has a basic social page. No table reservations online. Visitors often complain about not being able to book on busy nights.",
      pitchAngle: "Pitch a luxury, candle-lit reservation landing page that highlights their live Andalusian musicians and fusion menu.",
      targetAudience: "Luxury seekers, couples, and premium diners wanting live entertainment with fine dining."
    },
    languages: {
      en: {
        tagline: "An Andalusian Culinary Symphony in the Heart of Marrakech",
        description: "Immerse yourself in a luxurious candlelit setting where historical Andalusian melodies meet refined Moroccan gastronomy. Le Bistro Arabe elevates classic local dishes with modern French-Moroccan culinary techniques.",
        cta: "Reserve a Table",
        menuTitle: "Gourmet Fusion",
        bookingSub: "Book a romantic evening accompanied by live oud and lute music. Dress code: Elegant.",
        items: [
          { name: "Duck Magret with Figs", desc: "Pan-seared premium duck breast glazed with wild Atlas honey, fresh figs, and a touch of orange blossom", price: "190 DH" },
          { name: "Saffron Seafood Pastilla", desc: "Crispy layers of paper-thin pastry filled with fresh Atlantic lobster, monkfish, vermicelli, and mild saffron cream", price: "175 DH" },
          { name: "Lamb Tagine with Preserved Apricots", desc: "Slow-stewed tender lamb shank caramelized with soft apricots, roasted almonds, and sesame seeds", price: "165 DH" }
        ]
      },
      fr: {
        tagline: "Une Symphonie Culinaire Andalouse au Cœur de Marrakech",
        description: "Plongez dans une atmosphère feutrée et tamisée où les mélodies de l'oud rencontrent la haute gastronomie marocaine. Le Bistro Arabe sublime les recettes traditionnelles avec des touches culinaires françaises modernes.",
        cta: "Réserver une Table",
        menuTitle: "Fusion Gastronomique",
        bookingSub: "Réservez une soirée romantique bercée par des musiciens d'oud en direct. Tenue correcte exigée.",
        items: [
          { name: "Magret de Canard aux Figues", desc: "Magret de canard poêlé, laqué au miel sauvage de l'Atlas, figues fraîches et effluves de fleur d'oranger", price: "190 DH" },
          { name: "Pastilla de la Mer au Safran", desc: "Feuilles de brik croustillantes farcies au homard, lotte, vermicelles de riz et crème légère safranée", price: "175 DH" },
          { name: "Tajine d'Agneau aux Abricots", desc: "Souris d'agneau fondante caramélisée aux abricots moelleux, amandes grillées et graines de sésame", price: "165 DH" }
        ]
      }
    }
  },

  "cafe-caravan": {
    id: "cafe-caravan",
    name: "Café Caravane",
    phone: "+212 612-457891",
    type: "restaurant",
    location: "Mellah",
    theme: {
      primary: "hsl(14, 75%, 48%)", // Warm Terracotta / Clay
      bg: "light",
      font: "sans",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Relies entirely on tourist foot traffic in the Jewish Quarter. No web menu or directions.",
      pitchAngle: "Pitch a boho-chic landing page with interactive directions, map integration, and an Instagram-friendly photo menu.",
      targetAudience: "Backpackers, young travelers, digital nomads, and artistic souls looking for a cozy hangout."
    },
    languages: {
      en: {
        tagline: "Bohemian Desert Vibes & Eclectic Moroccan Bites",
        description: "Nestled in the historic Mellah district, Café Caravane is a welcoming oasis filled with vintage travel books, colorful rugs, and cozy corners. We serve eclectic breakfast platters, healthy juices, and Moroccan street snacks.",
        cta: "Find Our Corner",
        menuTitle: "All-Day Eats",
        bookingSub: "No reservation needed for small groups, but contact us via WhatsApp to book our cozy rooftop lounge!",
        items: [
          { name: "The Nomad Breakfast", desc: "Two fried eggs, warm goat cheese, marinated olives, freshly squeezed orange juice, honey, and baghrir pancakes", price: "65 DH" },
          { name: "Avocado & Argan Toast", desc: "Toasted sourdough bread topped with mashed avocado, poached organic egg, goat cheese crumbles, and cosmetic-grade argan oil drizzle", price: "55 DH" },
          { name: "Slow-Drip Mint Iced Tea", desc: "Our house cold-brew spearmint tea sweetened with organic agave nectar and freshly squeezed lemon juice", price: "30 DH" }
        ]
      },
      fr: {
        tagline: "Ambiance Bohème & Cuisine Marocaine Électique",
        description: "Niché dans le quartier historique du Mellah, le Café Caravane est une oasis chaleureuse décorée de tapis berbères et de livres de voyage. Savourez nos petits-déjeuners gourmands, jus frais et tapas marocains faits maison.",
        cta: "Trouver Notre Café",
        menuTitle: "Menu Toute la Journée",
        bookingSub: "Sans réservation pour les petits groupes. Contactez-nous sur WhatsApp pour privatiser notre salon toit-terrasse.",
        items: [
          { name: "Le Petit-Déjeuner Nomade", desc: "Deux œufs sur le plat, fromage de chèvre chaud, olives marinées, crêpes baghrir, miel et jus d'orange frais", price: "65 DH" },
          { name: "Tartine Avocat & Argan", desc: "Pain au levain toasté, écrasé d'avocat frais, œuf poché bio, miettes de chèvre et filet d'huile d'argan alimentaire", price: "55 DH" },
          { name: "Thé Glacé à la Menthe Maison", desc: "Thé vert infusé à froid avec feuilles de menthe fraîches, nectar d'agave bio et zeste de citron", price: "30 DH" }
        ]
      }
    }
  },

  "jnane-marrakech": {
    id: "jnane-marrakech",
    name: "Jnane Marrakech",
    phone: "+212 524-358092",
    type: "restaurant",
    location: "Ourika Road",
    theme: {
      primary: "hsl(142, 45%, 32%)", // Soft Olive Green
      bg: "light",
      font: "sans",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "No website. Farm-to-table dining located km 12 Ourika Road. Tourists don't know it exists without a driver recommending it.",
      pitchAngle: "Pitch a beautiful botanical-themed booking page highlighting their organic garden tours and pool-day packages.",
      targetAudience: "Eco-tourists, families, and residents wanting to escape the busy city for a farm-to-table garden lunch."
    },
    languages: {
      en: {
        tagline: "Organic Farm-to-Table Moroccan Garden Escape",
        description: "Jnane Marrakech is a peaceful eco-sanctuary located on the road to the Atlas Mountains. Dine under olive trees, walk through our organic herb and vegetable gardens, and enjoy slow-cooked meals made with ingredients harvested just hours before.",
        cta: "Book Garden Lunch",
        menuTitle: "Fresh Garden Harvest",
        bookingSub: "Includes optional access to our natural swimming pool and a guided garden tour before lunch. Highly recommended!",
        items: [
          { name: "Farm-to-Table Vegetable Tagine", desc: "Seasoned organic vegetables slow-cooked in cold-pressed olive oil, mountain herbs, and a touch of wild thyme", price: "95 DH" },
          { name: "Free-Range Herb Roasted Chicken", desc: "Sustainably raised chicken roasted with organic lemons, garden rosemary, garlic cloves, and preserved green olives", price: "135 DH" },
          { name: "Atlas Wildflower Honey Crêpes", desc: "Msemmen flatbreads served warm with a drizzle of pure organic wildflower honey harvested from our garden hives", price: "45 DH" }
        ]
      },
      fr: {
        tagline: "Escapade Champêtre & Cuisine Bio du Potager",
        description: "Jnane Marrakech est un éco-sanctuaire paisible situé sur la route de l'Ourika. Déjeunez sous les oliviers, visitez notre potager biologique et savourez des plats préparés avec des produits récoltés le matin même.",
        cta: "Réserver un Déjeuner",
        menuTitle: "Le Potager à Table",
        bookingSub: "Comprend un accès facultatif à notre piscine naturelle et une visite guidée du domaine avant le repas.",
        items: [
          { name: "Tajine du Potager Bio", desc: "Sélection de légumes de saison cuits lentement à l'étouffée, arrosés d'huile d'olive de l'Ourika et herbes fraîches", price: "95 DH" },
          { name: "Poulet Fermier aux Herbes du Domaine", desc: "Poulet fermier rôti au citron bio du jardin, romarin frais, ail confit et olives vertes maison", price: "135 DH" },
          { name: "Msemmen au Miel de l'Atlas", desc: "Crêpes marocaines feuilletées servies chaudes avec du miel pur issu de nos ruches familiales", price: "45 DH" }
        ]
      }
    }
  },

  "dar-belkabir": {
    id: "dar-belkabir",
    name: "Dar Belkabir",
    phone: "+212 524-390812",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(32, 60%, 38%)", // Deep Clay / Bronze
      bg: "dark",
      font: "serif",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Only listed on Facebook. Authentic Fassi (Fez style) heritage recipes. Hard to find in Medina alleyways.",
      pitchAngle: "Pitch a legacy brand landing page that displays high-resolution photos of their historic courtyard and interactive map routing.",
      targetAudience: "History buffs, couples, and food lovers seeking the complex sweet-and-savory flavors of traditional Fes cuisine."
    },
    languages: {
      en: {
        tagline: "Heritage Fassi Culinary Traditions in a Historic Riad",
        description: "Dar Belkabir preserves the ancient culinary secrets of Fes, the cultural capital of Morocco. Nestled in a quiet Medina alleyway, our dining rooms are adorned with high ceilings, handcrafted plaster, and hand-painted cedar wood.",
        cta: "Reserve Heritage Dinner",
        menuTitle: "Fassi Specialties",
        bookingSub: "As our dishes require intricate slow-cooking preparation, reservations must be made at least 4 hours in advance.",
        items: [
          { name: "Traditional Pigeon Pastilla", desc: "Authentic sweet-savory pie with slow-cooked shredded pigeon, eggs, cinnamon, toasted crushed almonds, and sugar dust", price: "160 DH" },
          { name: "Sweet-Savory Lamb M'rouzia", desc: "Historic festive dish of lamb shank stewed with raisins, honey, and Ras el Hanout spices, topped with fried almonds", price: "170 DH" },
          { name: "Fez Style Orange & Olive Salad", desc: "Refreshing slices of sweet local oranges dressed with cured black olives, cold-pressed olive oil, cumin, and fresh mint", price: "50 DH" }
        ]
      },
      fr: {
        tagline: "L'Héritage Gastronomique de Fès au Cœur de Marrakech",
        description: "Le Dar Belkabir préserve les secrets de la cuisine traditionnelle fassie dans un cadre somptueux. Notre riad historique, orné de boiseries ciselées et de zelliges d'époque, offre une immersion culinaire hors du temps.",
        cta: "Réserver un Dîner d'Exception",
        menuTitle: "Traditions de Fès",
        bookingSub: "Nos plats nécessitant de nombreuses heures de mijotage, les réservations doivent être effectuées 4h à l'avance.",
        items: [
          { name: "Pastilla Traditionnelle au Pigeon", desc: "Feuilleté sucré-salé d'époque farci au pigeon effiloché, œufs, cannelle, amandes concassées et sucre glace", price: "160 DH" },
          { name: "M'rouzia d'Agneau de Fès", desc: "Plat impérial de jarret d'agneau confit aux raisins secs, miel pur et épices Ras el Hanout, parsemé d'amandes frites", price: "170 DH" },
          { name: "Salade Fassi aux Oranges et Olives", desc: "Salade fraîche d'oranges douces locales, olives noires de table, huile d'olive vierge, pincée de cumin et menthe ciselée", price: "50 DH" }
        ]
      }
    }
  },

  "chez-bejgueni": {
    id: "chez-bejgueni",
    name: "Chez Bejgueni Grillades",
    phone: "+212 524-430215",
    type: "restaurant",
    location: "Gueliz",
    theme: {
      primary: "hsl(0, 70%, 40%)", // Rich Charcoal Red
      bg: "light",
      font: "sans",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Highly popular local grill. No website, no digital menu. Very busy street-side service. Customers wait long for tables.",
      pitchAngle: "Pitch a fast, responsive digital menu landing page that supports pre-ordering or curbside pickup for busy Gueliz locals.",
      targetAudience: "Busy locals, office staff, street food lovers, and groups wanting casual, high-volume delicious charcoal grills."
    },
    languages: {
      en: {
        tagline: "The Legendary Charcoal Grill Master of Gueliz since 1985",
        description: "Welcome to Chez Bejgueni, Marrakech's favorite casual meat house. Known for serving the freshest lamb, beef, and turkey skewers grilled to sizzling perfection over real oak embers. Simple, delicious, and incredibly fast.",
        cta: "Order Call & Collect",
        menuTitle: "Sizzling Grills",
        bookingSub: "Skip the line! Place your grill order for quick pickup or reserve a table for family dinners.",
        items: [
          { name: "Minced Kefta Platter", desc: "Spiced minced beef blended with fresh herbs and onions, grilled over charcoal, served with house sauce and fries", price: "75 DH" },
          { name: "Tender Beef Tenderloin Skewers", desc: "Marinated cubes of prime Moroccan beef cooked over open fire, served with fire-roasted peppers and tomato", price: "90 DH" },
          { name: "Spicy Merguez Sausage Wrap", desc: "House-made hot beef and lamb sausages, seasoned with paprika and garlic, wrapped in fresh flatbread", price: "45 DH" }
        ]
      },
      fr: {
        tagline: "Le Roi Incontesté des Grillades au Charbon à Guéliz depuis 1985",
        description: "Chez Bejgueni est l'adresse mythique des amateurs de viandes à Marrakech. Nous servons des brochettes d'agneau, de bœuf et de dinde grillées à la perfection sur de vraies braises de chêne. Simple, copieux et convivial.",
        cta: "Commander à Emporter",
        menuTitle: "Nos Grils Crépitants",
        bookingSub: "Évitez l'attente ! Passez votre commande de brochettes par WhatsApp ou réservez votre table.",
        items: [
          { name: "Assiette Kefta Tradition", desc: "Kefta de bœuf maison finement assaisonnée d'herbes et d'épices, grillée au feu de bois, accompagnée de frites", price: "75 DH" },
          { name: "Brochettes de Filet de Bœuf", desc: "Morceaux de filet de bœuf tendre marinés à la marocaine, grillés et servis avec poivrons et tomates braisés", price: "90 DH" },
          { name: "Sandwich Merguez Épicé", desc: "Merguez artisanales de bœuf et d'agneau grillées, glissées dans un pain rond marocain chaud avec sauce maison", price: "45 DH" }
        ]
      }
    }
  },

  "medina-rooftop": {
    id: "medina-rooftop",
    name: "Le Medina Rooftop",
    phone: "+212 623-611121",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(20, 80%, 55%)", // Vibrant Sunset Amber
      bg: "dark",
      font: "display",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "No website. Huge Instagram page but direct message (DM) booking is unmanaged. Loses customers daily due to late replies.",
      pitchAngle: "Pitch a beautiful mobile-first booking landing page that integrates directly with WhatsApp Business for instant automated table confirmations.",
      targetAudience: "Instagram-focused travelers, cocktail/mocktail fans, and sunset seekers wanting Medina panoramic views."
    },
    languages: {
      en: {
        tagline: "Watch the Medina Sunset with Handcrafted Tapas & Cool Beats",
        description: "Le Medina Rooftop offers a scenic terrace experience directly overlooking Jemaa el-Fna. Sip on creative herbal mocktails, taste bite-sized Moroccan fusion tapas, and relax as the call to prayer echoes across the orange desert sky.",
        cta: "Reserve Sunset Lounge",
        menuTitle: "Moroccan Tapas & Mocktails",
        bookingSub: "Sunset seating is highly coveted and books out daily. Secure your rooftop spot now!",
        items: [
          { name: "Mini Sweet Onion Pastillas", desc: "Miniature savory rolls filled with caramelized onions, fresh almonds, and free-range shredded chicken", price: "70 DH" },
          { name: "Marrakech Sunset Mocktail", desc: "Fresh pomegranate juice, orange blossom water, pressed lime, organic honey syrup, and sparkling water", price: "45 DH" },
          { name: "Spiced Kefta Sliders", desc: "Three flame-grilled mini beef sliders topped with goat cheese, caramelized figs, and rocket salad", price: "80 DH" }
        ]
      },
      fr: {
        tagline: "Admirez le Coucher de Soleil sur la Médina au Rythme des Beats",
        description: "Le Medina Rooftop est l'un des plus beaux spots perchés de la ville. Dégustez des mocktails signature à l'eau de fleur d'oranger et des tapas marocains modernes tout en contemplant les toits dorés de la Médina.",
        cta: "Réserver au Sunset",
        menuTitle: "Tapas Marocains & Jus",
        bookingSub: "Les places en terrasse au coucher du soleil sont très demandées. Réservez votre table à l'avance !",
        items: [
          { name: "Mini Pastillas Sucrées-Salées", desc: "Croustillants de brik individuels farcis aux oignons caramélisés, poulet fermier effiloché et amandes", price: "70 DH" },
          { name: "Mocktail Marrakech Sunset", desc: "Pur jus de grenade, eau de fleur d'oranger, citron vert pressé, sirop de miel de l'Atlas et eau pétillante", price: "45 DH" },
          { name: "Mini Burgers de Kefta Épicés", desc: "Trois sliders de kefta grillés au feu de bois, fromage de chèvre frais, figues caramélisées et roquette", price: "80 DH" }
        ]
      }
    }
  },

  "ksar-saoussan": {
    id: "ksar-saoussan",
    name: "Ksar Es Saoussan Dining",
    phone: "+212 524-441609",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(35, 45%, 25%)", // Luxurious Antique Bronze
      bg: "dark",
      font: "serif",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Historic riad restaurant. No website. Difficult to find (located deep in Bab Laksour). Relies on high-end travel agents.",
      pitchAngle: "Pitch an exclusive, ultra-luxury dinner invitation landing page with hidden door access instructions and pre-selected banquet booking.",
      targetAudience: "Luxury travelers, VIP guests, and food lovers looking for a traditional multi-course imperial Moroccan feast."
    },
    languages: {
      en: {
        tagline: "An Imperial Moroccan Banquet in an 18th-Century Palace",
        description: "Step through our discrete wooden door into a world of pure imperial luxury. Ksar Es Saoussan is a meticulously preserved 18th-century riad palace hosting exclusive, multi-course Moroccan banquets served with true hospitality.",
        cta: "Request Banquet Invitation",
        menuTitle: "The Royal Banquet Menu",
        bookingSub: "We host only a limited number of guests each evening. Formal reservation request required.",
        items: [
          { name: "The Imperial Pastilla", desc: "A colossal pastilla of wild almonds, shredded young pigeon, sugar, cinnamon, and a delicate pastry crust", price: "Included in Banquet" },
          { name: "Seven-Hour Lamb Tanjia", desc: "Prime lamb shoulder slow-melted in clay pots with saffron filaments, aged smen, preserved garlic, and lemon", price: "Included in Banquet" },
          { name: "Stuffed Dates & Fine Moroccan Pastries", desc: "Gourmet selection of almond gazelle horns, chebakia, and dates filled with home-made marzipan and walnuts", price: "Included in Banquet" }
        ]
      },
      fr: {
        tagline: "Un Banquet Impérial Marocain dans un Palais du XVIIIe Siècle",
        description: "Franchissez notre porte dérobée et découvrez l'élégance absolue. Le Ksar Es Saoussan est un palais royal du XVIIIe siècle magnifiquement préservé, accueillant des dîners gastronomiques en plusieurs services d'une finesse absolue.",
        cta: "Demander une Invitation",
        menuTitle: "Le Grand Menu Impérial",
        bookingSub: "Nous accueillons un nombre restreint de convives par soir. Réservation formelle obligatoire.",
        items: [
          { name: "La Pastilla Impériale", desc: "Une immense pastilla traditionnelle aux amandes sauvages, pigeon effiloché délicat, sucre et cannelle", price: "Compris dans le Menu" },
          { name: "Tanjia d'Agneau de Sept Heures", desc: "Épaule d'agneau fondante confite dans une jarre de terre avec filaments de safran bio, smen et citron confit", price: "Compris dans le Menu" },
          { name: "Cornes de Gazelle & Douceurs", desc: "Sélection raffinée de pâtisseries d'apparat aux amandes et dattes royales farcies de pâte d'amande maison", price: "Compris dans le Menu" }
        ]
      }
    }
  },

  "table-eliane": {
    id: "table-eliane",
    name: "La Table d'Eliane Bistro",
    phone: "+212 524-458900",
    type: "restaurant",
    location: "Hivernage",
    theme: {
      primary: "hsl(190, 40%, 30%)", // Sleek Deep Teal
      bg: "light",
      font: "sans",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Chic neighborhood bistro. No web presence, relies on hotel cards. Locals want an online menu and table bookings.",
      pitchAngle: "Pitch a modern, French-inspired bistro landing page featuring a dynamic lunch-special menu that updates weekly.",
      targetAudience: "Hivernage expats, international business professionals, and lovers of classic French cuisine with Moroccan spices."
    },
    languages: {
      en: {
        tagline: "Chic Parisian Bistro Classics with Moroccan Sunset Soul",
        description: "La Table d'Eliane combines the timeless sophistication of a Parisian sidewalk bistro with the exotic flavors of Marrakech. Enjoy fine meats, freshly baked French breads, and handcrafted pastries in a stylish Hivernage terrace.",
        cta: "Book Bistro Table",
        menuTitle: "Bistro Specialties",
        bookingSub: "Enjoy outdoor seating on our tree-shaded patio. Walk-ins welcome, but booking secures the best patio tables.",
        items: [
          { name: "Saffron Bouillabaisse", desc: "Classic rich French fish stew made with fresh Atlantic red mullet, prawns, fennel, and a spicy saffron rouille crust", price: "180 DH" },
          { name: "Atlas Honey Duck Breast", desc: "Pan-roasted French duck breast served medium-rare, glazed with rosemary honey and toasted walnut mash", price: "195 DH" },
          { name: "Lemon Tart with Basil", desc: "Silky citrus tart flavored with fresh garden basil oil, baked in a crispy almond butter pastry shell", price: "60 DH" }
        ]
      },
      fr: {
        tagline: "L'Élégance du Bistro Parisien aux Saveurs de l'Atlas",
        description: "La Table d'Eliane mêle le charme intemporel des bistrots parisiens aux épices chaleureuses du Maroc. Savourez nos viandes d'exception, pains faits maison et desserts raffinés sur notre magnifique terrasse arborée de l'Hivernage.",
        cta: "Réserver au Bistro",
        menuTitle: "La Carte du Bistro",
        bookingSub: "Terrasse ombragée disponible. La réservation vous garantit la meilleure table du patio.",
        items: [
          { name: "Bouillabaisse au Safran", desc: "Soupe de poissons de l'Atlantique, crevettes, rougets grillés, fenouil et croûtons frottés à la rouille safranée", price: "180 DH" },
          { name: "Magret de Canard au Miel d'Atlas", desc: "Magret de canard rôti rosé, glacé au miel sauvage de romarin, accompagné d'une purée d'amandes douces", price: "195 DH" },
          { name: "Tarte Citron Basilic", desc: "Crémeux citron acidulé infusé au basilic frais du jardin, sur une pâte sablée croustillante pur beurre d'amandes", price: "60 DH" }
        ]
      }
    }
  },

  "al-fassia-trad": {
    id: "al-fassia-trad",
    name: "Al Fassia Traditional",
    phone: "+212 524-434060",
    type: "restaurant",
    location: "Gueliz",
    theme: {
      primary: "hsl(8, 65%, 42%)", // Rich Royal Red
      bg: "dark",
      font: "serif",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Legendary women-run restaurant. They have some web listings but no modern, sleek mobile-friendly landing page with high-res tagine visuals.",
      pitchAngle: "Pitch an elegant, heritage-driven storytelling landing page that focuses on their all-female culinary staff and authentic tagines.",
      targetAudience: "Feminist travelers, gourmands, and visitors wishing to try the absolute standard of home-cooked Moroccan tagines."
    },
    languages: {
      en: {
        tagline: "The Absolute Standard of Traditional Moroccan Tagines",
        description: "Al Fassia is a culinary institution in Marrakech, run entirely by an extraordinary team of Moroccan women. We specialize in slow-cooked tagines, pastillas, and cooked salads, prepared with patience and loving care according to age-old home recipes.",
        cta: "Reserve Traditional Feast",
        menuTitle: "Famous Slow-Cooked Tagines",
        bookingSub: "Known globally for our refined and delicate tagines. High demand every night. Early booking essential.",
        items: [
          { name: "Lamb Tagine with Prunes & Almonds", desc: "Superb sweet tagine of meltingly tender lamb shank stewed with dark prunes, toasted almonds, and boiled eggs", price: "165 DH" },
          { name: "Chicken Tagine with Preserved Lemons", desc: "Classic tangy tagine of young free-range chicken roasted with salty preserved lemons, green olives, and saffron broth", price: "140 DH" },
          { name: "Cooked Moroccan Salad Feast", desc: "A magnificent assortment of 10 warm and cold cooked salads including spicy eggplant zaalouk, roasted peppers, and sweet carrots", price: "95 DH" }
        ]
      },
      fr: {
        tagline: "La Haute Tradition Culinaire Marocaine au Féminin",
        description: "Al Fassia est une véritable institution marrakchie, gérée exclusivement par une équipe de femmes d'exception. Nous perpétuons l'art des tajines mijotés, pastillas et salades cuites avec la patience et l'amour des foyers d'autrefois.",
        cta: "Réserver une Table",
        menuTitle: "Nos Célèbres Tajines",
        bookingSub: "Reconnu mondialement pour la délicatesse de nos plats. Réservation indispensable très à l'avance.",
        items: [
          { name: "Tajine d'Agneau aux Pruneaux & Amandes", desc: "Épaule d'agneau fondante mijotée aux pruneaux confits, amandes entières grillées et graines de sésame", price: "165 DH" },
          { name: "Tajine de Poulet aux Citrons Confits", desc: "Poulet fermier mijoté dans un bouillon safrané, citrons confits au sel et olives vertes de table", price: "140 DH" },
          { name: "Sélection de 10 Salades Marocaines", desc: "Défilé de dix salades cuites chaudes et froides : zaalouk d'aubergines, salade de carottes au cumin, poivrons marinés", price: "95 DH" }
        ]
      }
    }
  },

  "naranj-leb": {
    id: "naranj-leb",
    name: "Naranj Moroccan-Levantine",
    phone: "+212 524-389025",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(28, 80%, 48%)", // Vibrant Tangerine / Orange
      bg: "light",
      font: "sans",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Very popular Levantine fusion restaurant in Medina. No proper website. Uses social media and booking engines that take commissions.",
      pitchAngle: "Pitch a high-conversion direct booking site to bypass booking portals and save on hefty 15% commissions.",
      targetAudience: "Tourists and expats wanting a fresh Mediterranean alternative to tagines inside the Medina."
    },
    languages: {
      en: {
        tagline: "Where Moroccan Spices Meet the Magic of the Levant",
        description: "Naranj is a beautifully decorated oasis in the Medina, combining the warm spices of Moroccan cooking with the vibrant, fresh mezze plates of Lebanon and Syria. Dine in our central skylit patio or under the starry sky on our rooftop.",
        cta: "Book Patio Table",
        menuTitle: "Our Mediterranean Mezze",
        bookingSub: "A refreshing, fresh culinary alternative. Safe and direct booking with instant WhatsApp validation.",
        items: [
          { name: "Levantine Mezze Platter", desc: "A colorful assortment of freshly blended hummus, smoky mutabbal eggplant, crispy falafel, tabbouleh, and warm flatbreads", price: "110 DH" },
          { name: "Saffron Chicken Shish Taouk", desc: "Tender cubes of chicken breast marinated in organic garlic, yogurt, and saffron, grilled over embers and served on garlic flatbread", price: "130 DH" },
          { name: "Orange Blossom Halva Parfait", desc: "Creamy iced dessert infused with premium sesame halva, fresh oranges, and organic orange blossom honey", price: "55 DH" }
        ]
      },
      fr: {
        tagline: "Quand les Épices du Maroc Rencontrent les Saveurs du Levant",
        description: "Le Naranj est un havre de paix au décor soigné. Nous célébrons la rencontre des saveurs du Maroc et du Moyen-Orient à travers des mezzés frais et parfumés. Profitez de notre patio lumineux ou de notre terrasse céleste.",
        cta: "Réserver un Canapé Patio",
        menuTitle: "Nos Mezzés du Soleil",
        bookingSub: "Une cuisine saine et ensoleillée. Réservez directement pour obtenir une confirmation WhatsApp.",
        items: [
          { name: "Plateau de Mezzés du Levant", desc: "Assortiment d'houmous crémeux, caviar d'aubergine fumé (mutabbal), falafels dorés, taboulé vert et pains libanais chauds", price: "110 DH" },
          { name: "Chich Taouk de Poulet au Safran", desc: "Brochettes de blanc de poulet marinées à l'ail, yaourt et safran pur, cuites sur braises et servies avec sauce toum", price: "130 DH" },
          { name: "Parfait Glacé Halva & Fleur d'Oranger", desc: "Dessert glacé onctueux à la halva de sésame, suprêmes d'orange de Marrakech et miel de fleur d'oranger", price: "55 DH" }
        ]
      }
    }
  },

  "cafe-epices-med": {
    id: "cafe-epices-med",
    name: "Café des Épices Medina",
    phone: "+212 524-391770",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(35, 75%, 48%)", // Deep Saffron Yellow
      bg: "light",
      font: "sans",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "The world-famous red cafe in Spice Square. Has great social presence but no streamlined, fast mobile landing page with instant location mapping.",
      pitchAngle: "Pitch an ultra-fast, trendy mobile page focusing on quick drink/sandwich menus, rooftop live view, and interactive map locator.",
      targetAudience: "Tourists needing a reliable, scenic rest stop in the medina to escape the sun and recharge."
    },
    languages: {
      en: {
        tagline: "The Iconic Rooftop Oasis in the Heart of Spice Square",
        description: "Café des Épices is Marrakech's most famous meeting point. Adorned in dusty terracotta red, our cafe offers travelers a three-story oasis directly overlooking Rahba Kedima. Grab a fresh iced mint tea and watch the medina bustle from above.",
        cta: "See Rooftop View",
        menuTitle: "Quick Refreshments & Light Bites",
        bookingSub: "Walk-ins are standard, but large groups and photography crews can reserve our top-deck terrace via WhatsApp.",
        items: [
          { name: "Spiced Medina Sandwich", desc: "Fresh Moroccan flatbread stuffed with flame-grilled spiced beef, tomatoes, grilled onions, and fresh herb chermoula", price: "60 DH" },
          { name: "Traditional Mint Tea Pot", desc: "Organic green tea brewed with fresh spearmint leaves, poured high with a rich foamy collar", price: "25 DH" },
          { name: "Fresh Moroccan Avocado Shake", desc: "Creamy whole avocado blended with local dattes, almond milk, and a touch of sweet orange blossom water", price: "35 DH" }
        ]
      },
      fr: {
        tagline: "L'Escale Toit-Terrasse Incontournable de la Place des Épices",
        description: "Le Café des Épices est le point de repère le plus célèbre de la Médina. Peint en ocre traditionnel, ce café sur trois étages surplombe directement l'effervescence du marché aux épices. Ressourcez-vous à l'ombre de nos parasols.",
        cta: "Voir la Terrasse",
        menuTitle: "Boissons & Restauration Rapide",
        bookingSub: "Sans réservation au comptoir. Groupes et équipes de tournage : réservez la terrasse supérieure.",
        items: [
          { name: "Le Sandwich Spécial Médina", desc: "Pain batbout farci de viande de bœuf hachée épicée, tomates fraîches, oignons caramélisés et sauce chermoula", price: "60 DH" },
          { name: "Le Célèbre Thé à la Menthe (Grand)", desc: "Thé vert de qualité infusé à la menthe fraîche, servi dans la pure tradition marocaine avec col de mousse", price: "25 DH" },
          { name: "Milkshake Avocat & Dattes", desc: "Avocat crémeux mixé avec des dattes du Tafilalet, lait d'amande douce et zeste de fleur d'oranger", price: "35 DH" }
        ]
      }
    }
  },

  "jardin-secret-cafe": {
    id: "jardin-secret-cafe",
    name: "Le Jardin Secret Café",
    phone: "+212 524-390907",
    type: "restaurant",
    location: "Medina",
    theme: {
      primary: "hsl(150, 40%, 30%)", // Rich Botanical Green
      bg: "light",
      font: "serif",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "The cafe located inside the historical botanical garden Le Jardin Secret. No standalone web page or menu.",
      pitchAngle: "Pitch a beautiful, tranquil garden tearoom landing page that highlights their organic loose-leaf herb tea collection.",
      targetAudience: "Botanical garden visitors, couples, and travelers wishing for a serene, high-end relaxing courtyard retreat."
    },
    languages: {
      en: {
        tagline: "Tranquil Botanical Teas in Marrakech's Most Beautiful Garden",
        description: "Perched inside the breathtaking historic grounds of Le Jardin Secret, our tearoom offers an oasis of pure silence. Indulge in artisanal loose-leaf herbal teas, organic cakes, and light lunch specialties under high palms.",
        cta: "View Tea Menu",
        menuTitle: "Artisanal Botanical Teas",
        bookingSub: "Admission ticket to Le Jardin Secret is required to access the cafe. Book your combined ticket online.",
        items: [
          { name: "Rose & Sage Botanical Infusion", desc: "Sustainably harvested rosebuds, wild mountain sage, and green tea leaves brewed to order in clay pots", price: "35 DH" },
          { name: "Orange Blossom Almond Cake", desc: "Flourless almond cake flavored with cosmetic-grade organic orange blossom essence, toasted sliced almonds, and powdered sugar", price: "45 DH" },
          { name: "Medina Herb Quiche", desc: "Flaky buttery pastry crust filled with fresh spinach, organic goat cheese, caramelized onions, and local rosemary", price: "70 DH" }
        ]
      },
      fr: {
        tagline: "Thés d'Exception au Cœur du Plus Beau Jardin Botanique",
        description: "Situé à l'intérieur du domaine historique du Jardin Secret, notre salon de thé offre un cadre paisible exceptionnel. Savourez nos infusions de plantes bio et pâtisseries faites maison face aux fontaines de marbre.",
        cta: "Consulter la Carte des Thés",
        menuTitle: "Thés & Infusions du Domaine",
        bookingSub: "Le billet d'entrée au Jardin Secret est requis pour accéder au café. Réservation disponible en ligne.",
        items: [
          { name: "Infusion Rose & Sauge Sauvage", desc: "Mélange de boutons de rose séchés, sauge sauvage de l'Atlas et thé vert de qualité, servi en théière de cuivre", price: "35 DH" },
          { name: "Gâteau Moelleux Amande & Fleur d'Oranger", desc: "Moelleux sans gluten aux amandes douces, arôme de fleur d'oranger bio, parsemé d'amandes effilées", price: "45 DH" },
          { name: "Quiche aux Herbes de la Médina", desc: "Quiche croustillante aux pousses d'épinard, fromage de chèvre fermier, oignons confits et romarin sauvage", price: "70 DH" }
        ]
      }
    }
  },

  "riad-zeitoun": {
    id: "riad-zeitoun",
    name: "Riad Zeitoun Restaurant",
    phone: "+212 524-387060",
    type: "restaurant",
    location: "Mellah",
    theme: {
      primary: "hsl(28, 60%, 35%)", // Warm Olive Clay
      bg: "dark",
      font: "serif",
      heroImage: "assets/restaurant_hero.png"
    },
    pitch: {
      currentStatus: "Traditional courtyard restaurant in Mellah. No website. High TripAdvisor rankings but customers are confused about how to book tables.",
      pitchAngle: "Pitch a romantic courtyard dining reservation page with sunset candlelight visuals, custom table booking slots, and pre-ordered menu selection.",
      targetAudience: "Couples, corporate dining groups, and travelers wanting a quiet, candlelit riad dining experience away from the noise."
    },
    languages: {
      en: {
        tagline: "A Candlelit Riad Courtyard Feast of Olives & Spices",
        description: "Named after the olive tree, Riad Zeitoun welcomes diners into an intimate, open-air brick courtyard decorated with hundreds of candles. We celebrate Marrakech cooking with slow-braised meats, rich Tagines, and traditional olive tasting sessions.",
        cta: "Reserve Riad Table",
        menuTitle: "Riad Courtyard Specialties",
        bookingSub: "Dine under the stars. Free shuttle pickup from any hotel in Gueliz or Medina for confirmed dinner reservations.",
        items: [
          { name: "Lemon & Green Olive Lamb Tagine", desc: "Slow-stewed lamb shoulder simmered in a golden turmeric sauce with salty house-cured green olives and preserved lemons", price: "155 DH" },
          { name: "Moroccan Tapenade Tasting Platter", desc: "Assortment of five house-made tapenades: black olive, green olive chili, spiced walnut, lemon-herb, and tomato", price: "60 DH" },
          { name: "Spiced Fig Pastry Crisp", desc: "Crispy fried pastilla pastry layers topped with spiced honey figs, sweet cream, and toasted sesame seeds", price: "50 DH" }
        ]
      },
      fr: {
        tagline: "Un Festin Romantique aux Chandelles dans Notre Riad",
        description: "Baptisé du nom de l'olivier, le Riad Zeitoun vous convie dans un patio intimiste baigné par la lueur des bougies. Découvrez une cuisine authentique rythmée par nos viandes confites et nos célèbres dégustations d'olives marinées.",
        cta: "Réserver sous les Étoiles",
        menuTitle: "Spécialités du Riad",
        bookingSub: "Dîner en plein air. Navette gratuite disponible depuis votre hôtel (Gueliz/Medina) pour toute réservation.",
        items: [
          { name: "Tajine d'Agneau aux Citrons & Olives Vertes", desc: "Épaule d'Agneau mijotée au curcuma, accompagnée d'olives vertes charnues de notre oliveraie et citrons confits", price: "155 DH" },
          { name: "Assortiment de Tapenades Maison", desc: "Plateau de cinq tapenades artisanales : olives noires aux herbes, olives vertes pimentées, confit de tomate et noix", price: "60 DH" },
          { name: "Feuilleté Croustillant aux Figues et Miel", desc: "Mille-feuille de brik dorée garni de figues pochées au miel d'Atlas, crème pâtissière légère et sésame grillé", price: "50 DH" }
        ]
      }
    }
  },

  // ==========================================
  // SALONS, SPAS & HAMMAMS (15)
  // ==========================================
  "metamorfose": {
    id: "metamorfose",
    name: "Metamorfose Marrakech",
    phone: "+212 610-921754",
    type: "salon",
    location: "Gueliz",
    theme: {
      primary: "hsl(330, 40%, 45%)", // Luxurious Rose / Mauve
      bg: "light",
      font: "sans",
      heroImage: "assets/salon_hero.png"
    },
    pitch: {
      currentStatus: "Highly luxury Gueliz salon. Excellent brand but has no dedicated web catalog. Only Instagram links which make finding their pricing sheets difficult.",
      pitchAngle: "Pitch a modern, ultra-elegant services catalog and beauty booking landing page with visible hair/nails pricing sheets and WhatsApp direct booking.",
      targetAudience: "Luxury residents, expats, and travelers wanting international-standard hair coloring and nail styling."
    },
    languages: {
      en: {
        tagline: "High-End French Hair Styling & Advanced Nail Artistry",
        description: "Metamorfose Marrakech is the ultimate beauty salon in the modern Gueliz district. Combining premium French styling expertise with state-of-the-art nail care, we offer a peaceful luxury escape to reinvent your look and pamper your soul.",
        cta: "Book Appointment",
        menuTitle: "Premium Beauty Menu",
        bookingSub: "We offer both salon treatments and luxury private at-home beauty services in Marrakech. Select your preferred date.",
        items: [
          { name: "Balayage Signature Antoine", desc: "Our famous customized French hand-painted hair coloring technique, including nourishing keratin hair wash and blow-dry styling", price: "650 DH" },
          { name: "Luxury Gel Extensions & Nail Art", desc: "Premium full-set nail extensions with custom, hand-painted luxury nail designs, cuticle care, and nourishing argan massage", price: "400 DH" },
          { name: "Advanced Hydrafacial Skin Glow", desc: "Multi-step medical-grade skin treatment to deeply cleanse, exfoliate, and hydrate the skin with antioxidant serums", price: "500 DH" }
        ]
      },
      fr: {
        tagline: "Haute Coiffure Française & Stylisme Ongulaire d'Exception",
        description: "Metamorfose Marrakech est le temple de la beauté à Guéliz. Mêlant l'expertise de la coiffure parisienne aux technologies de pointe pour le soin des ongles, nous vous offrons un espace d'élégance absolue pour sublimer votre allure.",
        cta: "Prendre Rendez-vous",
        menuTitle: "Notre Carte des Soins",
        bookingSub: "Prestations disponibles en salon ou à votre domicile (villas et hôtels à Marrakech) sur simple demande.",
        items: [
          { name: "Balayage Signature Antoine", desc: "Technique de décoloration sur mesure peinte à la main, comprenant shampoing traitant à la kératine et brushing glamour", price: "650 DH" },
          { name: "Pose de Gel & Nail Art Deluxe", desc: "Rallongement d'ongles en gel, cuticules soignées, décors artistiques peints à la main et modelage relaxant à l'argan", price: "400 DH" },
          { name: "Soin Visage Hydrafacial Advanced", desc: "Nettoyage dermatologique en profondeur, peeling doux, extraction et infusion intense de sérums hydratants", price: "500 DH" }
        ]
      }
    }
  },

  "antoine-b": {
    id: "antoine-b",
    name: "Salon Antoine B",
    phone: "+212 698-164331",
    type: "salon",
    location: "Gueliz",
    theme: {
      primary: "hsl(0, 0%, 15%)", // Chic Black / Charcoal
      bg: "dark",
      font: "display",
      heroImage: "assets/salon_hero.png"
    },
    pitch: {
      currentStatus: "Premium hair studio with no web presence. Highly rated on social media but pricing must be requested via DM.",
      pitchAngle: "Pitch a sleek, luxury black-and-gold portfolio site displaying high-end hair transformations and a streamlined WhatsApp scheduler.",
      targetAudience: "Chic local women, expats, and high-fashion travelers wanting modern hair contouring, balayage, and smoothing."
    },
    languages: {
      en: {
        tagline: "Haute Coiffure & Advanced Hair Contouring in Gueliz",
        description: "Salon Antoine B is Marrakech's premier boutique hair studio. Adored by beauty insiders, we craft bespoke hair coloring, structural hair contouring, and luxurious smoothing treatments using the finest organic oils and luxury French products.",
        cta: "Reserve Styling Chair",
        menuTitle: "Artisanal Hair Services",
        bookingSub: "Private styling rooms available. Our master stylists allocate up to two hours per client to guarantee perfection.",
        items: [
          { name: "Bespoke Hair Contouring", desc: "Expert placement of hair highlights and lowlights to accentuate your natural facial features and bone structure", price: "750 DH" },
          { name: "Moroccan Tanin Smoothing Treatment", desc: "Premium organic tannic acid smoothing formula, deeply restructuring hair, eliminating frizz, and adding diamond shine", price: "1200 DH" },
          { name: "Precision Cut & Blow-Dry", desc: "Master cut customized to your hair texture, accompanied by our signature round-brush Parisian bouncy blow-dry", price: "350 DH" }
        ]
      },
      fr: {
        tagline: "Haute Coiffure & Contouring Capillaire d'Exception",
        description: "Le Salon Antoine B est le studio capillaire le plus confidentiel de Marrakech. Plébiscité par les initiés, notre salon conçoit des colorations sur mesure et des lissages organiques haut de gamme dans un cadre chic et minimaliste.",
        cta: "Réserver un Coiffeur",
        menuTitle: "Prestations Capillaires",
        bookingSub: "Cabines privées disponibles. Nos maîtres coiffeurs consacrent jusqu'à deux heures par cliente pour un résultat parfait.",
        items: [
          { name: "Contouring Capillaire sur Mesure", desc: "Placement stratégique de mèches et de nuances pour illuminer et structurer les reliefs naturels de votre visage", price: "750 DH" },
          { name: "Lissage Organique au Tanin", desc: "Soin lissant haut de gamme à base d'acide tannique végétal, éliminant totalement les frisottis pour une brillance miroir", price: "1200 DH" },
          { name: "Coupe Création & Brushing", desc: "Coupe de cheveux structurée selon votre implantation, suivie d'un brushing signature pour un volume naturel", price: "350 DH" }
        ]
      }
    }
  },

  "hammam-rose": {
    id: "hammam-rose",
    name: "Hammam de la Rose",
    phone: "+212 524-444740",
    type: "salon",
    location: "Medina",
    theme: {
      primary: "hsl(345, 45%, 45%)", // Luxurious Rose Red / Berry
      bg: "light",
      font: "serif",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "Iconic traditional hammam. No standalone site. Booking requires sending a manual email or calling on busy phonelines.",
      pitchAngle: "Pitch a beautiful, calming aromatherapy-focused reservation portal with package selections and instant credit-card-ready reservation requests.",
      targetAudience: "Tourists, couples, and luxury travelers looking for a high-end, clean, and authentic Moroccan bath experience."
    },
    languages: {
      en: {
        tagline: "The Ancient Art of the Moroccan Bath, Dressed in Roses",
        description: "Hammam de la Rose is an oasis of peace inside the old Medina. Inspired by the beauty of the Atlas rose, we invite you to experience the authentic Moroccan bath ritual: steaming black soap scrubs, purifying ghassoul clay, and nourishing rose oil massages.",
        cta: "Book Rose Ritual",
        menuTitle: "Signature Spa Rituals",
        bookingSub: "Individual treatment rooms and romantic couples' suites are available. Please select your ritual.",
        items: [
          { name: "The Royal Rose Hammam (75 min)", desc: "Steaming brick hammam, traditional black soap olive scrub, exfoliating kessa glove, rose-infused volcanic clay body wrap, and head massage", price: "350 DH" },
          { name: "Aromatherapy Rose Massage (60 min)", desc: "Full-body relaxation massage using heated organic argan oil blended with distilled Atlas rose essential oils", price: "400 DH" },
          { name: "The Oasis Beauty Pack (120 min)", desc: "A combined package including our Royal Rose Hammam, a 45-minute customized back massage, and a clarifying rosewater face care", price: "650 DH" }
        ]
      },
      fr: {
        tagline: "Le Rituel Ancestral du Bain Marocain aux Douces Notes de Rose",
        description: "Le Hammam de la Rose est un havre de sérénité au cœur de la Médina. Inspiré par les vertus cosmétiques de la rose de l'Atlas, redécouvrez le rituel authentique du hammam traditionnel dans une ambiance calme et vaporeuse.",
        cta: "Réserver un Soin",
        menuTitle: "Nos Rituels Signature",
        bookingSub: "Suites privatives pour couples et cabines individuelles de massage disponibles. Sélectionnez votre moment.",
        items: [
          { name: "Le Hammam Royal à la Rose (75 min)", desc: "Bain de vapeur, gommage traditionnel au savon noir d'olive au gant kessa, enveloppement corporel au ghassoul rose et massage crânien", price: "350 DH" },
          { name: "Massage Relaxant à la Rose (60 min)", desc: "Modelage relaxant du corps entier aux huiles chaudes d'argan bio parfumées à l'essence de rose distillée de l'Atlas", price: "400 DH" },
          { name: "Formule Évasion de l'Oasis (120 min)", desc: "Rituel combiné associant le Hammam Royal, un modelage dorsal relaxant de 45 min et un soin éclat du visage à l'eau de rose", price: "650 DH" }
        ]
      }
    }
  },

  "nectarome-spa": {
    id: "nectarome-spa",
    name: "Nectarome Organic Spa",
    phone: "+212 524-438382",
    type: "salon",
    location: "Ourika Road",
    theme: {
      primary: "hsl(100, 35%, 35%)", // Botanical Sage Green
      bg: "light",
      font: "sans",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "Beautiful organic cosmetic brand with gardens and spa. Spa has no modern reservation-dedicated landing page. Difficult for tourists to book.",
      pitchAngle: "Pitch a botanical wellness landing page featuring their physical organic aromatherapy range and calendar booking system.",
      targetAudience: "Eco-wellness travelers, lovers of clean beauty, organic cosmetics fans, and premium spa guests."
    },
    languages: {
      en: {
        tagline: "Aromatherapy & Organic Wellness Crafted by Nature",
        description: "Nectarome is Morocco's pioneer in organic aromatherapy. Located in our organic garden at the foot of the Atlas mountains, our spa treatments use cold-pressed argan oil, therapeutic clays, and pure essential oils produced in our research laboratory.",
        cta: "Book Organic Treatment",
        menuTitle: "Organic Body & Face Care",
        bookingSub: "Includes a free cup of mountain verbena tea and a walk through our organic botanical garden.",
        items: [
          { name: "Therapeutic Argan Massage", desc: "Intense deep-tissue massage using custom blends of cold-pressed organic argan oil and wild lavender essential oil", price: "450 DH" },
          { name: "Atlas Herb Facial Spa", desc: "Organic face treatment using ground walnut shells for peeling, fresh mint water, honey-argan mask, and wild chamomile serum", price: "350 DH" },
          { name: "Herbal Eucalyptus Hammam", desc: "Traditional steam bath scrub using black soap infused with fresh mountain eucalyptus leaves, followed by clarifying cold water rinse", price: "290 DH" }
        ]
      },
      fr: {
        tagline: "L'Aromathérapie & le Bien-être Bio Issus du Jardin Botanique",
        description: "Nectarome est le pionnier de l'aromathérapie biologique au Maroc. Au pied de l'Atlas, notre spa utilise notre huile d'argan pressée à froid, nos argiles pures et nos huiles essentielles distillées au cœur de nos laboratoires.",
        cta: "Réserver un Soin Bio",
        menuTitle: "Soins Bio Visage & Corps",
        bookingSub: "Chaque prestation comprend une dégustation d'infusion de verveine sauvage et la visite libre de notre potager bio.",
        items: [
          { name: "Massage Thérapeutique à l'Argan", desc: "Modelage musculaire intense aux huiles d'argan bio enrichies d'huile essentielle de lavande sauvage apaisante", price: "450 DH" },
          { name: "Soin Visage Éclat de l'Atlas", desc: "Gommage doux aux coques de noix moulues, masque clarifiant au miel et à l'argan, et sérum frais de camomille", price: "350 DH" },
          { name: "Hammam Purifiant à l'Eucalyptus", desc: "Bain de vapeur, gommage corporel traditionnel au savon noir bio à l'eucalyptus frais et friction tonifiante à l'eau florale", price: "290 DH" }
        ]
      }
    }
  },

  "isis-coiffure": {
    id: "isis-coiffure",
    name: "Isis Coiffure & Esthétique",
    phone: "+212 524-431520",
    type: "salon",
    location: "Gueliz",
    theme: {
      primary: "hsl(280, 30%, 40%)", // Elegant Violet / Lavender Accent
      bg: "light",
      font: "sans",
      heroImage: "assets/salon_hero.png"
    },
    pitch: {
      currentStatus: "Traditional high-volume Gueliz beauty salon. No website. Relies on physical business cards. Hard to find contact and services online.",
      pitchAngle: "Pitch a modern beauty hub website showing full services lists (waxing, styling, nails) and integrated map navigation.",
      targetAudience: "Middle-class local women, Gueliz residents, and tourists seeking affordable, professional salon maintenance."
    },
    languages: {
      en: {
        tagline: "Your Daily Sanctuary for Hair, Body & Nail Wellness",
        description: "Isis Coiffure offers professional, accessible beauty services in a warm and friendly Gueliz boutique. We specialize in precision hair cutting, color transformations, expert waxing, and durable gel manicures under the care of certified Moroccan beauticians.",
        cta: "Book Beauty Slot",
        menuTitle: "Our Essential Services",
        bookingSub: "Affordable premium care for everyday beauty maintenance. Direct bookings via phone or WhatsApp.",
        items: [
          { name: "Cut, Treatment & Brushing", desc: "Nourishing avocado-oil hair mask, precision haircut, and stylish daily flat-iron or bouncy blow-dry blow-out", price: "200 DH" },
          { name: "Express Mani-Pedi Duo", desc: "Complete shaping, cuticle cleaning, hydrating lemon hand massage, and long-lasting professional nail polish application", price: "180 DH" },
          { name: "Organic Honey Body Waxing", desc: "Traditional full-body hair removal using melted organic sugar and lemon honey paste, leaving skin exceptionally smooth", price: "220 DH" }
        ]
      },
      fr: {
        tagline: "Votre Institut de Beauté du Quotidien à Guéliz",
        description: "Isis Coiffure vous accueille dans une ambiance chaleureuse et conviviale. Notre équipe d'esthéticiennes diplômées propose des coupes soignées, colorations éclatantes, épilations douces au miel et manucures durables.",
        cta: "Réserver une Prestation",
        menuTitle: "Nos Prestations Essentielles",
        bookingSub: "Des tarifs doux et des produits de qualité pour votre soin quotidien. Réservation rapide par WhatsApp.",
        items: [
          { name: "Coupe, Soin & Brushing Pro", desc: "Masque capillaire nourrissant à l'huile d'avocat, coupe de cheveux personnalisée et brushing lisse ou bouclé au choix", price: "200 DH" },
          { name: "Formule Express Mani-Pédi", desc: "Mise en forme des ongles des mains et pieds, retrait des cuticules, gommage doux au citron et pose de vernis classique", price: "180 DH" },
          { name: "Épilation Traditionnelle au Miel", desc: "Épilation complète du corps à la cire tiède traditionnelle de sucre caramélisé au miel de citronnier, idéale pour peaux sensibles", price: "220 DH" }
        ]
      }
    }
  },

  "bains-marrakech": {
    id: "bains-marrakech",
    name: "Les Bains de Marrakech",
    phone: "+212 524-381428",
    type: "salon",
    location: "Mellah",
    theme: {
      primary: "hsl(20, 45%, 25%)", // Elegant Dark Clay
      bg: "dark",
      font: "serif",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "World-famous spa that receives thousands of travelers but suffers from slow manual email bookings. Needs an elegant standalone microsite.",
      pitchAngle: "Pitch an ultra-premium booking microsite that displays their luxury tile architecture and offers a streamlined digital calendar for reservation slots.",
      targetAudience: "Luxury travelers, couples, VIP guests, and spa connoisseurs wanting high-end historical wellness."
    },
    languages: {
      en: {
        tagline: "An Exceptional Sanctuary of Water & Light",
        description: "Les Bains de Marrakech is a legendary wellness sanctuary. Set in an opulent clay riad, our couples' private double baths, vaulted brick steam hammams, and orange blossom sensory rooms redefine tranquility and luxury in the historic city.",
        cta: "Request Luxury Reservation",
        menuTitle: "Exquisite Baths & Massages",
        bookingSub: "We recommend booking at least two weeks in advance. Subject to strict reservation slots to maintain privacy.",
        items: [
          { name: "Duo Private Bath & Hammam (90 min)", desc: "Private brick hammam steam bath scrub, followed by a warm candlelit copper bath infused with milk and fresh mint petals for two", price: "900 DH" },
          { name: "Les Bains Signature Massage (60 min)", desc: "An exclusive deep aromatherapy massage using our house-distilled cold-pressed argan oil blended with verbena and orange blossom", price: "550 DH" },
          { name: "Total Sensory Rejuvenation (180 min)", desc: "The ultimate journey: Hammam scrub, dynamic volcanic clay wrap, 60-minute signature massage, and a luxury organic facial glow session", price: "1400 DH" }
        ]
      },
      fr: {
        tagline: "Un Sanctuaire d'Exception d'Eau et de Lumière",
        description: "Les Bains de Marrakech est une référence absolue du bien-être. Au cœur d'un riad à l'architecture majestueuse, nos bains en duo, nos hammams en briques voûtées et nos fragrances de fleur d'oranger vous convient à un voyage sensoriel inoubliable.",
        cta: "Demander une Réservation",
        menuTitle: "Bains & Massages d'Exception",
        bookingSub: "Réservation fortement recommandée deux semaines à l'avance pour garantir l'intimité de nos suites privatives.",
        items: [
          { name: "Bain Duo Privatif & Hammam (90 min)", desc: "Session privée de hammam vapeur avec gommage, suivie d'un bain de cuivre bouillonnant au lait d'amande douce et feuilles de menthe", price: "900 DH" },
          { name: "Massage Signature Les Bains (60 min)", desc: "Modelage aromatique exclusif du corps aux huiles précieuses d'argan et de verveine sauvage, créé par nos maîtres praticiens", price: "550 DH" },
          { name: "Évasion Sensorielle Absolue (180 min)", desc: "Le parcours ultime : Gommage au savon noir, enveloppement d'argile, massage signature de 60 min et soin suprême du visage bio", price: "1400 DH" }
        ]
      }
    }
  },

  "franck-provost": {
    id: "franck-provost",
    name: "Franck Provost Marrakech",
    phone: "+212 524-420202",
    type: "salon",
    location: "Hivernage",
    theme: {
      primary: "hsl(0, 0%, 20%)", // Pure Dark Gray / Charcoal
      bg: "light",
      font: "sans",
      heroImage: "assets/salon_hero.png"
    },
    pitch: {
      currentStatus: "Franchise branch with no localized Marrakech website. Relies on corporate general social links which don't highlight localized Marrakech packages.",
      pitchAngle: "Pitch a localized, premium Gueliz-Hivernage branch micro-site highlighting custom local wedding/bridal packages and VIP home styling.",
      targetAudience: "Wealthy Moroccan families, elite residents, bridal parties, and luxury hotel guests in Hivernage."
    },
    languages: {
      en: {
        tagline: "Parisian Fashion Hair & Couture Bridal Styling in Hivernage",
        description: "Experience the ultimate standard of international hair styling at Franck Provost Marrakech. Located in the luxurious Hivernage district, we bring Paris runway trends, signature custom coloring, and elite bridal hair packages to Marrakech's high society.",
        cta: "Book Style Consultation",
        menuTitle: "Couture Styling & Bridal",
        bookingSub: "In-salon VIP private cabins or on-location elite hotel styling available on demand. Schedule your consult.",
        items: [
          { name: "Balayage 2 Ors Signature", desc: "Franck Provost's famous customized blonde balayage, blending gold and platinum highlights for maximum organic shine", price: "800 DH" },
          { name: "Couture Bridal Hair & Crown styling", desc: "Bespoke bridal styling consultation, trial session, and wedding-day hair design with flower/jewel integration", price: "1500 DH" },
          { name: "Luxury Caviar Hair Restructuring", desc: "Advanced intense reconstruction therapy using natural black caviar extracts to deeply hydrate and restore damaged hair fibers", price: "600 DH" }
        ]
      },
      fr: {
        tagline: "Coiffure de Défilé Parisienne & Mises en Beauté de Mariage",
        description: "Retrouvez l'excellence de la haute coiffure internationale chez Franck Provost Marrakech. Dans le quartier chic de l'Hivernage, nous sublimons votre chevelure avec nos colorations exclusives, soins d'exception et forfaits mariage d'apparat.",
        cta: "Prendre Rendez-vous",
        menuTitle: "Haute Coiffure & Mariage",
        bookingSub: "Salons VIP fermés ou prestations directes dans votre suite d'hôtel de luxe sur réservation privée.",
        items: [
          { name: "Balayage 2 Ors Signature", desc: "La technique de balayage exclusive Franck Provost, mariant reflets d'or et de platine pour une lumière incomparable", price: "800 DH" },
          { name: "Coiffure de Mariée Couture", desc: "Accompagnement complet : Étude morphologique, essai en salon et coiffure de cérémonie le jour J avec pose de voile ou bijoux", price: "1500 DH" },
          { name: "Soin Sublime au Caviar Cheveux", desc: "Thérapie intense de régénération capillaire aux extraits de caviar noir pour restructurer et redensifier la fibre en profondeur", price: "600 DH" }
        ]
      }
    }
  },

  "hammam-mouassine": {
    id: "hammam-mouassine",
    name: "Hammam Mouassine (Est. 1562)",
    phone: "+212 524-442449",
    type: "salon",
    location: "Medina",
    theme: {
      primary: "hsl(35, 60%, 25%)", // Antique Ochre / Gold
      bg: "dark",
      font: "serif",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "Marrakech's oldest historical public/private hammam. No official modern website. Relies on paper maps and word of mouth.",
      pitchAngle: "Pitch an elegant heritage preservation landing page that showcases their historic 16th-century architecture and lists practical tourist tips.",
      targetAudience: "History lovers, authentic travelers, and backpackers looking for a historically true, deeply authentic Moroccan experience."
    },
    languages: {
      en: {
        tagline: "Bathe in the Living History of Marrakech's Oldest Hammam",
        description: "Built in 1562 during the Saadian dynasty, Hammam Mouassine is Marrakech's oldest and most prestigious historical bathhouse. Experience the authentic, multi-generational ritual of community bathing under towering domed stone ceilings and historic brickwork.",
        cta: "Reserve Historical Bath",
        menuTitle: "Authentic Bath Rituals",
        bookingSub: "Experience a pristine and deeply authentic bath exactly as locals have for over 450 years. Booking covers kessa scrubs and massage oil.",
        items: [
          { name: "Heritage Beldi Scrub (45 min)", desc: "Access to the warm pools, classic black olive soap application, and rigorous hand-scrub by a master kessal using a kessa glove", price: "150 DH" },
          { name: "The Saadian Clay Wrap (75 min)", desc: "Heritage Beldi scrub followed by a purifying full-body organic ghassoul clay paste wrap infused with Atlas eucalyptus and lavender", price: "250 DH" },
          { name: "Ancient Royal Scrub & Massage (105 min)", desc: "The full historical experience: Steam scrub, volcanic clay pack, and a 45-minute therapeutic back and leg oil massage", price: "390 DH" }
        ]
      },
      fr: {
        tagline: "Baignez dans l'Histoire Vivante du Plus Vieux Hammam de la Ville",
        description: "Construit en 1562 sous la dynastie Saadiene, le Hammam Mouassine est le plus ancien bain historique en activité à Marrakech. Découvrez le rituel du gommage beldi sous de magnifiques coupoles de pierre vieilles de plus de 450 ans.",
        cta: "Réserver un Bain Historique",
        menuTitle: "Nos Formules Beldi",
        bookingSub: "Découvrez le gommage traditionnel authentique sous l'accompagnement attentif de nos kessals et masseurs professionnels.",
        items: [
          { name: "Gommage Beldi Héritage (45 min)", desc: "Entrée au hammam chaud, application de savon noir à base d'olives noires et gommage rigoureux au gant de kessa traditionnel", price: "150 DH" },
          { name: "Enveloppement Saadien à l'Argile (75 min)", desc: "Gommage Beldi suivi d'un enveloppement corporel complet au ghassoul naturel purifiant infusé de lavande sauvage et eucalyptus", price: "250 DH" },
          { name: "Rituel Royal Ancestral (105 min)", desc: "L'expérience historique intégrale : Gommage vapeur, enveloppement au ghassoul et massage de 45 min à l'huile de sésame chaude", price: "150 DH" }
        ]
      }
    }
  },

  "marajah-spa": {
    id: "marajah-spa",
    name: "Marajah Wellness Spa",
    phone: "+212 524-438901",
    type: "salon",
    location: "Gueliz",
    theme: {
      primary: "hsl(22, 60%, 42%)", // Warm Cinnamon Gold
      bg: "light",
      font: "sans",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "Beautiful local spa in Gueliz with no website. Heavy competition nearby, needs a stylish search-optimized landing page.",
      pitchAngle: "Pitch a high-conversion local-SEO optimized spa landing page with dynamic Google Maps integration and direct WhatsApp scheduling.",
      targetAudience: "Tourists looking for professional, mid-range massages and beauty treatments near their Gueliz hotels."
    },
    languages: {
      en: {
        tagline: "A Serene Sanctuary of Cinnamon & Soft Oils in Gueliz",
        description: "Marajah Spa offers a peaceful oasis of pure wellness in the modern heart of Marrakech. Adorned with natural clay brickwork, soft carpets, and warm candles, we specialize in high-end aromatherapy massages, cosmetic facials, and soothing organic foot reflexology.",
        cta: "Reserve Spa Massage",
        menuTitle: "Wellness Packages",
        bookingSub: "We use only premium cold-pressed Moroccan argan oil. Couples' suites and green tea relaxation lounge included.",
        items: [
          { name: "Atlas Herb Massage (60 min)", desc: "Deep relaxation massage using organic argan oil blended with sweet cinnamon bark and warm Atlas cedar wood essential oils", price: "350 DH" },
          { name: "Therapeutic Foot Reflexology (45 min)", desc: "Traditional foot massage targeting energy points, using warm eucalyptus oil compresses and mint scrub", price: "250 DH" },
          { name: "Marajah Radiance Facial (60 min)", desc: "Rejuvenating face care with organic honey scrubs, rosewater toning, and an avocado-oil massage to restore skin glow", price: "300 DH" }
        ]
      },
      fr: {
        tagline: "Votre Parenthèse de Sérénité aux Épices et Huiles Douces",
        description: "Le Marajah Spa vous convie à un instant de pure relaxation au centre de Guéliz. Dans un cadre de briques chaudes et de bougies parfumées, découvrez nos massages aromatiques d'exception, soins du visage et réflexologie plantaire.",
        cta: "Réserver un Massage",
        menuTitle: "Nos Formules Bien-être",
        bookingSub: "Nous utilisons exclusivement de l'huile d'argan bio pressée à froid. Thé de verveine offert dans notre salon de repos.",
        items: [
          { name: "Massage Aromatique de l'Atlas (60 min)", desc: "Modelage relaxant du corps à l'huile d'argan tiède enrichie de cannelle sauvage et d'huile essentielle de cèdre de l'Atlas", price: "350 DH" },
          { name: "Réflexologie Plantaire Relaxante (45 min)", desc: "Massage des zones réflexes plantaires à l'huile chaude d'eucalyptus, avec compresses chaudes et gommage à la menthe", price: "250 DH" },
          { name: "Soin Visage Éclat Marajah (60 min)", desc: "Soin coup d'éclat au miel d'Atlas pur, pulvérisation d'eau florale de rose et massage facial nourrissant à l'huile d'argan", price: "300 DH" }
        ]
      }
    }
  },

  "salon-redouane": {
    id: "salon-redouane",
    name: "Salon Redouane Barbiers",
    phone: "+212 661-229988",
    type: "salon",
    location: "Gueliz",
    theme: {
      primary: "hsl(200, 30%, 20%)", // Masculine Slate Blue
      bg: "dark",
      font: "sans",
      heroImage: "assets/salon_hero.png"
    },
    pitch: {
      currentStatus: "The most famous premium barbershop in Marrakech. No website. Busy walk-in queue. Men wait up to an hour.",
      pitchAngle: "Pitch a fast, sleek 'Check-In Online' and queue booking landing page that allows men to book appointments and choose their barber.",
      targetAudience: "Stylish men, groom's parties, residents, and male tourists wanting professional beard grooming and modern haircuts."
    },
    languages: {
      en: {
        tagline: "The Premier Grooming & Master Barbershop of Marrakech",
        description: "Salon Redouane is Marrakech's ultimate masculine sanctuary. From classic straight-razor hot-towel shaves to advanced hair texturing and beard grooming, our master barbers blend Italian styling expertise with high-end Moroccan hospitality.",
        cta: "Book Barber Chair",
        menuTitle: "Master Grooming Services",
        bookingSub: "Skip the wait! Select your master barber and book your grooming slot in advance.",
        items: [
          { name: "The Gentleman Cut & Style", desc: "Comprehensive consultation, premium herbal shampoo, precision scissors cut, hair texturing, and style finish with organic pomade", price: "180 DH" },
          { name: "Classic Straight-Razor Beard Groom", desc: "Pre-shave oil massage, hot steamed towel wrap, meticulous straight-razor shave, cooling skin lotion, and sandalwood beard oil", price: "120 DH" },
          { name: "The King's Grooming Pack", desc: "A combined luxury pack including our Gentleman Cut, Straight-Razor beard groom, and a clarifying volcanic black-head charcoal peel face mask", price: "280 DH" }
        ]
      },
      fr: {
        tagline: "L'Art du Rasage & de la Coiffure Homme à Marrakech",
        description: "Le Salon Redouane est l'espace barbier de référence de la ville. Du rasage traditionnel à l'ancienne avec serviettes chaudes aux coupes tendances structurées, nos barbiers allient rigueur professionnelle et sens du détail.",
        cta: "Prendre Rendez-vous",
        menuTitle: "Prestations Barbier",
        bookingSub: "Évitez la file d'attente ! Réservez votre fauteuil et sélectionnez votre barbier préféré.",
        items: [
          { name: "Coupe & Coiffage Gentleman", desc: "Shampoing traitant à la menthe poivrée, coupe de cheveux aux ciseaux, texturation et coiffage avec notre cire modelante bio", price: "180 DH" },
          { name: "Rasage Traditionnel à l'Ancienne", desc: "Soin de rasage complet : Huile de rasage, serviette chaude vapeur, rasage au coupe-chou, lotion apaisante et huile de santal", price: "120 DH" },
          { name: "Formule Grooming Royale", desc: "Le soin masculin suprême associant la Coupe de cheveux, le Rasage traditionnel de la barbe et un masque détox au charbon végétal", price: "280 DH" }
        ]
      }
    }
  },

  "kenz-beauty": {
    id: "kenz-beauty",
    name: "Kenz Bridal & Beauty",
    phone: "+212 662-458902",
    type: "salon",
    location: "Medina",
    theme: {
      primary: "hsl(35, 60%, 45%)", // Glittering Gold / Sand
      bg: "light",
      font: "serif",
      heroImage: "assets/salon_hero.png"
    },
    pitch: {
      currentStatus: "Traditional Medina bridal salon and henna studio. No website. Relies on local hotel concierges.",
      pitchAngle: "Pitch a beautifully illustrated bridal and traditional henna landing page with photo portfolios of henna designs.",
      targetAudience: "Brides-to-be, female travel groups, and tourists looking for certified, safe organic henna body painting."
    },
    languages: {
      en: {
        tagline: "Bespoke Bridal Beauty & Safe Organic Moroccan Henna Art",
        description: "Welcome to Kenz Beauty, Marrakech's premier studio for traditional Moroccan bridal prep and certified organic henna art. We use exclusively chemical-free, natural brown henna leaves freshly ground to ensure beautiful, safe skin-art designs.",
        cta: "Book Henna Session",
        menuTitle: "Henna & Bridal Rituals",
        bookingSub: "We guarantee 100% organic, safe henna. Private rooms available for female groups.",
        items: [
          { name: "Traditional Hands Henna Art", desc: "Beautiful custom-drawn traditional Moroccan geometric or floral henna designs on both hands by our master henna artist", price: "150 DH" },
          { name: "Bridal Moroccan Henna Package", desc: "Intricate, fine lace-style traditional bridal henna for hands and feet, including sugar-lime sealant and skin hydration", price: "600 DH" },
          { name: "Traditional Negafa Makeup & Hair", desc: "Complete luxury bridal makeover including traditional hairstyles, elegant makeup, and assistance with heavy kaftans", price: "1200 DH" }
        ]
      },
      fr: {
        tagline: "Institut de Beauté Traditionnelle & Art du Henné Bio",
        description: "Bienvenue chez Kenz Beauty, l'institut spécialiste du henné traditionnel et de la mise en beauté de la mariée dans la Médina. Nous utilisons exclusivement du henné brun naturel et certifié sans produits chimiques.",
        cta: "Réserver un Tatouage",
        menuTitle: "Nos Tarifs Beauté & Henné",
        bookingSub: "Henné 100% biologique et sans aucun danger pour la peau. Cabine privée pour les groupes de femmes.",
        items: [
          { name: "Tatouage Henné Deux Mains", desc: "Motifs géométriques berbères ou décors floraux raffinés dessinés à main levée sur vos deux mains par notre maîtresse hanaya", price: "150 DH" },
          { name: "Forfait Henné de la Mariée", desc: "Dessins complexes style dentelle traditionnelle sur les mains, bras et pieds, avec fixation au sucre-citron", price: "600 DH" },
          { name: "Mise en Beauté Mariée Negafa", desc: "Maquillage de fête longue tenue, chignon traditionnel de mariée marocaine et ajustement de vos caftans de cérémonie", price: "1200 DH" }
        ]
      }
    }
  },

  "spa-royal-mansour": {
    id: "spa-royal-mansour",
    name: "The Spa at Royal Mansour",
    phone: "+212 529-808200",
    type: "salon",
    location: "Medina",
    theme: {
      primary: "hsl(0, 0%, 10%)", // Luxury Pure Black
      bg: "dark",
      font: "display",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "Part of the ultra-luxury hotel. SPA lacks a dedicated modern standalone landing page to capture high-net-worth direct bookings bypass general hotel menus.",
      pitchAngle: "Pitch a spectacular, ultra-luxurious white-glove landing page representing their world-class three-story lace-wood spa.",
      targetAudience: "VIP travelers, high-net-worth individuals, royal dignitaries, and lovers of ultimate high-end white-glove wellness."
    },
    languages: {
      en: {
        tagline: "The World's Ultimate Temple of Luxury Wellness & White Hammams",
        description: "Enter a pristine white sanctuary made of intricate hand-carved lace-wood. The Spa at Royal Mansour is globally celebrated as the pinnacle of luxury wellness. Rediscover purity inside our private hammams, heated indoor pool, and premium beauty suites.",
        cta: "Request VIP Invitation",
        menuTitle: "Prestige Spa Experiences",
        bookingSub: "Strictly subject to invitation request. Our butler service will coordinate your custom arrival and preferences.",
        items: [
          { name: "The Royal Mansour Hammam (120 min)", desc: "Exclusive private marble hammam, black soap infused with rare herbs, kessa scrub, wrap with saffron ghassoul clay, and organic hair treatment", price: "1200 DH" },
          { name: "Luxury Diamond Facial Lift (90 min)", desc: "Advanced French-standard anti-aging face lift treatment using microscopic diamond powders and pure collagen serums", price: "1500 DH" },
          { name: "Symphony Custom Massage (90 min)", desc: "Four-hand synchronize aromatherapy massage performed by two master therapists using warm organic orange blossom oils", price: "1800 DH" }
        ]
      },
      fr: {
        tagline: "Le Temple Suprême de l'Élégance & de la Haute Beauté",
        description: "Pénétrez dans un palais de dentelle blanche sculptée à la main. Le Spa du Royal Mansour est célébré dans le monde entier comme le sommet du bien-être. Ressourcez-vous dans nos hammams privés de marbre blanc et nos suites de beauté.",
        cta: "Solliciter un Rendez-vous VIP",
        menuTitle: "Expériences de Prestige",
        bookingSub: "Prestations d'exception sur demande uniquement. Notre majordome organisera votre parcours sur mesure.",
        items: [
          { name: "Le Hammam Signature Royal (120 min)", desc: "Hammam privé en marbre, savon noir aux herbes rares, gommage intense, enveloppement au ghassoul safrané et soin du cheveu", price: "1200 DH" },
          { name: "Soin Visage Lift Éclat Diamant (90 min)", desc: "Traitement anti-âge d'exception aux micro-particules de diamant rose et sérums d'acide hyaluronique pur", price: "1500 DH" },
          { name: "Modelage Impérial à Quatre Mains (90 min)", desc: "Massage synchronisé à quatre mains exécuté par deux thérapeutes de prestige aux huiles de fleur d'oranger chaudes", price: "1800 DH" }
        ]
      }
    }
  },

  "hammam-essalama": {
    id: "hammam-essalama",
    name: "Hammam Essalama",
    phone: "+212 663-718293",
    type: "salon",
    location: "Medina",
    theme: {
      primary: "hsl(140, 30%, 30%)", // Pure Sage Green
      bg: "light",
      font: "sans",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "Very popular local neighborhood bath. No website, no digital information. Tourists want an authentic but clean local experience.",
      pitchAngle: "Pitch a simple, clean, and warm landing page explaining their location, opening hours, local customs, and hygiene certificates.",
      targetAudience: "Backpackers, slow-travel tourists, and residents seeking a budget-friendly but extremely clean neighborhood hammam."
    },
    languages: {
      en: {
        tagline: "The Cleanest Traditional Neighborhood Hammam in the Medina",
        description: "Hammam Essalama is a cherished neighborhood bathhouse in Bab Doukkala. Recently renovated with high hygiene standards, we invite travelers to experience a true, down-to-earth Moroccan scrub using local black soap and eucalyptus clays.",
        cta: "Find Our Bathhouse",
        menuTitle: "Neighborhood Bath Prices",
        bookingSub: "No booking required for standard entries, but reserve a private kessal (scrub master) via WhatsApp to ensure availability.",
        items: [
          { name: "Standard Public Bath Entry", desc: "Access to the warm, hot, and cold traditional brick steam rooms (bring your own bucket, soap, and glove)", price: "20 DH" },
          { name: "Complete Scrub Package", desc: "Bath entry, local black soap, clean kessa exfoliating glove, and a 20-minute scrub by an experienced neighborhood kessal", price: "90 DH" },
          { name: "Beldi Eucalyptus Hammam & Massage", desc: "Bath entry, black soap scrub, eucalyptus clay body wrap, and a relaxing 30-minute olive oil body massage", price: "190 DH" }
        ]
      },
      fr: {
        tagline: "Le Hammam de Quartier le Plus Propre de la Médina",
        description: "Le Hammam Essalama est un établissement familial chaleureux situé à Bab Doukkala. Récemment rénové selon des normes d'hygiène strictes, découvrez le gommage de quartier authentique au savon noir et à l'argile d'eucalyptus.",
        cta: "Trouver Notre Hammam",
        menuTitle: "Tarifs de Notre Bain de Quartier",
        bookingSub: "Sans rendez-vous pour l'entrée simple. Réservez un kessal (gommeur) par WhatsApp pour éviter d'attendre.",
        items: [
          { name: "Entrée Simple au Bain Public", desc: "Accès libre aux trois salles de vapeur chaudes et tièdes traditionnelles (seau, savon et gant non fournis)", price: "20 DH" },
          { name: "Formule Gommage Complète", desc: "Entrée au bain, savon noir local, gant de gommage kessa neuf fourni et gommage complet de 20 min par un gommeur du quartier", price: "90 DH" },
          { name: "Hammam Eucalyptus & Massage Beldi", desc: "Entrée au bain, gommage complet, enveloppement au ghassoul et massage relaxant de 30 min à l'huile d'olive pure", price: "190 DH" }
        ]
      }
    }
  },

  "jean-louis-david": {
    id: "jean-louis-david",
    name: "Salon Jean Louis David",
    phone: "+212 524-449090",
    type: "salon",
    location: "Gueliz",
    theme: {
      primary: "hsl(0, 0%, 25%)", // Slate Gray
      bg: "light",
      font: "sans",
      heroImage: "assets/salon_hero.png"
    },
    pitch: {
      currentStatus: "International hair salon branch in Gueliz with no localized website or direct booking tool.",
      pitchAngle: "Pitch a trendy urban hair landing page displaying localized pricing lists, seasonal hair campaigns, and a fast WhatsApp booking calendar.",
      targetAudience: "Fashion-forward residents, young professionals, and visitors looking for modern hair cuts and high-speed services."
    },
    languages: {
      en: {
        tagline: "High-Speed urban Hair Styling & Modern Hair Cuts in Gueliz",
        description: "Salon Jean Louis David brings modern urban styling trends to Marrakech. We specialize in fast, high-quality, customized hair cuts, progressive highlighting techniques, and professional blow-dries for active, modern women.",
        cta: "Book Urban Styling",
        menuTitle: "Urban Hair Services",
        bookingSub: "No long waits! Walk-ins welcome for quick blow-dries, or book in advance for hair coloring.",
        items: [
          { name: "Contrast Signature Coloring", desc: "Jean Louis David's exclusive progressive lighting coloring technique, creating high-contrast natural sun-kissed hair locks", price: "600 DH" },
          { name: "The Urban Cut & Finish", desc: "Precision urban hair cutting technique, shampoo, structure analysis, and high-volume round-brush styling", price: "280 DH" },
          { name: "SteamPod Intense Smoothing", desc: "High-speed professional L'Oréal SteamPod flat-iron hair smoothing, protecting hair fibers and removing volume", price: "300 DH" }
        ]
      },
      fr: {
        tagline: "Mises en Beauté Capillaires Express & Coupes Urbaines",
        description: "Le Salon Jean Louis David apporte l'énergie urbaine et les tendances de pointe à Marrakech. Nous sommes spécialistes des coupes de cheveux ultra-précises, des contrastes de lumière et des brushings express.",
        cta: "Prendre Rendez-vous",
        menuTitle: "Tarifs Coiffure Urbaine",
        bookingSub: "Brushings express sans rendez-vous. Réservation recommandée pour les techniques de balayage.",
        items: [
          { name: "Contraste Signature David", desc: "Notre technique exclusive de mèches progressives, créant un relief naturel et un effet coup de soleil ultra-lumineux", price: "600 DH" },
          { name: "La Coupe Créative & Brushing", desc: "Shampoing, coupe de cheveux technique structurée et coiffage professionnel pour un mouvement parfait", price: "280 DH" },
          { name: "Lissage Intense SteamPod", desc: "Lissage professionnel au lisseur vapeur SteamPod de L'Oréal, scellant les écailles et éliminant le volume en douceur", price: "300 DH" }
        ]
      }
    }
  },

  "yasmine-wellness": {
    id: "yasmine-wellness",
    name: "Yasmine Wellness Center",
    phone: "+212 524-391212",
    type: "salon",
    location: "Medina",
    theme: {
      primary: "hsl(140, 25%, 40%)", // Pure Organic Green
      bg: "light",
      font: "serif",
      heroImage: "assets/spa_hero.png"
    },
    pitch: {
      currentStatus: "Quiet local organic spa with no website. Relies on physical flyer distribution in the Medina.",
      pitchAngle: "Pitch a tranquil wellness-escape landing page that focuses on their organic, sustainably sourced local ingredients and clay packs.",
      targetAudience: "Tourists needing a quiet, high-quality, and ethical spa break inside the medina."
    },
    languages: {
      en: {
        tagline: "Experience Organic Argan & Moroccan Clay Wellness in the Medina",
        description: "Welcome to Yasmine Wellness, a quiet sanctuary dedicated to ecological, organic Moroccan spa care. Our treatments are handcrafted using pure organic argan oil sourced from women's cooperatives, Atlas honey, and rich volcanic clay.",
        cta: "Book Organic Wellness",
        menuTitle: "Organic Wellness Services",
        bookingSub: "We support ethical trade. Every treatment helps fund our cooperative partners in the Atlas valley.",
        items: [
          { name: "The Bio Argan Facial (60 min)", desc: "Deep facial hydration using pure organic cold-pressed cosmetic argan oil, rosewater vapor, and a fresh honey oat mask", price: "280 DH" },
          { name: "Moroccan Volcanic Clay Wrap (45 min)", desc: "Exquisite body wrap using pure red ghassoul volcanic clay blended with Atlas orange blossom water to draw out skin impurities", price: "200 DH" },
          { name: "Soothed Feet Reflexology Pack (60 min)", desc: "Relaxing foot massage using warm almond oil and lavender essence, accompanied by an organic olive-kernel foot scrub", price: "240 DH" }
        ]
      },
      fr: {
        tagline: "Prenez Soin de Vous à l'Argan Bio et à l'Argile Volcanique",
        description: "Bienvenue chez Yasmine Wellness, un espace écologique et éthique dans la Médina. Nos soins sont fabriqués sur place avec des huiles d'argan bio issues de coopératives de femmes et des argiles volcaniques de l'Atlas.",
        cta: "Réserver un Soin Éco-Bio",
        menuTitle: "Prestations Éco-Responsables",
        bookingSub: "Soutenez le commerce équitable. Une partie du coût de votre soin est reversée aux coopératives de l'Atlas.",
        items: [
          { name: "Soin Visage Hydratant Argan (60 min)", desc: "Hydratation intense à l'huile d'argan cosmétique pure pressée à froid, vapeur d'eau de rose et masque miel-avoine", price: "280 DH" },
          { name: "Enveloppement d'Argile Rouge Volcanique", desc: "Soin du corps détoxifiant au ghassoul rouge de l'Atlas mélangé à de l'eau de fleur d'oranger fraîche purifiante", price: "200 DH" },
          { name: "Réflexologie Plantaire Relaxante (60 min)", desc: "Modelage décontractant des pieds à l'huile d'amande douce tiède et lavande sauvage, précédé d'un gommage aux noyaux d'olives", price: "240 DH" }
        ]
      }
    }
  }
};

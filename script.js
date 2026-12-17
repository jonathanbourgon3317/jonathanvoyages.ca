'use strict';

const translations = {
  fr: {
    nav_about: 'À propos',
    nav_destinations: 'Catégories',
    nav_why: 'Pourquoi moi',
    nav_contact: 'Contact',
    nav_home: 'Accueil',
    nav_overview: 'Aperçu',
    nav_included: 'Inclus',
    nav_bestfor: 'Idéal pour',
    lang_toggle: 'EN',

    hero_eyebrow: 'Conseiller voyages pour familles canadiennes',
    hero_title: 'Planifiez un voyage familial qui vous ressemble',
    hero_sub: 'Disney, Club Med, Sandals et séjours premium, pensés pour les familles canadiennes',
    hero_cta: 'Voir mes catégories de voyage',

    about_heading: 'À propos de Jonathan',
    about_badge: '2 ans expérience | Nexion Canada',
    about_p1: 'Je suis conseiller en voyages basé à L Orignal en Ontario. J accompagne les familles canadiennes pour des voyages sur mesure, des parcs Disney aux resorts tout inclus.',
    about_p2: 'Je vous guide dans la planification, le budget, les promotions et le choix du bon itinéraire, pour des vacances simples à réserver et agréables à vivre.',
    about_affil: 'Agent indépendant avec Nexion Canada, affilié au Travel Leaders Network.',

    dest_heading: 'Catégories de voyage',
    dest_disneyparks_title: 'Voyages Disney parcs pour Canadiens',
    dest_disneyparks_desc: 'Stratégie parcs, hôtels, restauration et conseils adaptés aux familles canadiennes.',
    dest_disneycruises_title: 'Croisières Disney pour Canadiens',
    dest_disneycruises_desc: 'Choix du navire, de la cabine et de l itinéraire, avec accompagnement avant départ.',
    dest_clubmed_title: 'Vacances Club Med pour Canadiens',
    dest_clubmed_desc: 'Resorts tout inclus, activités pour enfants et options adaptées à votre rythme.',
    dest_sandals_title: 'Vacances Sandals pour Canadiens',
    dest_sandals_desc: 'Séjours adultes en formule tout inclus, parfaits pour couples et lunes de miel.',
    dest_premium_title: 'Vacances familiales premium pour Canadiens',
    dest_premium_desc: 'Expériences familiales haut confort avec service attentionné et rythme détendu.',
    dest_card_cta: 'Ouvrir la page',

    why_heading: 'Pourquoi travailler avec moi',
    why_1_title: 'Accompagnement personnalisé',
    why_1_desc: 'Je prends le temps de comprendre vos priorités pour recommander des options réalistes et adaptées à votre famille.',
    why_2_title: 'Expertise orientée familles canadiennes',
    why_2_desc: 'Je tiens compte des promotions, des périodes de voyage et des besoins des voyageurs canadiens.',
    why_3_title: 'Planification claire',
    why_3_desc: 'Vous recevez un plan simple, étape par étape, pour réserver en confiance et partir l esprit tranquille.',
    why_4_title: 'Conseils basés sur l expérience',
    why_4_desc: 'Je recommande des expériences que je connais et des options qui apportent du confort aux familles.',

    contact_heading: 'Planifier votre voyage',
    contact_sub: 'Remplissez le formulaire ou écrivez moi directement, je vous réponds rapidement.',
    contact_direct_heading: 'Contact direct',
    contact_email_label: 'Écrivez moi par courriel',
    contact_note: 'Je réponds généralement dans les 24 heures. Il me fera plaisir de discuter de votre prochain voyage en famille.',
    form_placeholder_title: 'Formulaire Google à configurer',
    form_placeholder_text: 'Remplacez ce bloc par votre code intégration Google Forms avec iframe.',

    footer_indie: 'Agent indépendant avec Nexion Canada, affilié au Travel Leaders Network. Jonathan Voyages n est pas affilié à The Walt Disney Company ni à ses filiales.',
    footer_copy: '© 2026 Jonathan Bourgon | Jonathan Voyages | L Orignal, Ontario, Canada',

    lp_overview_heading: 'Aperçu',
    lp_included_heading: 'Ce que je planifie pour vous',
    lp_bestfor_heading: 'Idéal pour',
    lp_contact_heading: 'Parlons de votre projet',
    lp_contact_cta: 'Contacter Jonathan',
    lp_back_home: 'Retour vers la page principale',

    lp_dp_eyebrow: 'Destination famille',
    lp_dp_title: 'Voyages Disney parcs pour Canadiens',
    lp_dp_sub: 'Planification complète des parcs Disney pour des vacances fluides et bien organisées.',
    lp_dp_overview_text: 'Je vous accompagne pour choisir les bonnes dates, le bon hôtel et le bon rythme de journées dans les parcs. L objectif est simple, vivre la magie sans surcharge et sans stress.',
    lp_dp_inc1: 'Sélection hôtel Disney selon budget et style familial',
    lp_dp_inc2: 'Plan de journées parcs avec conseils Lightning Lane et repas',
    lp_dp_inc3: 'Optimisation des promotions accessibles aux Canadiens',
    lp_dp_best1: 'Familles qui veulent une première visite bien structurée',
    lp_dp_best2: 'Voyageurs qui veulent réduire les files et mieux gérer le temps',
    lp_dp_best3: 'Parents qui veulent profiter du voyage au lieu de tout gérer sur place',
    lp_dp_contact_text: 'Écrivez moi pour commencer votre plan de voyage Disney parcs pour le Canada.',

    lp_dc_eyebrow: 'Destination famille',
    lp_dc_title: 'Croisières Disney pour Canadiens',
    lp_dc_sub: 'Accompagnement de la réservation jusqu au jour embarquement, avec conseils concrets pour chaque étape.',
    lp_dc_overview_text: 'Je vous aide à choisir le navire, la cabine et l itinéraire qui conviennent à votre famille. Vous partez préparés, avec un plan clair pour profiter de la croisière dès le premier jour.',
    lp_dc_inc1: 'Comparaison des itinéraires selon vos priorités et votre budget',
    lp_dc_inc2: 'Conseils cabines, activités familles et escales',
    lp_dc_inc3: 'Préparation complète avant départ, documents, étapes et rappels',
    lp_dc_best1: 'Familles qui veulent découvrir Disney Cruise Line en confiance',
    lp_dc_best2: 'Voyageurs qui veulent éviter les oublis avant embarquement',
    lp_dc_best3: 'Parents qui veulent une organisation simple et rassurante',
    lp_dc_contact_text: 'Écrivez moi pour préparer votre prochaine croisière Disney au départ du Canada ou des États Unis.',

    lp_cm_eyebrow: 'Destination tout inclus',
    lp_cm_title: 'Vacances Club Med pour Canadiens',
    lp_cm_sub: 'Resorts Club Med pensés pour les familles qui veulent équilibre, activités et détente.',
    lp_cm_overview_text: 'Je vous aide à choisir le village Club Med qui correspond à vos attentes, que vous voyagiez avec jeunes enfants, ados ou en groupe multigénérationnel.',
    lp_cm_inc1: 'Comparatif des villages selon saison, ambiance et niveau confort',
    lp_cm_inc2: 'Conseils sur clubs enfants, activités sportives et restauration',
    lp_cm_inc3: 'Organisation transport et planification globale du séjour',
    lp_cm_best1: 'Familles qui veulent un séjour tout inclus simple à gérer',
    lp_cm_best2: 'Parents qui veulent activités pour enfants et temps repos pour adultes',
    lp_cm_best3: 'Groupes familiaux qui cherchent un cadre convivial et flexible',
    lp_cm_contact_text: 'Écrivez moi pour construire votre prochain séjour Club Med pour votre famille.',

    lp_sa_eyebrow: 'Destination tout inclus',
    lp_sa_title: 'Vacances Sandals pour Canadiens',
    lp_sa_sub: 'Séjours Sandals bien planifiés pour couples qui veulent détente, service et confort.',
    lp_sa_overview_text: 'Je vous guide dans le choix du resort Sandals selon vos préférences, plage, ambiance, restaurants et activités. Vous obtenez un séjour cohérent, sans décisions compliquées à la dernière minute.',
    lp_sa_inc1: 'Comparaison des resorts Sandals selon style et budget',
    lp_sa_inc2: 'Conseils chambres, expériences incluses et options romantiques',
    lp_sa_inc3: 'Planification complète avant départ et recommandations pratiques',
    lp_sa_best1: 'Couples qui veulent un séjour adulte tout inclus',
    lp_sa_best2: 'Voyageurs qui veulent une lune de miel organisée avec soin',
    lp_sa_best3: 'Clients qui veulent service constant et expérience confortable',
    lp_sa_contact_text: 'Écrivez moi pour préparer vos vacances Sandals avec un plan précis et adapté.',

    lp_pf_eyebrow: 'Destination premium',
    lp_pf_title: 'Vacances familiales premium pour Canadiens',
    lp_pf_sub: 'Expériences haut confort pour familles qui veulent un rythme serein et un service attentionné.',
    lp_pf_overview_text: 'Je conçois des séjours premium où chaque détail est aligné avec votre style de voyage. Le but est de profiter en famille avec plus de confort, moins de friction et plus de temps de qualité.',
    lp_pf_inc1: 'Sélection destinations, hôtels et suites avec standards premium',
    lp_pf_inc2: 'Itinéraire équilibré entre activités familles et périodes repos',
    lp_pf_inc3: 'Coordination complète pour une expérience fluide du départ au retour',
    lp_pf_best1: 'Familles qui veulent confort élevé et service constant',
    lp_pf_best2: 'Parents qui veulent du temps de qualité plutôt que gérer la logistique',
    lp_pf_best3: 'Voyageurs qui recherchent une expérience familiale plus raffinée',
    lp_pf_contact_text: 'Écrivez moi pour bâtir votre prochain séjour familial premium selon vos priorités.'
  },
  en: {
    nav_about: 'About',
    nav_destinations: 'Categories',
    nav_why: 'Why Me',
    nav_contact: 'Contact',
    nav_home: 'Home',
    nav_overview: 'Overview',
    nav_included: 'Included',
    nav_bestfor: 'Best for',
    lang_toggle: 'FR',

    hero_eyebrow: 'Travel advisor for Canadian families',
    hero_title: 'Plan a family trip that fits your style',
    hero_sub: 'Disney, Club Med, Sandals, and premium trips designed for Canadian families',
    hero_cta: 'See my travel categories',

    about_heading: 'About Jonathan',
    about_badge: '2 years experience | Nexion Canada',
    about_p1: 'I am a travel advisor based in L Orignal, Ontario. I support Canadian families with custom vacations, from Disney parks to all inclusive resorts.',
    about_p2: 'I guide you through planning, budget, promotions, and itinerary choices so your vacation is easy to book and enjoyable to live.',
    about_affil: 'Independent agent with Nexion Canada, a Travel Leaders Network affiliate.',

    dest_heading: 'Travel categories',
    dest_disneyparks_title: 'Disney park travel for Canadians',
    dest_disneyparks_desc: 'Park strategy, resorts, dining, and practical guidance for Canadian families.',
    dest_disneycruises_title: 'Disney cruises for Canadians',
    dest_disneycruises_desc: 'Support for ship, stateroom, and itinerary selection with pre departure guidance.',
    dest_clubmed_title: 'Club Med vacations for Canadians',
    dest_clubmed_desc: 'All inclusive resorts, kid friendly activities, and options matched to your pace.',
    dest_sandals_title: 'Sandals vacations for Canadians',
    dest_sandals_desc: 'Adult all inclusive stays that work well for couples and honeymoons.',
    dest_premium_title: 'Premium family vacations for Canadians',
    dest_premium_desc: 'High comfort family experiences with thoughtful service and relaxed pacing.',
    dest_card_cta: 'Open page',

    why_heading: 'Why work with me',
    why_1_title: 'Personal support',
    why_1_desc: 'I take time to understand your priorities and recommend practical options that match your family.',
    why_2_title: 'Canadian family focused expertise',
    why_2_desc: 'I account for promotions, travel timing, and priorities common to Canadian travelers.',
    why_3_title: 'Clear planning',
    why_3_desc: 'You get a simple step by step plan so you can book with confidence and travel with peace of mind.',
    why_4_title: 'Experience based advice',
    why_4_desc: 'I recommend experiences I know and options that bring comfort to families.',

    contact_heading: 'Plan your trip',
    contact_sub: 'Complete the form or email me directly, I respond quickly.',
    contact_direct_heading: 'Direct contact',
    contact_email_label: 'Email me',
    contact_note: 'I usually reply within 24 hours. I would be happy to discuss your next family trip.',
    form_placeholder_title: 'Google Form to configure',
    form_placeholder_text: 'Replace this block with your Google Forms iframe embed code.',

    footer_indie: 'Independent agent with Nexion Canada, a Travel Leaders Network affiliate. Jonathan Voyages is not affiliated with The Walt Disney Company or its subsidiaries.',
    footer_copy: '© 2026 Jonathan Bourgon | Jonathan Voyages | L Orignal, Ontario, Canada',

    lp_overview_heading: 'Overview',
    lp_included_heading: 'What I plan for you',
    lp_bestfor_heading: 'Best for',
    lp_contact_heading: 'Let us discuss your trip',
    lp_contact_cta: 'Contact Jonathan',
    lp_back_home: 'Back to main page',

    lp_dp_eyebrow: 'Family destination',
    lp_dp_title: 'Disney park travel for Canadians',
    lp_dp_sub: 'Complete Disney park planning for smooth and organized vacations.',
    lp_dp_overview_text: 'I help you choose the right dates, resort, and daily park rhythm. The goal is simple, enjoy the magic without overload and without stress.',
    lp_dp_inc1: 'Disney resort selection based on budget and family style',
    lp_dp_inc2: 'Daily park planning with Lightning Lane and dining guidance',
    lp_dp_inc3: 'Optimization of promotions available to Canadians',
    lp_dp_best1: 'Families who want a strong plan for a first visit',
    lp_dp_best2: 'Travelers who want to reduce lines and manage time better',
    lp_dp_best3: 'Parents who want to enjoy the trip instead of managing everything onsite',
    lp_dp_contact_text: 'Email me to start planning your Disney park trip for Canada.',

    lp_dc_eyebrow: 'Family destination',
    lp_dc_title: 'Disney cruises for Canadians',
    lp_dc_sub: 'Support from booking to embarkation day with practical guidance at every step.',
    lp_dc_overview_text: 'I help you choose the ship, stateroom, and itinerary that fit your family. You leave prepared with a clear plan so you can enjoy your cruise from day one.',
    lp_dc_inc1: 'Itinerary comparison based on priorities and budget',
    lp_dc_inc2: 'Advice on staterooms, family activities, and ports',
    lp_dc_inc3: 'Complete pre departure preparation, documents, steps, and reminders',
    lp_dc_best1: 'Families who want to discover Disney Cruise Line with confidence',
    lp_dc_best2: 'Travelers who want to avoid pre embarkation mistakes',
    lp_dc_best3: 'Parents who want simple and reassuring organization',
    lp_dc_contact_text: 'Email me to prepare your next Disney cruise from Canada or the United States.',

    lp_cm_eyebrow: 'All inclusive destination',
    lp_cm_title: 'Club Med vacations for Canadians',
    lp_cm_sub: 'Club Med resorts for families who want balance, activities, and rest.',
    lp_cm_overview_text: 'I help you select the Club Med village that fits your expectations whether you travel with young children, teens, or a multi generational group.',
    lp_cm_inc1: 'Village comparison by season, atmosphere, and comfort level',
    lp_cm_inc2: 'Guidance on kids clubs, sports activities, and dining',
    lp_cm_inc3: 'Transport organization and overall trip planning',
    lp_cm_best1: 'Families who want an easy to manage all inclusive vacation',
    lp_cm_best2: 'Parents who want kids activities and rest time for adults',
    lp_cm_best3: 'Family groups seeking a social and flexible setting',
    lp_cm_contact_text: 'Email me to build your next Club Med stay for your family.',

    lp_sa_eyebrow: 'All inclusive destination',
    lp_sa_title: 'Sandals vacations for Canadians',
    lp_sa_sub: 'Well planned Sandals stays for couples who want rest, service, and comfort.',
    lp_sa_overview_text: 'I guide you in choosing the Sandals resort that matches your preferences for beach, atmosphere, dining, and activities. You get a coherent stay with fewer last minute decisions.',
    lp_sa_inc1: 'Sandals resort comparison by style and budget',
    lp_sa_inc2: 'Guidance on room categories, included experiences, and romantic options',
    lp_sa_inc3: 'Complete pre departure planning and practical recommendations',
    lp_sa_best1: 'Couples who want an adults only all inclusive stay',
    lp_sa_best2: 'Travelers planning a honeymoon with strong organization',
    lp_sa_best3: 'Clients who want consistent service and comfort',
    lp_sa_contact_text: 'Email me to prepare your Sandals vacation with a precise and practical plan.',

    lp_pf_eyebrow: 'Premium destination',
    lp_pf_title: 'Premium family vacations for Canadians',
    lp_pf_sub: 'High comfort experiences for families who want calm pacing and thoughtful service.',
    lp_pf_overview_text: 'I design premium trips where every detail aligns with your travel style. The objective is family enjoyment with more comfort, less friction, and more quality time.',
    lp_pf_inc1: 'Destination, hotel, and suite selection with premium standards',
    lp_pf_inc2: 'Balanced itinerary with family activities and rest periods',
    lp_pf_inc3: 'Full coordination for a smooth experience from departure to return',
    lp_pf_best1: 'Families who want elevated comfort and consistent service',
    lp_pf_best2: 'Parents who want quality time instead of handling logistics',
    lp_pf_best3: 'Travelers seeking a more refined family experience',
    lp_pf_contact_text: 'Email me to build your next premium family stay around your priorities.'
  }
};

// Stage 2: bilingual homepage copy; keep existing specialty translations.
Object.assign(translations.fr, {
  "home_meta_title": "Jonathan Voyages | Conseiller en voyages bilingue en Ontario",
  "home_meta_description": "Planifiez votre prochain voyage avec Jonathan Bourgon : vacances Disney, croisières fluviales et maritimes, séjours tout inclus et voyages sur mesure. Service en français et en anglais dans l’Est ontarien.",
  "home_nav_label": "Navigation principale",
  "home_alt_portrait": "Portrait de Jonathan Bourgon, conseiller en voyages",
  "home_eyebrow": "Votre conseiller en voyages • Est ontarien",
  "home_intro": "Des vacances en famille aux escapades d’exception, je vous aide à découvrir le monde à votre façon. Des conseils personnalisés, en français ou en anglais, pour chaque étape de votre voyage.",
  "home_cta": "Planifier mon voyage",
  "home_explore": "Explorer les spécialités",
  "home_hero_trust": "L’Orignal, Ontario · Affilié à Nexion Canada",
  "home_alt_hero": "Vue de Positano, en Italie",
  "home_hero_caption": "Positano, Italie",
  "home_trust_1": "Service en français et en anglais",
  "home_trust_2": "Conseils personnalisés",
  "home_trust_3": "Voyages partout dans le monde",
  "home_specialty_kicker": "Des voyages à votre image",
  "home_specialty_heading": "Découvrez mes spécialités",
  "home_specialty_intro": "Quatre univers de voyage, une même attention à vos envies, à votre rythme et à votre budget.",
  "home_disney_parks": "Parcs Disney",
  "home_disney_cruises": "Croisières Disney",
  "home_alt_disney": "Jonathan en voyage de croisière à Cozumel",
  "home_disney_tag": "Des souvenirs magiques",
  "home_disney_title": "Vacances Disney",
  "home_disney_desc": "Parcs thématiques, croisières Disney et séjours combinés : choisissez les expériences qui feront rêver toute votre famille.",
  "home_river_cta": "Parlons de votre croisière",
  "home_river_cta_subject": "Demande – croisière fluviale",
  "home_alt_river": "Navire de croisière fluviale sur le Rhin",
  "home_river_tag": "Culture et découvertes",
  "home_river_title": "Croisières fluviales",
  "home_river_desc": "Découvrez l’Europe et d’autres régions du monde au fil de l’eau. Je compare les itinéraires, les cabines, les inclusions et les options en français.",
  "home_ocean_cta": "Parlons de votre croisière",
  "home_ocean_cta_subject": "Demande – croisière maritime",
  "home_alt_ocean": "Navire de croisière en Méditerranée",
  "home_ocean_tag": "L’aventure en mer",
  "home_ocean_title": "Croisières maritimes",
  "home_ocean_desc": "Des Caraïbes à l’Alaska et à la Méditerranée, trouvez le navire, l’itinéraire et le style de croisière qui vous conviennent.",
  "home_resort_club": "Club Med",
  "home_resort_sandals": "Sandals",
  "home_resort_family": "Séjours familiaux",
  "home_alt_resort": "Piscine d’un complexe hôtelier au bord de la mer",
  "home_resort_tag": "Détente et évasion",
  "home_resort_title": "Séjours tout inclus",
  "home_resort_desc": "Des hôtels de luxe pour couples aux complexes familiaux : je vous aide à comparer les plages, les chambres, la restauration et les activités.",
  "home_other_kicker": "Et bien plus encore",
  "home_other_title": "Votre voyage ne rentre pas dans une catégorie?",
  "home_other_desc": "Circuits accompagnés, voyages en Europe, hôtels, vols et séjours sur mesure : parlons de votre projet, quelle que soit la destination.",
  "home_other_cta": "Discuter de mon projet",
  "home_why_kicker": "Le service fait la différence",
  "home_why_heading": "Voyager en toute confiance",
  "home_value_1_title": "Un service bilingue",
  "home_value_1_desc": "Des échanges clairs et naturels, dans la langue de votre choix.",
  "home_value_2_title": "Des conseils adaptés",
  "home_value_2_desc": "Je prends le temps de comprendre votre budget, votre style et vos priorités.",
  "home_value_3_title": "Des comparaisons utiles",
  "home_value_3_desc": "Des options expliquées clairement, avec les inclusions et les coûts à considérer.",
  "home_value_4_title": "Un accompagnement humain",
  "home_value_4_desc": "Un interlocuteur pour vous guider dans la préparation de votre voyage.",
  "home_about_kicker": "Faisons connaissance",
  "home_about_heading": "Bonjour, je suis Jonathan.",
  "home_about_1": "Je suis conseiller en voyages indépendant à L’Orignal, en Ontario, affilié à Nexion Canada et au réseau Travel Leaders Network. J’accompagne les couples, les familles et les voyageurs qui souhaitent découvrir le monde, sans devoir tout organiser seuls.",
  "home_about_2": "Mon approche est simple : écouter vos besoins, comparer les possibilités et vous proposer des choix adaptés. Que votre prochain voyage soit une croisière en Europe, une aventure Disney ou un séjour au soleil, je serai heureux de vous accompagner.",
  "home_about_cta": "Échanger avec Jonathan",
  "home_contact_kicker": "Le premier pas",
  "home_contact_title": "Votre prochaine aventure commence ici.",
  "home_contact_desc": "Écrivez-moi pour discuter de vos envies, de vos dates et de votre budget. Je vous aiderai à trouver les options qui correspondent à votre projet.",
  "home_contact_direct": "Communiquer directement",
  "home_contact_cta": "Envoyer une demande de voyage",
  "home_contact_cta_subject": "Demande de voyage – Jonathan Voyages",
  "home_contact_lang": "En français ou en anglais.",
  "home_title": "Un monde de possibilités.",
  "home_skip": "Aller au contenu principal",
  "home_photo_credits": "Crédits photos",
  "home_photo_note": "Photos d’illustration, recadrées à l’affichage. Elles ne constituent pas une offre ni une approbation des fournisseurs.",
  "nav_destinations": "Spécialités",
  "nav_why": "Pourquoi me choisir",
  "footer_indie": "Conseiller en voyages indépendant affilié à Nexion Canada et au réseau Travel Leaders Network. Jonathan Voyages n’est pas affilié à The Walt Disney Company ni à ses filiales.",
  "footer_copy": "© 2026 Jonathan Bourgon | Jonathan Voyages | L’Orignal, Ontario, Canada"
});
Object.assign(translations.en, {
  "home_meta_title": "Jonathan Voyages | Bilingual travel advisor in Ontario",
  "home_meta_description": "Plan your next vacation with Jonathan Bourgon: Disney vacations, river and ocean cruises, all-inclusive resorts and custom travel. English and French travel planning in Eastern Ontario.",
  "home_nav_label": "Main navigation",
  "home_alt_portrait": "Portrait of Jonathan Bourgon, travel advisor",
  "home_eyebrow": "Your travel advisor • Eastern Ontario",
  "home_intro": "From memorable family vacations to extraordinary escapes, I help you discover the world your way. Personalised advice in English or French, at every step of your journey.",
  "home_cta": "Plan my vacation",
  "home_explore": "Explore travel specialties",
  "home_hero_trust": "L’Orignal, Ontario · Affiliated with Nexion Canada",
  "home_alt_hero": "View of Positano, Italy",
  "home_hero_caption": "Positano, Italy",
  "home_trust_1": "Service in English and French",
  "home_trust_2": "Personalised advice",
  "home_trust_3": "Worldwide travel",
  "home_specialty_kicker": "Travel your way",
  "home_specialty_heading": "Explore my travel specialties",
  "home_specialty_intro": "Four ways to explore the world, with the same attention to your preferences, pace and budget.",
  "home_disney_parks": "Disney theme parks",
  "home_disney_cruises": "Disney cruises",
  "home_alt_disney": "Jonathan on a cruise vacation in Cozumel",
  "home_disney_tag": "Magical memories",
  "home_disney_title": "Disney vacations",
  "home_disney_desc": "Theme parks, Disney cruises and combined land-and-sea stays: find the experiences that will make your family’s vacation magical.",
  "home_river_cta": "Let's plan your river cruise",
  "home_river_cta_subject": "Inquiry – river cruise",
  "home_alt_river": "River cruise ship on the Rhine",
  "home_river_tag": "Culture and discovery",
  "home_river_title": "River cruises",
  "home_river_desc": "Explore Europe and other regions of the world by river. I compare itineraries, cabins, inclusions and French-language options.",
  "home_ocean_cta": "Let's plan your ocean cruise",
  "home_ocean_cta_subject": "Inquiry – ocean cruise",
  "home_alt_ocean": "Ocean cruise ship in the Mediterranean",
  "home_ocean_tag": "Adventure at sea",
  "home_ocean_title": "Ocean cruises",
  "home_ocean_desc": "From the Caribbean to Alaska and the Mediterranean, find the ship, itinerary and cruise style that suit you.",
  "home_resort_club": "Club Med",
  "home_resort_sandals": "Sandals",
  "home_resort_family": "Family vacations",
  "home_alt_resort": "Seaside resort pool",
  "home_resort_tag": "Relaxation and escape",
  "home_resort_title": "All-inclusive vacations",
  "home_resort_desc": "From luxury couples’ retreats to family resorts, I help you compare beaches, rooms, dining and activities.",
  "home_other_kicker": "And so much more",
  "home_other_title": "Your trip doesn’t fit into a category?",
  "home_other_desc": "Escorted tours, European holidays, hotels, flights and tailor-made itineraries: let’s discuss your plans, wherever you want to go.",
  "home_other_cta": "Discuss my travel plans",
  "home_why_kicker": "Service makes the difference",
  "home_why_heading": "Travel with confidence",
  "home_value_1_title": "Bilingual service",
  "home_value_1_desc": "Clear, natural communication in the language you prefer.",
  "home_value_2_title": "Personalised recommendations",
  "home_value_2_desc": "I take time to understand your budget, travel style and priorities.",
  "home_value_3_title": "Meaningful comparisons",
  "home_value_3_desc": "Clear explanations of options, inclusions and costs to consider.",
  "home_value_4_title": "Personal travel support",
  "home_value_4_desc": "A dedicated point of contact to guide you as you prepare for your trip.",
  "home_about_kicker": "Let’s get acquainted",
  "home_about_heading": "Hi, I’m Jonathan.",
  "home_about_1": "I’m an independent travel advisor based in L’Orignal, Ontario, affiliated with Nexion Canada and the Travel Leaders Network. I help couples, families and travellers explore the world without having to plan everything on their own.",
  "home_about_2": "My approach is simple: listen to your needs, compare possibilities and recommend options that fit. Whether your next trip is a European cruise, a Disney adventure or a sunny escape, I’d be happy to help.",
  "home_about_cta": "Talk to Jonathan",
  "home_contact_kicker": "The first step",
  "home_contact_title": "Your next adventure starts here.",
  "home_contact_desc": "Email me to share your ideas, dates and budget. I’ll help you find options that match your travel plans.",
  "home_contact_direct": "Get in touch",
  "home_contact_cta": "Send a travel inquiry",
  "home_contact_cta_subject": "Travel inquiry – Jonathan Voyages",
  "home_contact_lang": "In English or French.",
  "home_title": "A world of possibilities.",
  "home_skip": "Skip to main content",
  "home_photo_credits": "Photo credits",
  "home_photo_note": "Illustrative photographs, cropped for display. They do not represent an offer or supplier endorsement.",
  "nav_destinations": "Specialties",
  "nav_why": "Why book with me",
  "footer_indie": "Independent travel advisor affiliated with Nexion Canada and the Travel Leaders Network. Jonathan Voyages is not affiliated with The Walt Disney Company or its subsidiaries.",
  "footer_copy": "© 2026 Jonathan Bourgon | Jonathan Voyages | L’Orignal, Ontario, Canada"
});

// Specialty slideshow controls.
Object.assign(translations.fr, {hero_carousel_label:"Nos spécialités en images",hero_previous:"Image précédente",hero_next:"Image suivante",hero_pause:"Pause",hero_play:"Lecture"});
Object.assign(translations.en, {hero_carousel_label:"Our specialties in pictures",hero_previous:"Previous image",hero_next:"Next image",hero_pause:"Pause",hero_play:"Play"});

Object.assign(translations.fr, {
  "intake_heading": "Demande de voyage",
  "intake_hint": "Les champs marqués d’un astérisque (*) sont obligatoires.",
  "intake_first_name": "Prénom",
  "intake_last_name": "Nom",
  "intake_email": "Courriel",
  "intake_phone": "Téléphone (facultatif)",
  "intake_trip_type": "Type de voyage",
  "intake_trip_type_opt0": "Sélectionner",
  "intake_trip_type_opt1": "Vacances Disney",
  "intake_trip_type_opt2": "Croisière fluviale",
  "intake_trip_type_opt3": "Croisière maritime",
  "intake_trip_type_opt4": "Séjour tout inclus",
  "intake_trip_type_opt5": "Autre voyage",
  "intake_trip_type_opt6": "Je ne sais pas encore",
  "intake_destination": "Destination souhaitée",
  "intake_dates": "Dates ou période de voyage",
  "intake_duration": "Durée souhaitée",
  "intake_adults": "Nombre d’adultes",
  "intake_children": "Nombre d’enfants",
  "intake_child_ages": "Âge des enfants au moment du voyage",
  "intake_airport": "Aéroport de départ",
  "intake_airport_opt0": "Sélectionner",
  "intake_airport_opt1": "Ottawa (YOW)",
  "intake_airport_opt2": "Montréal (YUL)",
  "intake_airport_opt3": "Toronto (YYZ)",
  "intake_airport_opt4": "Québec (YQB)",
  "intake_airport_opt5": "Autre / flexible",
  "intake_airport_opt6": "Sans objet",
  "intake_budget": "Budget total (CAD)",
  "intake_budget_opt0": "Sélectionner",
  "intake_budget_opt1": "Moins de 3 000 $",
  "intake_budget_opt2": "3 000 à 4 999 $",
  "intake_budget_opt3": "5 000 à 7 499 $",
  "intake_budget_opt4": "7 500 à 9 999 $",
  "intake_budget_opt5": "10 000 à 14 999 $",
  "intake_budget_opt6": "15 000 $ et plus",
  "intake_budget_opt7": "Flexible / à déterminer",
  "intake_language": "Langue de communication",
  "intake_language_opt0": "Français",
  "intake_language_opt1": "Anglais",
  "intake_details": "Parlez-moi de votre projet",
  "intake_privacy": "Ces renseignements servent à répondre à votre demande et à préparer des options de voyage. N’indiquez aucun numéro de passeport, renseignement médical ni donnée de paiement.",
  "intake_consent": "J’accepte que Jonathan Voyages utilise ces renseignements et me contacte au sujet de ma demande. *",
  "intake_email_mode": "Le bouton prépare un courriel dans votre application de messagerie. Vous devez ensuite l’envoyer.",
  "intake_online_mode": "Les renseignements sont transmis par Formspree, un service externe de traitement des formulaires, pour être acheminés à Jonathan Voyages.",
  "intake_prepare": "Préparer mon courriel",
  "intake_send": "Envoyer ma demande",
  "intake_sending": "Envoi en cours…",
  "intake_success": "Votre demande a été transmise. Merci!",
  "intake_error": "L’envoi a échoué. Vos réponses sont conservées dans le formulaire. Réessayez ou écrivez-moi directement.",
  "intake_email_ready": "Votre courriel est prêt à être ouvert. Vérifiez-le et envoyez-le depuis votre application de messagerie. Si elle ne s’ouvre pas, utilisez le lien de contact direct.",
  "intake_subject": "Demande de voyage – Jonathan Voyages",
  "intake_children_invalid": "Indiquez l’âge de chaque enfant au moment du voyage.",
  "intake_intro": "Parlez-moi de votre prochain voyage. Ces quelques renseignements m’aideront à préparer des options adaptées à vos besoins."
});
Object.assign(translations.en, {
  "intake_heading": "Travel inquiry",
  "intake_hint": "Fields marked with an asterisk (*) are required.",
  "intake_first_name": "First name",
  "intake_last_name": "Last name",
  "intake_email": "Email",
  "intake_phone": "Phone (optional)",
  "intake_trip_type": "Travel type",
  "intake_trip_type_opt0": "Select",
  "intake_trip_type_opt1": "Disney vacations",
  "intake_trip_type_opt2": "River cruise",
  "intake_trip_type_opt3": "Ocean cruise",
  "intake_trip_type_opt4": "All-inclusive vacation",
  "intake_trip_type_opt5": "Other travel",
  "intake_trip_type_opt6": "Not sure yet",
  "intake_destination": "Preferred destination",
  "intake_dates": "Travel dates or period",
  "intake_duration": "Preferred duration",
  "intake_adults": "Number of adults",
  "intake_children": "Number of children",
  "intake_child_ages": "Children’s ages at time of travel",
  "intake_airport": "Departure airport",
  "intake_airport_opt0": "Select",
  "intake_airport_opt1": "Ottawa (YOW)",
  "intake_airport_opt2": "Montréal (YUL)",
  "intake_airport_opt3": "Toronto (YYZ)",
  "intake_airport_opt4": "Québec City (YQB)",
  "intake_airport_opt5": "Other / flexible",
  "intake_airport_opt6": "Not applicable",
  "intake_budget": "Total budget (CAD)",
  "intake_budget_opt0": "Select",
  "intake_budget_opt1": "Under $3,000",
  "intake_budget_opt2": "$3,000–$4,999",
  "intake_budget_opt3": "$5,000–$7,499",
  "intake_budget_opt4": "$7,500–$9,999",
  "intake_budget_opt5": "$10,000–$14,999",
  "intake_budget_opt6": "$15,000+",
  "intake_budget_opt7": "Flexible / unsure",
  "intake_language": "Preferred language",
  "intake_language_opt0": "French",
  "intake_language_opt1": "English",
  "intake_details": "Tell me about your trip",
  "intake_privacy": "This information is used to respond to your inquiry and prepare travel options. Please do not provide passport numbers, medical information or payment details.",
  "intake_consent": "I agree that Jonathan Voyages may use this information and contact me about my inquiry. *",
  "intake_email_mode": "The button prepares an email in your email application. You must then send it.",
  "intake_online_mode": "Information is submitted through Formspree, an external form-processing service, for delivery to Jonathan Voyages.",
  "intake_prepare": "Prepare my email",
  "intake_send": "Send my inquiry",
  "intake_sending": "Sending…",
  "intake_success": "Your inquiry has been submitted. Thank you!",
  "intake_error": "Submission failed. Your answers are still in the form. Try again or email me directly.",
  "intake_email_ready": "Your email is ready to open. Review and send it from your email application. If it does not open, use the direct contact link.",
  "intake_subject": "Travel inquiry – Jonathan Voyages",
  "intake_children_invalid": "Enter each child’s age at the time of travel.",
  "intake_intro": "Tell me about your next vacation. A few details will help me prepare options that fit your needs."
});

function applyLang(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  ['alt', 'aria', 'subject'].forEach(type => {
    document.querySelectorAll('[data-i18n-' + type + ']').forEach(el => {
      const key = el.getAttribute('data-i18n-' + type);
      if (dict[key] === undefined) return;
      if (type === 'subject') el.setAttribute('href', 'mailto:jon@jonathanvoyages.ca?subject=' + encodeURIComponent(dict[key]));
      else el.setAttribute(type === 'aria' ? 'aria-label' : type, dict[key]);
    });
  });
  if (document.body.classList.contains('home-page')) {
    document.title = dict.home_meta_title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict.home_meta_description);
  }
  try { localStorage.setItem('jv-lang', lang); } catch (_) { /* optional preference */ }
  const menuButton = document.getElementById('hamburger');
  if (menuButton) updateMenuLabel(menuButton, lang);
}

function updateMenuLabel(button, lang) {
  const open = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-label', lang === 'fr' ? (open ? 'Fermer le menu' : 'Ouvrir le menu') : (open ? 'Close menu' : 'Open menu'));
}

const toggleBtn = document.getElementById('lang-toggle');
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.lang || 'fr';
    const next = current === 'fr' ? 'en' : 'fr';
    applyLang(next);
  });
}

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    updateMenuLabel(hamburger, document.documentElement.lang);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      updateMenuLabel(hamburger, document.documentElement.lang);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  let saved = 'fr';
  try { saved = localStorage.getItem('jv-lang') || 'fr'; } catch (_) { /* use default */ }
  applyLang(saved);
});

// Allow keyboard users to close the mobile navigation.
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && hamburger && navLinks && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    updateMenuLabel(hamburger, document.documentElement.lang);
    hamburger.focus();
  }
});

// Stage 2 — accessible specialty carousel. A static first image works without JavaScript.
function initHeroCarousel() {
  const root = document.querySelector('.home-hero-carousel');
  if (!root) return;
  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  const controls = root.querySelector('.hero-carousel-controls');
  const previous = root.querySelector('[data-carousel-prev]');
  const next = root.querySelector('[data-carousel-next]');
  const toggle = root.querySelector('[data-carousel-toggle]');
  const count = root.querySelector('.hero-carousel-count');
  const status = root.querySelector('.hero-carousel-status');
  if (slides.length < 2 || !controls || !previous || !next || !toggle || !count || !status) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let playing = !motion.matches;
  let hovering = false;
  let focused = false;
  let timer = null;
  const ready = new Set();
  const format = n => String(n).padStart(2, '0');

  function updateControls() {
    const lang = document.documentElement.lang === 'en' ? 'en' : 'fr';
    const key = playing ? 'hero_pause' : 'hero_play';
    toggle.dataset.i18n = key;
    toggle.textContent = translations[lang][key];
    previous.disabled = next.disabled = toggle.disabled = ready.size < 2;
    count.textContent = format(active + 1) + ' / ' + format(slides.length);
  }

  function schedule() {
    window.clearTimeout(timer);
    timer = null;
    if (playing && !hovering && !focused && !document.hidden && ready.size > 1) {
      timer = window.setTimeout(() => { advance(1, false); schedule(); }, 5000);
    }
  }

  function show(index, announce) {
    if (!ready.has(index)) return;
    active = index;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === active);
      slide.setAttribute('aria-hidden', String(i !== active));
    });
    updateControls();
    if (announce) status.textContent = slides[active].querySelector('figcaption').textContent + ' (' + (active + 1) + '/' + slides.length + ')';
  }

  function advance(direction, announce) {
    for (let step = 1; step < slides.length; step += 1) {
      const index = (active + direction * step + slides.length) % slides.length;
      if (ready.has(index)) { show(index, announce); break; }
    }
  }

  slides.forEach((slide, index) => {
    const image = slide.querySelector('img');
    function loaded() {
      ready.add(index);
      if (!ready.has(active)) show(index, false);
      updateControls();
      schedule();
    }
    function failed() {
      ready.delete(index);
      if (index === active && ready.size) show(ready.values().next().value, false);
      updateControls();
      schedule();
    }
    image.addEventListener('load', loaded);
    image.addEventListener('error', failed);
    if (image.complete) {
      if (image.naturalWidth > 0) loaded();
      else failed();
    }
  });

  function manual(direction) {
    playing = false;
    advance(direction, true);
    updateControls();
    schedule();
  }
  previous.addEventListener('click', () => manual(-1));
  next.addEventListener('click', () => manual(1));
  toggle.addEventListener('click', () => {
    playing = !playing;
    updateControls();
    schedule();
  });
  root.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') { hovering = true; schedule(); }
  });
  root.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  root.addEventListener('focusin', () => { focused = true; schedule(); });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) { focused = false; schedule(); }
  });
  document.addEventListener('visibilitychange', schedule);
  function motionChanged(event) {
    if (event.matches) playing = false;
    updateControls();
    schedule();
  }
  if (motion.addEventListener) motion.addEventListener('change', motionChanged);
  else if (motion.addListener) motion.addListener(motionChanged);
  controls.hidden = false;
  updateControls();
  schedule();
}

document.addEventListener('DOMContentLoaded', initHeroCarousel);

/**
 * Vitabiotics Sri Lanka — Official Authorised Agent Catalogue Data
 * Agent: SMM Halcyon (Pvt) Ltd, No 274 Thimbirigasyaya Road, Colombo 05
 * Contains ONLY the 9 authorised products specified for this portal.
 * Product data & imagery sourced from https://www.vitabiotics.com/
 */

window.VITABIOTICS_AGENT = {
  company: "SMM Halcyon (Pvt) Ltd",
  addressLine1: "No 274 Thimbirigasyaya Road",
  addressLine2: "Colombo 05, Sri Lanka",
  fullAddress: "No 274 Thimbirigasyaya Road, Colombo 05, Sri Lanka",
  whatsappNumber: "94705008444",
  displayPhone: "+94 70 500 8444",
  facebook: "https://web.facebook.com/perfectilsrilanka",
  instagram: "https://www.instagram.com/vitabiotics_sl/?hl=en",
  cataloguePdf: "downloads/vb_catelogue.pdf",
  registrationUrl: "registration/index.html",
  mapsEmbedQuery: "274+Thimbirigasyaya+Road+Colombo+05+Sri+Lanka"
};

window.VITABIOTICS_RANGES = [
  {
    id: "perfectil",
    name: "Perfectil®",
    tagline: "UK's No. 1 Beauty Supplement Brand*",
    subtitle: "Hair, Skin & Nails Nutrition",
    accent: "#5b2c82",
    accentDark: "#3e1c5c",
    accentSoft: "#f3eef8",
    description:
      "Scientifically formulated triple-active beauty nutrition designed to complement your daily skin, hair and nail care routine — working from within through the bloodstream to nourish the deeper layers.",
    image: "assets/images/products/perfectil-original.png",
    count: 3
  },
  {
    id: "wellwoman",
    name: "Wellwoman®",
    tagline: "UK's No. 1 Women's Health Brand*",
    subtitle: "Tailored Nutrition Through Every Stage",
    accent: "#7a236b",
    accentDark: "#531548",
    accentSoft: "#f7eef5",
    description:
      "Specialist multivitamins crafted exclusively for women's unique physiological demands — supporting daily vitality, immune function, energy release, cognitive health and healthy ageing from 20s through 70+.",
    image: "assets/images/products/wellwoman-original.png",
    count: 3
  },
  {
    id: "wellman",
    name: "Wellman®",
    tagline: "UK's No. 1 Men's Multivitamin Brand*",
    subtitle: "Advanced Vitality for Active Men",
    accent: "#0d4596",
    accentDark: "#072b61",
    accentSoft: "#edf2fa",
    description:
      "Comprehensive, balanced nutritional support developed specifically for men to help maintain energy release, immune defences, reproductive health, vision and cognitive function across every decade.",
    image: "assets/images/products/wellman-original.png",
    count: 3
  }
];

window.VITABIOTICS_PRODUCTS = [
  /* ===================== PERFECTIL RANGE (3) ===================== */
  {
    id: "perfectil-original-tablets",
    name: "Perfectil® Original",
    fullTitle: "Perfectil® Original Tablets",
    range: "perfectil",
    rangeLabel: "Perfectil®",
    categoryTag: "Skin, Hair & Nails",
    badge: "UK's No.1 Beauty Formula",
    nutrientCount: "22 Nutrients",
    packSize: "30 Tablets",
    supply: "1 Month Supply",
    dosageShort: "1 tablet daily",
    format: "Coated Tablets",
    image: "assets/images/products/perfectil-original.png",
    sourceUrl: "https://www.vitabiotics.com/products/perfectil-original-tablets",
    tagline: "Triple-active daily beauty supplement for skin, hair and nails.",
    summary:
      "Perfectil® Original is the UK's No. 1 beauty supplement formula, developed with over 20 micronutrients to deliver advanced triple-active nourishment directly to the lower layers of the skin, hair follicles and nail beds via the bloodstream. It replaces your standard daily multivitamin with targeted support for normal skin, hair and nail maintenance.",
    highlights: [
      { label: "Biotin", value: "45 µg", note: "Normal skin" },
      { label: "Zinc", value: "15 mg", note: "Hair & nails" },
      { label: "Selenium", value: "100 µg", note: "Hair & nails" },
      { label: "Vitamin E", value: "40 mg", note: "Oxidative protection" }
    ],
    keyBenefits: [
      {
        title: "Skin Radiance & Structure",
        text: "Riboflavin (Vit. B2), Niacin (Vit. B3) and Biotin contribute to the maintenance of normal skin, while Vitamin C contributes to normal collagen formation."
      },
      {
        title: "Hair Strength & Pigmentation",
        text: "Zinc and Selenium contribute to the maintenance of normal hair, complemented by Copper which supports normal hair pigmentation."
      },
      {
        title: "Healthy Nail Maintenance",
        text: "Balanced levels of Zinc and Selenium help support the maintenance of normal, healthy nails alongside Grape Seed Extract and L-Cysteine."
      },
      {
        title: "All-Round Daily Multivitamin",
        text: "Replaces standard daily multivitamins with complete B-complex, Vitamin D3, Iron, Magnesium and antioxidants — no need to take an extra multivitamin."
      }
    ],
    directions: {
      dosage: "One tablet per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. This comprehensive formula replaces other Perfectil® or general multivitamin products — there is no need to take an additional multivitamin."
    },
    nutritionServing: "Average per tablet",
    nutrition: [
      { nutrient: "Vitamin D (as D3 200 IU)", amount: "5 µg", nrv: "100%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "40 mg α-TE", nrv: "333%" },
      { nutrient: "Vitamin C", amount: "60 mg", nrv: "75%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "8 mg", nrv: "727%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "4 mg", nrv: "286%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "18 mg NE", nrv: "113%" },
      { nutrient: "Vitamin B6", amount: "10 mg", nrv: "714%" },
      { nutrient: "Folic Acid", amount: "400 µg", nrv: "200%" },
      { nutrient: "Vitamin B12", amount: "9 µg", nrv: "360%" },
      { nutrient: "Biotin", amount: "45 µg", nrv: "90%" },
      { nutrient: "Pantothenic Acid", amount: "40 mg", nrv: "667%" },
      { nutrient: "Magnesium", amount: "75 mg", nrv: "20%" },
      { nutrient: "Iron", amount: "12 mg", nrv: "86%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Copper", amount: "1000 µg", nrv: "100%" },
      { nutrient: "Manganese", amount: "0.5 mg", nrv: "25%" },
      { nutrient: "Selenium", amount: "100 µg", nrv: "182%" },
      { nutrient: "Chromium", amount: "50 µg", nrv: "125%" },
      { nutrient: "Iodine", amount: "200 µg", nrv: "133%" },
      { nutrient: "Betacarotene", amount: "2 mg", nrv: "—" },
      { nutrient: "L-Cysteine", amount: "10 mg", nrv: "—" },
      { nutrient: "Grape Seed Extract (95% proanthocyanidins)", amount: "15 mg", nrv: "—" }
    ],
    ingredients:
      "Maltodextrin, Bulking Agents: Microcrystalline Cellulose & Dibasic Calcium Phosphate, Magnesium Oxide, Vitamin C (Ascorbic Acid), Pantothenic Acid (as Calcium Salt), Vitamin E (as D-Alpha Tocopheryl Acid Succinate) (from **Soya**), Tablet Coating (Hydroxypropylmethylcellulose, Hydroxypropylcellulose, Talc, Colours: Calcium Carbonate & Iron Oxide), Zinc Sulphate, Ferrous Fumarate, Anti-Caking Agents: Stearic Acid, Silicon Dioxide & Magnesium Stearate, Niacin (as Nicotinamide), L-Cysteine, Grape Seed Extract, Thiamin (Vitamin B1 as Mononitrate), Vitamin B6 (Pyridoxine HCl), Vitamin B12 (Cyanocobalamin), Betacarotene, Crosslinked Cellulose Gum, Riboflavin (Vitamin B2), Vitamin D3 (Cholecalciferol), Chromium Chloride, Copper Sulphate, Manganese Sulphate, Folic Acid (as Pteroylmonoglutamic Acid), Potassium Iodide, Sodium Selenate, Biotin.",
    allergens: "Contains **Soya**. Check full pack label for allergen details.",
    dietary: ["Suitable for Vegetarians", "Gluten Free", "No Artificial Colours", "No Preservatives", "Lactose & Yeast Free", "Gelatin Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. As with other food supplements, consult your doctor or pharmacist before using if you are under medical supervision, pregnant, breast-feeding, have epilepsy, a thyroid condition, haemochromatosis, suffer from food allergies, or are allergic to any of the ingredients. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place, out of sight and reach of children.",
    faqs: [
      {
        q: "How long does it take to see benefits from Perfectil® Original?",
        a: "Perfectil® provides continuous nutritional support alongside your normal cellular turnover cycle. A regular daily intake of at least 1–3 months is typically recommended as part of your everyday beauty routine."
      },
      {
        q: "Do I need to take another multivitamin with Perfectil® Original?",
        a: "No. Perfectil® Original is a comprehensive formula containing over 20 vitamins and minerals, so it replaces your usual daily multivitamin."
      },
      {
        q: "Why must it be taken on a full stomach?",
        a: "Taking the tablet with your main meal maximises nutrient absorption and minimises the chance of mild nausea sometimes experienced when taking concentrated micronutrients on an empty stomach."
      }
    ],
    compare: {
      col1: "22 Nutrients",
      col2: "1 tablet / day",
      col3: "—",
      col4: "45 µg",
      col5: "100 µg",
      col6: "15 mg",
      col7: "5 µg (200 IU)",
      col8: "Vegetarian",
      col9: "Daily all-round skin, hair & nail care"
    }
  },
  {
    id: "perfectil-hair-tablets",
    name: "Perfectil® Hair",
    fullTitle: "Perfectil® Hair Extra Support Tablets",
    range: "perfectil",
    rangeLabel: "Perfectil®",
    categoryTag: "Extra Hair Support",
    badge: "Extra Support Formula",
    nutrientCount: "28 Nutrients",
    packSize: "60 Tablets",
    supply: "1 Month Supply",
    dosageShort: "2 tablets daily",
    format: "Coated Tablets",
    image: "assets/images/products/perfectil-hair.png",
    sourceUrl: "https://www.vitabiotics.com/products/perfectil-hair-tablets",
    tagline: "Specialist extra support for hair with Marine Collagen, Horsetail, Biotin & Selenium.",
    summary:
      "Perfectil® Hair Extra Support has been developed to give an even greater level of nutritional care specifically for your hair, while retaining comprehensive triple-active support for skin and nails. Each 2-tablet daily serving delivers 28 nutrients including 200 mg Marine Collagen, 200 mg Horsetail Extract, 200 mg Inositol, L-Cystine, L-Methionine, plus boosted Biotin (150 µg) and Selenium (165 µg).",
    highlights: [
      { label: "Marine Collagen", value: "200 mg", note: "Structural support" },
      { label: "Horsetail Extract", value: "200 mg", note: "Botanical silica" },
      { label: "Selenium", value: "165 µg", note: "300% NRV" },
      { label: "Biotin", value: "150 µg", note: "300% NRV" }
    ],
    keyBenefits: [
      {
        title: "Enhanced Hair Follicle Nutrition",
        text: "Combines extra-strength Biotin (150 µg), Selenium (165 µg) and Zinc (15 mg) to support the maintenance of normal healthy hair."
      },
      {
        title: "Normal Hair Pigmentation",
        text: "Copper (1000 µg) contributes to normal hair pigmentation and connective tissue maintenance for healthy-looking strands."
      },
      {
        title: "Amino Acid & Botanical Complex",
        text: "Provides L-Cystine (100 mg), L-Methionine (50 mg), Inositol (200 mg), Horsetail botanical extract (200 mg) and Marine Collagen (200 mg)."
      },
      {
        title: "Complete Skin & Nail Care",
        text: "Retains the full triple-active foundation of Perfectil® with B-vitamins, Vitamin C, Vitamin E, Co-Q10 and Grape Seed Extract."
      }
    ],
    directions: {
      dosage: "Two tablets per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other Perfectil® or general multivitamins — no additional multivitamin is required."
    },
    nutritionServing: "Average per 2 tablets",
    nutrition: [
      { nutrient: "Vitamin D (as D3 200 IU)", amount: "5 µg", nrv: "100%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "40 mg α-TE", nrv: "333%" },
      { nutrient: "Vitamin C", amount: "80 mg", nrv: "100%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "8 mg", nrv: "727%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "4 mg", nrv: "286%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "18 mg NE", nrv: "113%" },
      { nutrient: "Vitamin B6", amount: "10 mg", nrv: "714%" },
      { nutrient: "Folic Acid", amount: "400 µg", nrv: "200%" },
      { nutrient: "Vitamin B12", amount: "20 µg", nrv: "800%" },
      { nutrient: "Biotin", amount: "150 µg", nrv: "300%" },
      { nutrient: "Pantothenic Acid", amount: "40 mg", nrv: "667%" },
      { nutrient: "Magnesium", amount: "75 mg", nrv: "20%" },
      { nutrient: "Iron", amount: "14 mg", nrv: "100%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Copper", amount: "1000 µg", nrv: "100%" },
      { nutrient: "Manganese", amount: "2 mg", nrv: "100%" },
      { nutrient: "Selenium", amount: "165 µg", nrv: "300%" },
      { nutrient: "Chromium", amount: "40 µg", nrv: "100%" },
      { nutrient: "Iodine", amount: "200 µg", nrv: "133%" },
      { nutrient: "Betacarotene", amount: "2 mg", nrv: "—" },
      { nutrient: "Marine Collagen", amount: "200 mg", nrv: "—" },
      { nutrient: "Horsetail Extract (Equisetum)", amount: "200 mg", nrv: "—" },
      { nutrient: "Inositol", amount: "200 mg", nrv: "—" },
      { nutrient: "L-Cystine", amount: "100 mg", nrv: "—" },
      { nutrient: "L-Methionine", amount: "50 mg", nrv: "—" },
      { nutrient: "Citrus Bioflavonoids", amount: "15 mg", nrv: "—" },
      { nutrient: "Grape Seed Extract", amount: "10 mg", nrv: "—" },
      { nutrient: "Coenzyme Q10", amount: "5 mg", nrv: "—" }
    ],
    ingredients:
      "Bulking Agents: Calcium Carbonate & Microcrystalline Cellulose, Inositol, Horsetail Extract (Equisetum Extract), Marine Collagen (from **Fish**), Magnesium Hydroxide, L-Cystine, Vitamin C (Ascorbic Acid), Pantothenic Acid (as Calcium Salt), L-Methionine, Vitamin E (D-Alpha Tocopheryl Acid Succinate) (from **Soya**), Anti-Caking Agents: Silicon Dioxide, Stearic Acid & Magnesium Stearate, Tablet Coating (Hydroxypropylmethylcellulose, Purified Talc, Glycerin, Colours: Calcium Carbonate & Iron Oxides), Folic Acid, Ferrous Fumarate, Potassium Iodide, Niacin (Nicotinamide), Zinc Oxide, Citrus Bioflavonoids, Grape Seed Extract, Coenzyme Q10, Betacarotene, Biotin, Thiamin Mononitrate, Vitamin B6 (Pyridoxine HCl), Vitamin D3 (Cholecalciferol), Manganese Sulphate, Riboflavin, Sodium Selenite, Vitamin B12 (Cyanocobalamin), Copper Sulphate, Chromium Chloride.",
    allergens: "Contains **Fish** (Marine Collagen) and **Soya**. Made in a site that may handle nuts.",
    dietary: ["Gluten Free", "No Artificial Colours", "No Preservatives", "No Yeast", "Contains Fish Collagen"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, pregnant, breast-feeding, have epilepsy, a thyroid condition, haemochromatosis, or suffer from food allergies. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place, out of sight and reach of children.",
    faqs: [
      {
        q: "How is Perfectil® Hair different from Perfectil® Original?",
        a: "Perfectil® Hair delivers a higher-potency 2-tablet formula (28 nutrients) with added Marine Collagen (200 mg), Horsetail Extract (200 mg), Inositol (200 mg), L-Cystine, L-Methionine, plus elevated Biotin (150 µg vs 45 µg) and Selenium (165 µg vs 100 µg)."
      },
      {
        q: "Is Perfectil® Hair suitable for vegetarians?",
        a: "No, because it contains Marine Collagen derived from fish. Vegetarians seeking hair, skin and nail support should choose Perfectil® Original."
      },
      {
        q: "Can I take both tablets at once?",
        a: "Yes — both tablets should be swallowed together with water or a cold drink during your main meal on a full stomach."
      }
    ],
    compare: {
      col1: "28 Nutrients",
      col2: "2 tablets / day",
      col3: "200 mg Marine",
      col4: "150 µg",
      col5: "165 µg",
      col6: "15 mg",
      col7: "5 µg (200 IU)",
      col8: "Pescatarian (Fish)",
      col9: "Targeted extra hair strength & growth support"
    }
  },
  {
    id: "perfectil-platinum-radiance-tablets",
    name: "Perfectil® Platinum Radiance",
    fullTitle: "Perfectil® Platinum Radiance Tablets",
    range: "perfectil",
    rangeLabel: "Perfectil®",
    categoryTag: "Skin Time Defy™",
    badge: "Research-Tested Formula",
    nutrientCount: "30+ Nutrients",
    packSize: "30 / 60 Tablets",
    supply: "15 / 30 Day Supply",
    dosageShort: "2 tablets daily",
    format: "Coated Tablets",
    image: "assets/images/products/perfectil-platinum-radiance.png",
    sourceUrl: "https://www.vitabiotics.com/products/perfectil-platinum-radiance-tablets",
    tagline: "Advanced Skin Time Defy™ formula tested to help protect against fine lines & support radiance.",
    summary:
      "Perfectil® Platinum Radiance is Vitabiotics' premier beauty nutrition formula — developed from first-of-its-kind beauty research to help protect against fine lines and maintain skin elasticity and radiance. Its 30+ nutrient complex blends Bio-Marine Collagen, Blackcurrant Seed Oil, Pine Bark Extract, Green Tea Extract, Tomato Lycopene, Alpha-Lipoic Acid, Co-Q10 and elevated Vitamin D3 (12.5 µg).",
    highlights: [
      { label: "Bio-Marine Collagen", value: "200 mg", note: "Skin elasticity" },
      { label: "Vitamin E", value: "50 mg", note: "417% NRV" },
      { label: "Vitamin C", value: "90 mg", note: "Collagen synthesis" },
      { label: "Biotin", value: "150 µg", note: "300% NRV" }
    ],
    keyBenefits: [
      {
        title: "Skin Time Defy™ Science",
        text: "Tested in independent beauty research to support skin smoothness, luminosity and protection against the visible signs of skin ageing and fine lines."
      },
      {
        title: "Bio-Marine Collagen & Antioxidants",
        text: "Delivers 200 mg Bio-Marine Collagen paired with Pine Bark Extract, Grape Seed Extract, Green Tea polyphenols and Lycopene from Tomato Extract."
      },
      {
        title: "Normal Collagen Formation",
        text: "Vitamin C (90 mg) contributes to normal collagen formation for the normal function of skin, while Vitamin E and Selenium protect cells from oxidative stress."
      },
      {
        title: "Radiant Hair & Nails Included",
        text: "Still provides comprehensive Zinc (15 mg), Biotin (150 µg), Selenium (100 µg), Vitamin D3 (12.5 µg) and Iodine from Sea Kelp (200 µg)."
      }
    ],
    directions: {
      dosage: "Two tablets per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other Perfectil® or general multivitamin products — no need to take an additional multivitamin."
    },
    nutritionServing: "Average per 2 tablets (key actives & NRVs)",
    nutrition: [
      { nutrient: "Bio-Marine Collagen", amount: "200 mg", nrv: "—" },
      { nutrient: "Blackcurrant Seed Oil", amount: "50 mg", nrv: "—" },
      { nutrient: "Alpha-Lipoic Acid", amount: "40 mg", nrv: "—" },
      { nutrient: "Green Tea Extract (55% polyphenols)", amount: "20 mg", nrv: "—" },
      { nutrient: "Grape Seed Extract (95% proanthocyanidins)", amount: "15 mg", nrv: "—" },
      { nutrient: "Tomato Extract (Lycopene 0.5 mg)", amount: "10 mg", nrv: "—" },
      { nutrient: "Pine Bark Extract (95% proanthocyanidins)", amount: "8 mg", nrv: "—" },
      { nutrient: "Coenzyme Q10", amount: "5 mg", nrv: "—" },
      { nutrient: "Vitamin D (as D3)", amount: "12.5 µg", nrv: "250%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "50 mg α-TE", nrv: "417%" },
      { nutrient: "Vitamin C", amount: "90 mg", nrv: "113%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "4 mg", nrv: "286%" },
      { nutrient: "Vitamin B12", amount: "9 µg", nrv: "360%" },
      { nutrient: "Biotin", amount: "150 µg", nrv: "300%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Selenium", amount: "100 µg", nrv: "182%" },
      { nutrient: "Iodine (from Sea Kelp)", amount: "200 µg", nrv: "133%" }
    ],
    ingredients:
      "Bio-Marine Collagen (from **Fish**), Blackcurrant Seed Oil Powder, Botanical Extracts (Green Tea, Grape Seed, Tomato/Lycopene, Pine Bark), Coenzyme Q10, Alpha-Lipoic Acid, Magnesium Oxide, Vitamin C (Ascorbic Acid), Natural Vitamin E (from **Soya**), Vitamin D3, Vitamin B12, Riboflavin, Biotin, Zinc, Selenium, Iodine (from Sea Kelp), plus full supporting B-vitamin and trace mineral profile. Bulking & anti-caking agents: Maltodextrin, Microcrystalline Cellulose, Silicon Dioxide. Tablet Coating: Hydroxypropylmethylcellulose, Polydextrose, Talc, Medium Chain Triglycerides, Natural Source Colours (Calcium Carbonate, Iron Oxides). Refer to carton back for complete batch-specific formulation.",
    allergens: "Contains **Fish** (Bio-Marine Collagen) and **Soya**.",
    dietary: ["Gluten Free", "No Artificial Colours", "No Preservatives", "Gelatin Free", "Yeast Free", "Salt Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, pregnant, breast-feeding, have epilepsy, a thyroid condition, haemochromatosis, or food allergies. Always check the product carton for the latest batch ingredient specification. Store below 25°C in a dry place, out of sight and reach of children.",
    faqs: [
      {
        q: "What makes Platinum Radiance the premium tier in Perfectil®?",
        a: "It adds Vitabiotics' advanced Skin Time Defy™ complex — combining Bio-Marine Collagen, Pine Bark Extract, Lycopene, Green Tea, Blackcurrant Seed Oil, Alpha-Lipoic Acid and Co-Q10 alongside elevated Vitamin D3, C and E."
      },
      {
        q: "What pack sizes are available?",
        a: "Perfectil® Platinum Radiance is produced in 30-tablet (15-day) and 60-tablet (30-day) packs. Both follow the 2 tablets per day dosage."
      },
      {
        q: "Can I use it alongside my topical skincare routine?",
        a: "Absolutely. Perfectil® Platinum Radiance is specifically formulated to complement serums and creams by nourishing the skin from within."
      }
    ],
    compare: {
      col1: "30+ Nutrients",
      col2: "2 tablets / day",
      col3: "200 mg Bio-Marine",
      col4: "150 µg",
      col5: "100 µg",
      col6: "15 mg",
      col7: "12.5 µg (500 IU)",
      col8: "Pescatarian (Fish)",
      col9: "Advanced anti-ageing skin radiance & fine lines"
    }
  },

  /* ===================== WELLWOMAN RANGE (3) ===================== */
  {
    id: "wellwoman-original-tablets",
    name: "Wellwoman® Original",
    fullTitle: "Wellwoman® Original",
    range: "wellwoman",
    rangeLabel: "Wellwoman®",
    categoryTag: "Daily Women's Health",
    badge: "UK's No.1 for Women*",
    nutrientCount: "24 Nutrients",
    packSize: "30 Capsules",
    supply: "1 Month Supply",
    dosageShort: "1 capsule daily",
    format: "Easy-Swallow Capsules",
    image: "assets/images/products/wellwoman-original.png",
    sourceUrl: "https://www.vitabiotics.com/pages/womens-vitamins-wellwoman",
    tagline: "Complete 24-nutrient formula with Evening Primrose Oil & Starflower Oil for women's health & vitality.",
    summary:
      "Wellwoman® Original is the UK's No. 1 selling multivitamin developed specifically for women, providing 24 carefully balanced nutrients tailored to the demands of modern life. Combining Evening Primrose Oil and Starflower Oil with vitamins B6, B12, Magnesium, Iron and Folic Acid, it supports normal energy release, immune function, skin, hair, nails and monthly cycle regulation.",
    highlights: [
      { label: "Evening Primrose Oil", value: "100 mg", note: "Women's balance" },
      { label: "Starflower Oil", value: "100 mg", note: "GLA source" },
      { label: "Folic Acid", value: "400 µg", note: "200% NRV" },
      { label: "Magnesium", value: "100 mg", note: "Energy release" }
    ],
    keyBenefits: [
      {
        title: "Daily Energy Release & Vitality",
        text: "Vitamins B6, B12, Magnesium and Iron contribute to normal energy-yielding metabolism and the reduction of tiredness and fatigue."
      },
      {
        title: "Immune System Support",
        text: "Selenium, Zinc and Vitamins C and D contribute to the normal function of the immune system all year round."
      },
      {
        title: "Female Wellness Botanical Oils",
        text: "Includes pure Evening Primrose Oil (100 mg) and Starflower (Borage) Oil (100 mg), plus Vitamin B6 which contributes to the regulation of hormonal activity."
      },
      {
        title: "Skin, Hair & Nail Nutrition",
        text: "Biotin, Niacin, Zinc and Riboflavin help maintain normal skin, hair and nails as part of a comprehensive daily one-a-day capsule."
      }
    ],
    directions: {
      dosage: "One capsule per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other general multivitamins — no need to take an additional multivitamin alongside Wellwoman® Original."
    },
    nutritionServing: "Average per capsule",
    nutrition: [
      { nutrient: "Evening Primrose Oil", amount: "100 mg", nrv: "—" },
      { nutrient: "Starflower Oil", amount: "100 mg", nrv: "—" },
      { nutrient: "Vitamin D (as D3 200 IU)", amount: "5 µg", nrv: "100%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "20 mg α-TE", nrv: "167%" },
      { nutrient: "Vitamin K", amount: "90 µg", nrv: "120%" },
      { nutrient: "Vitamin C", amount: "60 mg", nrv: "75%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "10 mg", nrv: "909%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "5 mg", nrv: "357%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "20 mg NE", nrv: "125%" },
      { nutrient: "Vitamin B6", amount: "10 mg", nrv: "714%" },
      { nutrient: "Folic Acid", amount: "400 µg", nrv: "200%" },
      { nutrient: "Vitamin B12", amount: "2 µg", nrv: "80%" },
      { nutrient: "Biotin", amount: "50 µg", nrv: "100%" },
      { nutrient: "Pantothenic Acid", amount: "6 mg", nrv: "100%" },
      { nutrient: "Magnesium", amount: "100 mg", nrv: "27%" },
      { nutrient: "Iron", amount: "12 mg", nrv: "86%" },
      { nutrient: "Zinc", amount: "12 mg", nrv: "120%" },
      { nutrient: "Copper", amount: "1500 µg", nrv: "150%" },
      { nutrient: "Manganese", amount: "2.5 mg", nrv: "125%" },
      { nutrient: "Selenium", amount: "100 µg", nrv: "182%" },
      { nutrient: "Chromium", amount: "50 µg", nrv: "125%" },
      { nutrient: "P.A.B.A.", amount: "30 mg", nrv: "—" },
      { nutrient: "Citrus Bioflavonoids", amount: "10 mg", nrv: "—" },
      { nutrient: "Betacarotene", amount: "2 mg", nrv: "—" }
    ],
    ingredients:
      "Capsule Shell: Pharmaceutical Grade Gelatin (Halal Bovine Source), Glycerin, Natural Source Colour (Iron Oxides), Orange Flavour. Active Ingredients: **Soya** Bean Oil, Magnesium Oxide, Evening Primrose Oil, Starflower Oil, Vitamin C (Ascorbic Acid), Vitamin E (DL-Alpha Tocopheryl Acetate), Niacin (as Nicotinamide), Ferrous Fumarate, Zinc Sulphate, Para Amino Benzoic Acid (P.A.B.A.), Lecithin (from **Soya**), Citrus Bioflavonoids, Thiamin (Vitamin B1 as Mononitrate), Vitamin B6 (as HCl), Pantothenic Acid (Calcium Salt), Manganese Sulphate, Betacarotene, Riboflavin (Vitamin B2), Copper Sulphate, Folic Acid (as Pteroylmonoglutamic Acid), Vitamin D3 (Cholecalciferol), Chromium Trichloride, Sodium Selenite, Vitamin K, Biotin, Vitamin B12 (Cyanocobalamin).",
    allergens: "Contains **Soya**. Capsule shell uses Halal Bovine Gelatin.",
    dietary: ["Halal Bovine Gelatin", "Gluten Free", "No Artificial Colours", "No Preservatives", "Yeast & Sugar Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, pregnant, breast-feeding, have epilepsy, a thyroid condition, haemochromatosis, or suffer from food allergies. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place.",
    faqs: [
      {
        q: "Who is Wellwoman® Original formulated for?",
        a: "It is designed for women of all adult ages seeking daily all-round support for energy, immunity, hormonal balance, skin, hair and nails in one convenient capsule."
      },
      {
        q: "Can I take Wellwoman® Original with Perfectil®?",
        a: "Because both are comprehensive multivitamin formulas, it is generally not recommended to take them simultaneously as nutrients may overlap. Choose the formula best suited to your primary goal."
      },
      {
        q: "Why does the pack say capsules?",
        a: "Wellwoman® Original is uniquely presented in soft easy-to-swallow capsules so it can hold pure Evening Primrose Oil and Starflower Oil effectively."
      }
    ],
    compare: {
      col1: "24 Nutrients",
      col2: "1 capsule / day",
      col3: "100 mg EPO + 100 mg Starflower",
      col4: "5 µg (200 IU)",
      col5: "2 µg",
      col6: "12 mg",
      col7: "100 µg",
      col8: "400 µg",
      col9: "Everyday women's vitality & cycle balance"
    }
  },
  {
    id: "wellwoman-50-tablets",
    name: "Wellwoman® 50+",
    fullTitle: "Wellwoman® 50+ Tablets",
    range: "wellwoman",
    rangeLabel: "Wellwoman®",
    categoryTag: "Women Aged 50+",
    badge: "26 Targeted Nutrients",
    nutrientCount: "26 Nutrients",
    packSize: "30 Tablets",
    supply: "1 Month Supply",
    dosageShort: "1 tablet daily",
    format: "Coated Tablets",
    image: "assets/images/products/wellwoman-50.png",
    sourceUrl: "https://www.vitabiotics.com/products/wellwoman-50-tablets",
    tagline: "Tailored nutritional support for active women aged 50 and above to maintain health & vitality.",
    summary:
      "Wellwoman® 50+ has been specifically formulated to safeguard the changing nutritional needs of women aged 50 and over. Featuring 26 targeted vitamins, minerals and specialist bio-active nutrients — including Lutein, Green Tea Extract, Alpha-Lipoic Acid, L-Carnitine, Co-Q10 and Phosphatidylcholine — it helps support heart, brain, vision, immune and energy health.",
    highlights: [
      { label: "Vitamin D3", value: "10 µg", note: "400 IU • 200% NRV" },
      { label: "Thiamin (B1)", value: "14 mg", note: "Heart function" },
      { label: "Green Tea Extract", value: "20 mg", note: "Antioxidant" },
      { label: "Lutein Esters", value: "2 mg", note: "Eye support" }
    ],
    keyBenefits: [
      {
        title: "Reduction of Tiredness & Fatigue",
        text: "Vitamin B6, Pantothenic Acid and Iron contribute to the reduction of tiredness and fatigue and normal energy release."
      },
      {
        title: "Heart, Brain & Vision Support",
        text: "Thiamin (Vit. B1) contributes to normal heart function, Zinc contributes to normal vision, and Folic Acid & B12 support normal psychological function."
      },
      {
        title: "Specialist 50+ Bio-Actives",
        text: "Includes Lutein Esters (2 mg), Alpha-Lipoic Acid (20 mg), Green Tea Extract (20 mg), L-Carnitine (10 mg), Phosphatidylcholine and Co-Q10."
      },
      {
        title: "Bone & Immune Defences",
        text: "Vitamin D3 (400 IU) contributes to the maintenance of normal bones, teeth and immune system function."
      }
    ],
    directions: {
      dosage: "One tablet per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other Wellwoman® or general multivitamins — no additional multivitamin is needed."
    },
    nutritionServing: "Average per tablet",
    nutrition: [
      { nutrient: "Lutein Esters", amount: "2 mg", nrv: "—" },
      { nutrient: "Green Tea Extract", amount: "20 mg", nrv: "—" },
      { nutrient: "Co-enzyme Q10", amount: "2 mg", nrv: "—" },
      { nutrient: "L-Carnitine", amount: "10 mg", nrv: "—" },
      { nutrient: "Alpha-Lipoic Acid (ALA)", amount: "20 mg", nrv: "—" },
      { nutrient: "Phosphatidylcholine", amount: "10 mg", nrv: "—" },
      { nutrient: "Citrus Bioflavonoids", amount: "10 mg", nrv: "—" },
      { nutrient: "Betacarotene", amount: "2 mg", nrv: "—" },
      { nutrient: "Vitamin D (as D3 400 IU)", amount: "10 µg", nrv: "200%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "15 mg α-TE", nrv: "125%" },
      { nutrient: "Vitamin C", amount: "60 mg", nrv: "75%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "14 mg", nrv: "1273%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "4 mg", nrv: "286%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "30 mg NE", nrv: "188%" },
      { nutrient: "Vitamin B6", amount: "10 mg", nrv: "714%" },
      { nutrient: "Folic Acid", amount: "400 µg", nrv: "200%" },
      { nutrient: "Vitamin B12", amount: "2.5 µg", nrv: "100%" },
      { nutrient: "Biotin", amount: "50 µg", nrv: "100%" },
      { nutrient: "Pantothenic Acid", amount: "6 mg", nrv: "100%" },
      { nutrient: "Magnesium", amount: "50 mg", nrv: "13%" },
      { nutrient: "Iron", amount: "10 mg", nrv: "71%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Copper", amount: "1000 µg", nrv: "100%" },
      { nutrient: "Manganese", amount: "0.5 mg", nrv: "25%" },
      { nutrient: "Selenium", amount: "25 µg", nrv: "45%" },
      { nutrient: "Chromium", amount: "40 µg", nrv: "100%" }
    ],
    ingredients:
      "Maltodextrin, Bulking Agent: Microcrystalline Cellulose, Magnesium Oxide, Vitamin C (Ascorbic Acid), Anti-Caking Agents: Stearic Acid, Silicon Dioxide & Magnesium Stearate, Tablet Coating (Hydroxypropylmethylcellulose, Polydextrose, Medium Chain Triglycerides, Glycerin, Colours: Calcium Carbonate, Copper Chlorophyllin [Natural Source]), Zinc Sulphate, Niacin (as Nicotinamide), Phosphatidylcholine (Lecithin, **Soya**), Ferrous Fumarate, Thiamin (Vitamin B1 as Mononitrate), Vitamin E (D-Alpha Tocopheryl Acid Succinate) (from **Soya**), Green Tea Extract, Alpha-Lipoic Acid, Citrus Bioflavonoids, Vitamin B6 (Pyridoxine HCl), L-Carnitine Tartrate, Betacarotene (Antioxidant: DL-Alpha Tocopherol), Lutein Esters, Pantothenic Acid (as Calcium Salt), Vitamin D3 (Cholecalciferol, Antioxidant: DL-Alpha Tocopherol), Riboflavin, Chromium Chloride, Copper Sulphate, Coenzyme Q10, Manganese Sulphate, Sodium Selenate, Folic Acid (as Pteroylmonoglutamic Acid), Biotin, Vitamin B12 (Cyanocobalamin).",
    allergens: "Contains **Soya** (Phosphatidylcholine & Vitamin E).",
    dietary: ["Suitable for Vegetarians", "Gluten Free", "No Preservatives", "Lactose Free", "Yeast Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, have epilepsy, a thyroid condition, haemochromatosis, or food allergies. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place.",
    faqs: [
      {
        q: "When should women switch from Wellwoman® Original to 50+?",
        a: "Wellwoman® 50+ is tailored specifically for women aged 50 and older, replacing Evening Primrose Oil with higher Vitamin D3 (400 IU), Lutein, Green Tea Extract, ALA and Co-Q10."
      },
      {
        q: "Is Wellwoman® 50+ suitable for vegetarians?",
        a: "Yes, Wellwoman® 50+ tablets are completely suitable for vegetarians and gluten-free."
      }
    ],
    compare: {
      col1: "26 Nutrients",
      col2: "1 tablet / day",
      col3: "Green Tea, Lutein, ALA, Co-Q10",
      col4: "10 µg (400 IU)",
      col5: "2.5 µg",
      col6: "10 mg",
      col7: "25 µg",
      col8: "400 µg",
      col9: "Vitality, heart, brain & vision aged 50+"
    }
  },
  {
    id: "wellwoman-70-tablets",
    name: "Wellwoman® 70+",
    fullTitle: "Wellwoman® 70+ Tablets",
    range: "wellwoman",
    rangeLabel: "Wellwoman®",
    categoryTag: "Women Aged 70+",
    badge: "Science of Healthy Ageing™",
    nutrientCount: "26 Nutrients",
    packSize: "30 Tablets",
    supply: "1 Month Supply",
    dosageShort: "1 tablet daily",
    format: "Coated Tablets",
    image: "assets/images/products/wellwoman-70.png",
    sourceUrl: "https://www.vitabiotics.com/products/wellwoman-70-tablets",
    tagline: "First-of-its-kind 26-nutrient formula supporting healthy ageing, cognitive function & vitality after 70.",
    summary:
      "Wellwoman® 70+ is the first nutritional supplement of its kind designed specifically for women aged 70 and over. It delivers a refined spectrum of 26 vitamins, trace elements and specialist nutrients — including doubled Vitamin D3 (20 µg / 800 IU), elevated Vitamin B12 (100 µg), Co-Q10 (10 mg), Selenium (120 µg), Lutein, ALA and Silicon — to support cognitive function, vision, bone strength and immunity.",
    highlights: [
      { label: "Vitamin D3", value: "20 µg", note: "800 IU • 400% NRV" },
      { label: "Vitamin B12", value: "100 µg", note: "4000% NRV" },
      { label: "Selenium", value: "120 µg", note: "218% NRV" },
      { label: "Co-Q10", value: "10 mg", note: "Cellular energy" }
    ],
    keyBenefits: [
      {
        title: "Normal Cognitive Function",
        text: "Iron (10 mg), Zinc (15 mg) and Iodine (150 µg) contribute to normal cognitive function, while Pantothenic Acid supports normal mental performance."
      },
      {
        title: "Healthy Bones & Immunity",
        text: "Provides a generous 20 µg (800 IU) Vitamin D3 alongside Vitamin C (80 mg) and Selenium (120 µg) to support immune function and bone maintenance."
      },
      {
        title: "Boosted B12 & Co-Q10",
        text: "Specifically elevated Vitamin B12 (100 µg) and Co-enzyme Q10 (10 mg) help address changing nutritional absorption and energy requirements after 70."
      },
      {
        title: "Vision & Antioxidant Protection",
        text: "Contains Lutein Esters (2 mg), Betacarotene, Alpha-Lipoic Acid (20 mg), Silicon (10 mg), Citrus Bioflavonoids and natural Vitamin E."
      }
    ],
    directions: {
      dosage: "One tablet per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other Wellwoman® or general multivitamins — no additional multivitamin is needed."
    },
    nutritionServing: "Average per tablet",
    nutrition: [
      { nutrient: "Vitamin D (as D3 800 IU)", amount: "20 µg", nrv: "400%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "12 mg α-TE", nrv: "100%" },
      { nutrient: "Vitamin C", amount: "80 mg", nrv: "100%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "14 mg", nrv: "1273%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "4 mg", nrv: "286%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "30 mg NE", nrv: "188%" },
      { nutrient: "Vitamin B6", amount: "10 mg", nrv: "714%" },
      { nutrient: "Folic Acid", amount: "200 µg", nrv: "100%" },
      { nutrient: "Vitamin B12", amount: "100 µg", nrv: "4000%" },
      { nutrient: "Biotin", amount: "50 µg", nrv: "100%" },
      { nutrient: "Pantothenic Acid", amount: "6 mg", nrv: "100%" },
      { nutrient: "Iron", amount: "10 mg", nrv: "71%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Copper", amount: "1000 µg", nrv: "100%" },
      { nutrient: "Manganese", amount: "0.5 mg", nrv: "25%" },
      { nutrient: "Selenium", amount: "120 µg", nrv: "218%" },
      { nutrient: "Chromium", amount: "75 µg", nrv: "188%" },
      { nutrient: "Iodine", amount: "150 µg", nrv: "100%" },
      { nutrient: "Co-enzyme Q10", amount: "10 mg", nrv: "—" },
      { nutrient: "Alpha-Lipoic Acid (ALA)", amount: "20 mg", nrv: "—" },
      { nutrient: "L-Carnitine", amount: "10 mg", nrv: "—" },
      { nutrient: "Phosphatidylcholine", amount: "7 mg", nrv: "—" },
      { nutrient: "Silicon", amount: "10 mg", nrv: "—" },
      { nutrient: "Citrus Bioflavonoids", amount: "10 mg", nrv: "—" },
      { nutrient: "Betacarotene", amount: "2 mg", nrv: "—" },
      { nutrient: "Lutein Esters", amount: "2 mg", nrv: "—" }
    ],
    ingredients:
      "Maltodextrin, Bulking Agent: Microcrystalline Cellulose, Vitamin C (Ascorbic Acid), Zinc Sulphate, Niacin (Nicotinamide), Ferrous Fumarate, Thiamin (Vitamin B1), Alpha-Lipoic Acid, Vitamin E (D-Alpha Tocopheryl Acid Succinate) (from **Soya**), Citrus Bioflavonoids, Vitamin B6, L-Carnitine Tartrate, Natural Mixed Carotenoids, Vitamin D3 (Cholecalciferol), Phosphatidylcholine (**Soya**), Lutein Esters, Co-Enzyme Q10, Pantothenic Acid, Riboflavin, Copper Sulphate, Manganese Sulphate, Chromium Trichloride, Sodium Selenate, Folic Acid, Potassium Iodide, Vitamin B12, Biotin, Silicon. Tablet Coating: Hydroxypropylmethylcellulose, Hydroxypropylcellulose, Polydextrose, Talc, Medium Chain Triglycerides, Natural Colours (Calcium Carbonate/Iron Oxide Yellow, Copper Chlorophyllin). Anti-Caking Agents: Stearic Acid, Magnesium Stearate & Silicon Dioxide.",
    allergens: "Contains **Soya**.",
    dietary: ["Suitable for Vegetarians", "Gluten Free", "No Artificial Preservatives", "Lactose Free", "Yeast Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, have epilepsy, a thyroid condition, haemochromatosis, or suffer from food allergies. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place.",
    faqs: [
      {
        q: "How is Wellwoman® 70+ different from Wellwoman® 50+?",
        a: "Wellwoman® 70+ doubles Vitamin D3 (20 µg / 800 IU vs 10 µg), greatly increases Vitamin B12 (100 µg vs 2.5 µg), boosts Co-Q10 (10 mg vs 2 mg) and Selenium (120 µg vs 25 µg), and adds Silicon & Iodine for healthy ageing."
      },
      {
        q: "Is it suitable for vegetarians?",
        a: "Yes, Wellwoman® 70+ is suitable for vegetarians and free from gluten, lactose and yeast."
      }
    ],
    compare: {
      col1: "26 Nutrients",
      col2: "1 tablet / day",
      col3: "Co-Q10 10 mg, Silicon, Lutein, ALA",
      col4: "20 µg (800 IU)",
      col5: "100 µg",
      col6: "10 mg",
      col7: "120 µg",
      col8: "200 µg",
      col9: "Healthy ageing, cognition & immunity 70+"
    }
  },

  /* ===================== WELLMAN RANGE (3) ===================== */
  {
    id: "wellman-original-tablets",
    name: "Wellman® Original",
    fullTitle: "Wellman® Original Tablets",
    range: "wellman",
    rangeLabel: "Wellman®",
    categoryTag: "Daily Men's Health",
    badge: "UK's No.1 for Men*",
    nutrientCount: "29 Nutrients",
    packSize: "30 Tablets",
    supply: "1 Month Supply",
    dosageShort: "1 tablet daily",
    format: "Coated Tablets",
    image: "assets/images/products/wellman-original.png",
    sourceUrl: "https://www.vitabiotics.com/pages/mens-vitamins-wellman",
    tagline: "Comprehensive 29-nutrient daily multivitamin with Siberian Ginseng & Co-Q10 for active men.",
    summary:
      "Wellman® Original is the UK's No. 1 men's multivitamin supplement — an advanced one-a-day tablet containing 29 essential micronutrients specifically formulated for the demands of a hectic lifestyle. Blending Siberian Ginseng, Co-enzyme Q10, L-Carnitine, L-Arginine, L-Methionine and comprehensive vitamins & minerals, it supports energy release, immunity, vitality and reproductive health.",
    highlights: [
      { label: "Siberian Ginseng", value: "20 mg", note: "Botanical extract" },
      { label: "L-Carnitine", value: "30 mg", note: "Active amino acid" },
      { label: "Selenium", value: "150 µg", note: "Immunity & fertility" },
      { label: "Zinc", value: "15 mg", note: "Testosterone levels" }
    ],
    keyBenefits: [
      {
        title: "Energy Release for Hectic Lifestyles",
        text: "Vitamins B6, B12, Copper and Iron contribute to normal energy release and help reduce tiredness and fatigue throughout demanding days."
      },
      {
        title: "Immune System Support",
        text: "Vitamins C, D (10 µg / 400 IU), Zinc and Selenium (150 µg) contribute to the normal function of the immune system."
      },
      {
        title: "Male Reproductive Health",
        text: "Zinc contributes to normal fertility and reproduction and the maintenance of normal testosterone levels in the blood; Selenium supports normal spermatogenesis."
      },
      {
        title: "Specialist Bio-Actives",
        text: "Enhanced with Siberian Ginseng Extract (20 mg), Co-enzyme Q10 (2 mg), L-Carnitine (30 mg), L-Arginine (20 mg) and L-Methionine (20 mg)."
      }
    ],
    directions: {
      dosage: "One tablet per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other Wellman® or standard multivitamin products — no need to take an additional multivitamin."
    },
    nutritionServing: "Average per tablet",
    nutrition: [
      { nutrient: "Vitamin A (2500 IU)", amount: "750 µg RE", nrv: "94%" },
      { nutrient: "Vitamin D (as D3 400 IU)", amount: "10 µg", nrv: "200%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "20 mg α-TE", nrv: "167%" },
      { nutrient: "Vitamin C", amount: "60 mg", nrv: "75%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "12 mg", nrv: "1091%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "5 mg", nrv: "357%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "20 mg NE", nrv: "125%" },
      { nutrient: "Vitamin B6", amount: "9 mg", nrv: "643%" },
      { nutrient: "Folic Acid", amount: "400 µg", nrv: "200%" },
      { nutrient: "Vitamin B12", amount: "9 µg", nrv: "360%" },
      { nutrient: "Biotin", amount: "50 µg", nrv: "100%" },
      { nutrient: "Pantothenic Acid", amount: "10 mg", nrv: "167%" },
      { nutrient: "Magnesium", amount: "50 mg", nrv: "13%" },
      { nutrient: "Iron", amount: "6 mg", nrv: "43%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Copper", amount: "1000 µg", nrv: "100%" },
      { nutrient: "Manganese", amount: "3 mg", nrv: "150%" },
      { nutrient: "Selenium", amount: "150 µg", nrv: "273%" },
      { nutrient: "Chromium", amount: "50 µg", nrv: "125%" },
      { nutrient: "Iodine", amount: "150 µg", nrv: "100%" },
      { nutrient: "Siberian Ginseng Extract", amount: "20 mg", nrv: "—" },
      { nutrient: "L-Carnitine", amount: "30 mg", nrv: "—" },
      { nutrient: "L-Arginine", amount: "20 mg", nrv: "—" },
      { nutrient: "L-Methionine", amount: "20 mg", nrv: "—" },
      { nutrient: "Co-enzyme Q10", amount: "2 mg", nrv: "—" },
      { nutrient: "Betacarotene", amount: "2 mg", nrv: "—" },
      { nutrient: "Citrus Bioflavonoids", amount: "10 mg", nrv: "—" },
      { nutrient: "P.A.B.A.", amount: "20 mg", nrv: "—" }
    ],
    ingredients:
      "Bulking Agents: Calcium Carbonate & Microcrystalline Cellulose, Magnesium Oxide, Vitamin C (Ascorbic Acid), L-Carnitine Tartrate, Niacin (as Nicotinamide), Vitamin E (D-Alpha Tocopheryl Acid Succinate) (from **Soya**), Zinc Sulphate, Tablet Coating (Hydroxypropylmethylcellulose, Polydextrose, Medium Chain Triglycerides, Purified Talc, Colours: Calcium Carbonate & Iron Oxides), Siberian Ginseng Extract, L-Arginine, L-Methionine, P.A.B.A., Ferrous Fumarate, Thiamin (Vitamin B1 as Mononitrate), Anti-Caking Agents: Silicon Dioxide, Stearic Acid & Magnesium Stearate, Pantothenic Acid (Calcium Salt), Citrus Bioflavonoids, Vitamin B6 (Pyridoxine HCl), Riboflavin, Betacarotene, Manganese Sulphate, Vitamin A, Copper Sulphate, Co-enzyme Q10, Folic Acid, Potassium Iodide, Sodium Selenate, Chromium Trichloride, Vitamin D3 (Cholecalciferol), Biotin, Vitamin B12 (Cyanocobalamin).",
    allergens: "Contains **Soya**.",
    dietary: ["Suitable for Vegetarians", "Gluten Free", "No Artificial Colours", "No Preservatives", "Yeast Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, have epilepsy, a thyroid condition, haemochromatosis, or suffer from food allergies. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place.",
    faqs: [
      {
        q: "Can Wellman® Original be taken every day long-term?",
        a: "Yes. Wellman® Original is formulated with balanced daily levels suitable for ongoing use with your main meal."
      },
      {
        q: "Is Wellman® Original suitable for vegetarians?",
        a: "Yes, it is suitable for vegetarians and free from gluten, yeast, artificial colours and preservatives."
      }
    ],
    compare: {
      col1: "29 Nutrients",
      col2: "1 tablet / day",
      col3: "Siberian Ginseng, L-Carnitine, L-Arginine",
      col4: "10 µg (400 IU)",
      col5: "9 µg",
      col6: "150 µg",
      col7: "15 mg",
      col8: "—",
      col9: "Active men's daily energy, vitality & immunity"
    }
  },
  {
    id: "wellman-50-tablets",
    name: "Wellman® 50+",
    fullTitle: "Wellman® 50+ Tablets",
    range: "wellman",
    rangeLabel: "Wellman®",
    categoryTag: "Men Aged 50+",
    badge: "Over 30 Nutrients",
    nutrientCount: "30+ Nutrients",
    packSize: "30 Tablets",
    supply: "1 Month Supply",
    dosageShort: "1 tablet daily",
    format: "Coated Tablets",
    image: "assets/images/products/wellman-50.png",
    sourceUrl: "https://www.vitabiotics.com/products/wellman-50-tablets",
    tagline: "Over 30 advanced nutrients specially formulated to maintain health & vitality for men aged 50+.",
    summary:
      "Wellman® 50+ has been specifically developed to help maintain the health and vitality of men aged 50 and above. Containing over 30 carefully balanced vitamins, minerals and specialist bio-active elements — including Siberian Ginseng, Co-Q10, L-Glutathione, Lutein Esters, Phosphatidylcholine and elevated Vitamin D3 (15 µg / 600 IU) — it supports active energy, heart, vision, immunity and testosterone balance.",
    highlights: [
      { label: "Vitamin D3", value: "15 µg", note: "600 IU • 300% NRV" },
      { label: "Siberian Ginseng", value: "20 mg", note: "Vitality support" },
      { label: "Niacin (B3)", value: "36 mg", note: "225% NRV" },
      { label: "L-Glutathione", value: "5 mg", note: "Antioxidant" }
    ],
    keyBenefits: [
      {
        title: "Reduction of Tiredness & Fatigue",
        text: "Iron, Vitamin B6, Pantothenic Acid and B12 contribute to normal energy release and the reduction of tiredness and fatigue."
      },
      {
        title: "Heart, Muscle & Bone Support",
        text: "Thiamin (14 mg) contributes to normal heart function, while Vitamin D3 (600 IU) supports normal muscle function, bone maintenance and immune defences."
      },
      {
        title: "Vision & Male Vitality",
        text: "Zinc (15 mg) contributes to the maintenance of normal vision and normal testosterone levels in the blood, alongside Lutein Esters (2 mg)."
      },
      {
        title: "Over 30 Specialist Nutrients",
        text: "Includes Siberian Ginseng, Co-Q10, L-Arginine, L-Methionine, L-Carnitine, L-Glutathione, Silicon, P.A.B.A. and Phosphatidylcholine."
      }
    ],
    directions: {
      dosage: "One tablet per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other Wellman® or general multivitamins — no additional multivitamin is required."
    },
    nutritionServing: "Average per tablet",
    nutrition: [
      { nutrient: "Vitamin A", amount: "800 µg RE", nrv: "100%" },
      { nutrient: "Vitamin D (as D3 600 IU)", amount: "15 µg", nrv: "300%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "12 mg α-TE", nrv: "100%" },
      { nutrient: "Vitamin C", amount: "80 mg", nrv: "100%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "14 mg", nrv: "1273%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "4 mg", nrv: "286%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "36 mg NE", nrv: "225%" },
      { nutrient: "Vitamin B6", amount: "9 mg", nrv: "643%" },
      { nutrient: "Folic Acid", amount: "200 µg", nrv: "100%" },
      { nutrient: "Pantothenic Acid", amount: "10 mg", nrv: "167%" },
      { nutrient: "Biotin", amount: "50 µg", nrv: "100%" },
      { nutrient: "Iron", amount: "6 mg", nrv: "43%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Copper", amount: "1000 µg", nrv: "100%" },
      { nutrient: "Manganese", amount: "0.5 mg", nrv: "25%" },
      { nutrient: "Selenium", amount: "55 µg", nrv: "100%" },
      { nutrient: "Chromium", amount: "75 µg", nrv: "188%" },
      { nutrient: "Iodine", amount: "150 µg", nrv: "100%" },
      { nutrient: "Siberian Ginseng Extract (equiv.)", amount: "20 mg", nrv: "—" },
      { nutrient: "L-Arginine", amount: "20 mg", nrv: "—" },
      { nutrient: "L-Methionine", amount: "20 mg", nrv: "—" },
      { nutrient: "L-Carnitine", amount: "10 mg", nrv: "—" },
      { nutrient: "Citrus Bioflavonoids", amount: "10 mg", nrv: "—" },
      { nutrient: "Phosphatidylcholine", amount: "10 mg", nrv: "—" },
      { nutrient: "Silicon", amount: "10 mg", nrv: "—" },
      { nutrient: "P.A.B.A.", amount: "10 mg", nrv: "—" },
      { nutrient: "L-Glutathione", amount: "5 mg", nrv: "—" },
      { nutrient: "Co-enzyme Q10", amount: "2 mg", nrv: "—" },
      { nutrient: "Lutein Esters", amount: "2 mg", nrv: "—" },
      { nutrient: "Betacarotene", amount: "2 mg", nrv: "—" }
    ],
    ingredients:
      "Maltodextrin, Bulking Agent: Microcrystalline Cellulose, Vitamin C (Ascorbic Acid), Niacin (Nicotinamide), Zinc Sulphate, Vitamin E (D-Alpha Tocopheryl Acid Succinate) (from **Soya**), L-Arginine, L-Methionine, Thiamin (Vitamin B1), Ferrous Fumarate, Siberian Ginseng Extract, Citrus Bioflavonoids, Phosphatidylcholine (**Soya**), Silicon, P.A.B.A., L-Carnitine Tartrate, Pantothenic Acid, Vitamin B6, L-Glutathione, Riboflavin, Betacarotene, Lutein Esters, Co-enzyme Q10, Copper Sulphate, Vitamin A, Vitamin D3 (Cholecalciferol), Manganese Sulphate, Chromium Chloride, Folic Acid, Potassium Iodide, Sodium Selenate, Biotin, Vitamin B12. Refer to carton back for exact batch excipient & coating listing.",
    allergens: "Contains **Soya** (Phosphatidylcholine & Vitamin E). Produced in a facility that may handle nuts.",
    dietary: ["Suitable for Vegetarians", "Gluten Free", "No Artificial Colours", "No Preservatives", "Yeast Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, have epilepsy, a thyroid condition, haemochromatosis, or food allergies. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place.",
    faqs: [
      {
        q: "How does Wellman® 50+ differ from Wellman® Original?",
        a: "Wellman® 50+ increases Vitamin D3 (15 µg vs 10 µg), Vitamin C (80 mg vs 60 mg), Niacin (36 mg vs 20 mg) and Chromium (75 µg vs 50 µg), and introduces L-Glutathione, Lutein Esters, Phosphatidylcholine and Silicon."
      },
      {
        q: "Can men under 50 take Wellman® 50+?",
        a: "Men under 50 are generally best served by Wellman® Original, while Wellman® 50+ is tailored specifically for nutritional needs from age 50 onwards."
      }
    ],
    compare: {
      col1: "30+ Nutrients",
      col2: "1 tablet / day",
      col3: "Siberian Ginseng, L-Glutathione, Lutein",
      col4: "15 µg (600 IU)",
      col5: "Standard NRV*",
      col6: "55 µg",
      col7: "15 mg",
      col8: "—",
      col9: "Vitality, heart, vision & immunity aged 50+"
    }
  },
  {
    id: "wellman-70-tablets",
    name: "Wellman® 70+",
    fullTitle: "Wellman® 70+ Tablets",
    range: "wellman",
    rangeLabel: "Wellman®",
    categoryTag: "Men Aged 70+",
    badge: "Science of Healthy Ageing™",
    nutrientCount: "30 Nutrients",
    packSize: "30 Tablets",
    supply: "1 Month Supply",
    dosageShort: "1 tablet daily",
    format: "Coated Tablets",
    image: "assets/images/products/wellman-70.png",
    sourceUrl: "https://www.vitabiotics.com/products/wellman-70-tablets",
    tagline: "Specialist 30-nutrient formula supporting vision, immune & cognitive function for men aged 70+.",
    summary:
      "Wellman® 70+ is the first comprehensive nutritional supplement formulated specifically for men aged 70 and over. Featuring 30 vitamins, trace elements and specialist botanical extracts — including Pumpkin Seed Extract (100 mg equiv.), Siberian Ginseng (20 mg equiv.), Co-enzyme Q10 (10 mg), Vitamin D3 (20 µg / 800 IU) and Vitamin B12 (100 µg) — it supports vision, immune defences, cognitive function and everyday vitality.",
    highlights: [
      { label: "Vitamin D3", value: "20 µg", note: "800 IU • 400% NRV" },
      { label: "Vitamin B12", value: "100 µg", note: "4000% NRV" },
      { label: "Pumpkin Seed", value: "100 mg", note: "Men's support" },
      { label: "Co-Q10", value: "10 mg", note: "Cellular energy" }
    ],
    keyBenefits: [
      {
        title: "Vision, Immune & Cognitive Support",
        text: "Zinc (15 mg) contributes to normal vision, immune function and normal cognitive function, supported by Vitamin A, Vitamin C (80 mg) and Iodine."
      },
      {
        title: "Male Wellbeing Botanicals",
        text: "Combines Pumpkin Seed Extract (100 mg equivalent) with Siberian Ginseng Extract (20 mg equivalent) tailored for men in their 70s and beyond."
      },
      {
        title: "Healthy Ageing Micronutrient Levels",
        text: "Provides boosted Vitamin D3 (20 µg / 800 IU) for bones and muscles, Vitamin B12 (100 µg) for energy and red blood cell formation, and Co-Q10 (10 mg)."
      },
      {
        title: "Antioxidant & Eye Complex",
        text: "Includes Lutein & Zeaxanthin Esters, Alpha-Lipoic Acid, L-Glutathione, Citrus Bioflavonoids, Betacarotene and natural source Vitamin E."
      }
    ],
    directions: {
      dosage: "One tablet per day with your main meal.",
      method: "Swallow with water or a cold drink. Not to be chewed.",
      timing: "Must only be taken on a full stomach.",
      notes: "Do not exceed the recommended intake. Replaces other Wellman® or general multivitamins — no additional multivitamin is needed."
    },
    nutritionServing: "Average per tablet",
    nutrition: [
      { nutrient: "Vitamin D (as D3 800 IU)", amount: "20 µg", nrv: "400%" },
      { nutrient: "Vitamin E (Natural Source)", amount: "12 mg α-TE", nrv: "100%" },
      { nutrient: "Vitamin C", amount: "80 mg", nrv: "100%" },
      { nutrient: "Thiamin (Vitamin B1)", amount: "14 mg", nrv: "1273%" },
      { nutrient: "Riboflavin (Vitamin B2)", amount: "4 mg", nrv: "286%" },
      { nutrient: "Niacin (Vitamin B3)", amount: "36 mg NE", nrv: "225%" },
      { nutrient: "Vitamin B6", amount: "10 mg", nrv: "714%" },
      { nutrient: "Folic Acid", amount: "200 µg", nrv: "100%" },
      { nutrient: "Vitamin B12", amount: "100 µg", nrv: "4000%" },
      { nutrient: "Biotin", amount: "50 µg", nrv: "100%" },
      { nutrient: "Pantothenic Acid", amount: "10 mg", nrv: "167%" },
      { nutrient: "Iron", amount: "6 mg", nrv: "43%" },
      { nutrient: "Zinc", amount: "15 mg", nrv: "150%" },
      { nutrient: "Copper", amount: "1000 µg", nrv: "100%" },
      { nutrient: "Manganese", amount: "0.5 mg", nrv: "25%" },
      { nutrient: "Selenium", amount: "55 µg", nrv: "100%" },
      { nutrient: "Chromium", amount: "75 µg", nrv: "188%" },
      { nutrient: "Iodine", amount: "150 µg", nrv: "100%" },
      { nutrient: "Pumpkin Seed Extract (equiv.)", amount: "100 mg", nrv: "—" },
      { nutrient: "Siberian Ginseng Extract (equiv.)", amount: "20 mg", nrv: "—" },
      { nutrient: "Co-enzyme Q10", amount: "10 mg", nrv: "—" },
      { nutrient: "Alpha-Lipoic Acid", amount: "20 mg", nrv: "—" },
      { nutrient: "Citrus Bioflavonoids", amount: "10 mg", nrv: "—" },
      { nutrient: "L-Glutathione", amount: "5 mg", nrv: "—" },
      { nutrient: "Lutein & Zeaxanthin Esters", amount: "Included", nrv: "—" },
      { nutrient: "Phosphatidylcholine", amount: "Included", nrv: "—" }
    ],
    ingredients:
      "Maltodextrin, Microcrystalline Cellulose, Vitamin C (Ascorbic Acid), Niacin (as Nicotinamide), Vitamin E (D-Alpha Tocopheryl Acid Succinate) (from **Soya**), Vitamin B6 (Pyridoxine HCl), Thiamin (Vitamin B1 as Mononitrate), Pantothenic Acid (as Calcium Salt), Riboflavin (Vitamin B2), Vitamin A & Betacarotene, Vitamin D3 (Cholecalciferol), Folic Acid (as Pteroylmonoglutamic Acid), Vitamin B12 (Cyanocobalamin), Biotin, Zinc Sulphate, Ferrous Fumarate, Copper Sulphate, Manganese Sulphate, Chromium Chloride, Potassium Iodide, Sodium Selenate, Siberian Ginseng Extract, Coenzyme Q10, Pumpkin Seed Extract, Alpha-Lipoic Acid, Citrus Bioflavonoids, L-Glutathione, Lutein & Zeaxanthin Esters, Phosphatidylcholine (from **Soya**). Tablet Coating: Hydroxypropylmethylcellulose, Hydroxypropylcellulose, Caprylic/Capric Triglyceride, Natural Colours (Iron Oxides, Calcium Carbonate). Anti-Caking Agents: Stearic Acid, Magnesium Stearate, Crosslinked Cellulose Gum.",
    allergens: "Contains **Soya** (Vitamin E & Phosphatidylcholine).",
    dietary: ["Suitable for Vegetarians", "Gluten Free", "No Artificial Colours", "No Preservatives", "Yeast Free"],
    precautions:
      "Food supplements must not replace a varied and balanced diet and a healthy lifestyle. Consult your doctor or pharmacist before using if you are under medical supervision, have epilepsy, a thyroid condition, haemochromatosis, or suffer from food allergies. Contains iron, which if taken in excess may be harmful to very young children. Store below 25°C in a dry place.",
    faqs: [
      {
        q: "What makes Wellman® 70+ unique compared to Wellman® 50+?",
        a: "Wellman® 70+ adds Pumpkin Seed Extract (100 mg equiv.), boosts Co-enzyme Q10 to 10 mg, increases Vitamin D3 to 20 µg (800 IU), and provides 100 µg Vitamin B12 specifically tailored for men aged 70+."
      },
      {
        q: "Is it easy to take?",
        a: "Yes — just one coated tablet per day swallowed with water during your main meal on a full stomach."
      }
    ],
    compare: {
      col1: "30 Nutrients",
      col2: "1 tablet / day",
      col3: "Pumpkin Seed 100 mg, Co-Q10 10 mg",
      col4: "20 µg (800 IU)",
      col5: "100 µg",
      col6: "55 µg",
      col7: "15 mg",
      col8: "100 mg equiv.",
      col9: "Healthy ageing, vision, immune & cognition 70+"
    }
  }
];

window.VITABIOTICS_COMPARE_SCHEMA = {
  perfectil: {
    label: "Perfectil® Range (3 Products)",
    rows: [
      { key: "col1", label: "Nutrient Count" },
      { key: "col2", label: "Daily Dosage" },
      { key: "col3", label: "Collagen Content" },
      { key: "col4", label: "Biotin (Skin & Hair)" },
      { key: "col5", label: "Selenium (Hair & Nails)" },
      { key: "col6", label: "Zinc" },
      { key: "col7", label: "Vitamin D3" },
      { key: "col8", label: "Dietary Suitability" },
      { key: "col9", label: "Best Suited For" }
    ]
  },
  wellwoman: {
    label: "Wellwoman® Range (3 Products)",
    rows: [
      { key: "col1", label: "Nutrient Count" },
      { key: "col2", label: "Daily Dosage" },
      { key: "col3", label: "Specialist Actives" },
      { key: "col4", label: "Vitamin D3" },
      { key: "col5", label: "Vitamin B12" },
      { key: "col6", label: "Iron" },
      { key: "col7", label: "Selenium" },
      { key: "col8", label: "Folic Acid" },
      { key: "col9", label: "Best Suited For" }
    ]
  },
  wellman: {
    label: "Wellman® Range (3 Products)",
    rows: [
      { key: "col1", label: "Nutrient Count" },
      { key: "col2", label: "Daily Dosage" },
      { key: "col3", label: "Specialist Actives" },
      { key: "col4", label: "Vitamin D3" },
      { key: "col5", label: "Vitamin B12" },
      { key: "col6", label: "Selenium" },
      { key: "col7", label: "Zinc" },
      { key: "col8", label: "Pumpkin Seed Extract" },
      { key: "col9", label: "Best Suited For" }
    ]
  }
};

window.VITABIOTICS_FAQS = [
  {
    q: "Who is the official authorised agent for Vitabiotics in Sri Lanka?",
    a: "SMM Halcyon (Pvt) Ltd, located at No 274 Thimbirigasyaya Road, Colombo 05, Sri Lanka, is the local authorised agent providing genuine UK-imported Vitabiotics formulations presented on this portal."
  },
  {
    q: "Can I purchase these products online?",
    a: "No. Adhering to the new NMRA (National Medicines Regulatory Authority) laws, we have discontinued online purchasing methods. The entire authorised range is available in pharmacies, chemists and leading supermarkets islandwide. If you have difficulty finding a product, contact us via WhatsApp on +94 70 500 8444 and our agents will help you find the nearest available outlet."
  },
  {
    q: "How can I verify that my Vitabiotics pack is an original?",
    a: "Always check for the originals before purchasing: confirm that tamper-evident security seals are intact on BOTH sides of the box, and look for the official Sinhala tag on the front of the product. If you are confused whether a product is original, send us a message or photo on WhatsApp (+94 70 500 8444) and our team will assist you."
  },
  {
    q: "Where can I buy the authorised Vitabiotics range in Sri Lanka?",
    a: "The full 9-product range featured on this portal is available in pharmacies, chemists and supermarkets islandwide. If it is difficult to find stock near you, contact SMM Halcyon (Pvt) Ltd via WhatsApp on +94 70 500 8444 and our agents will guide you to the nearest available outlet."
  },
  {
    q: "Which Vitabiotics products are featured on this Sri Lanka portal?",
    a: "This portal exclusively features 9 official formulations across 3 flagship ranges: Perfectil® (Original, Hair, Platinum Radiance), Wellwoman® (Original, 50+, 70+), and Wellman® (Original, 50+, 70+)."
  },
  {
    q: "Why should all Vitabiotics tablets and capsules be taken on a full stomach?",
    a: "Taking your supplement with your main meal (never on an empty stomach) improves absorption of fat-soluble vitamins and minerals and helps avoid mild stomach discomfort."
  },
  {
    q: "Do I need to take an additional multivitamin alongside these products?",
    a: "No. Every product in the Perfectil®, Wellwoman® and Wellman® ranges is a comprehensive multivitamin and mineral formulation designed to replace a standard daily multivitamin."
  },
  {
    q: "Can I take Perfectil® and Wellwoman® together?",
    a: "Both ranges provide comprehensive overlapping vitamins and minerals. It is recommended to select the one formulation that best matches your primary health or beauty goal, or consult your doctor or pharmacist."
  },
  {
    q: "How can pharmacies or healthcare professionals place trade enquiries in Sri Lanka?",
    a: "Pharmacies, hospitals and healthcare professionals can contact SMM Halcyon (Pvt) Ltd directly via WhatsApp on +94 70 500 8444, use the Trade Enquiry form on this site, or visit No 274 Thimbirigasyaya Road, Colombo 05."
  },
  {
    q: "Are these supplements suitable for vegetarians?",
    a: "Perfectil® Original, Wellwoman® 50+, Wellwoman® 70+, Wellman® Original, Wellman® 50+ and Wellman® 70+ are suitable for vegetarians. Perfectil® Hair and Perfectil® Platinum Radiance contain Marine Collagen (fish), and Wellwoman® Original uses a Halal bovine gelatin capsule shell."
  },
  {
    q: "Why do exact values sometimes say 'check pack label'?",
    a: "Vitabiotics continuously updates formulations in line with the latest nutritional science and regulatory standards. Always read the physical product carton before use for batch-specific nutritional and allergen details."
  }
];


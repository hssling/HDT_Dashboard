// HDT Dashboard Data - 11 Disease Portfolio

const diseases = [
    {
        name: "Leprosy",
        pathogen: "Mycobacterium leprae",
        type: "bacterial",
        cases: "125,000",
        targets: ["TNF", "IL6", "NFKB1"],
        drugs: ["Thalidomide", "Clofazimine"],
        pathway: "Inflammation",
        github: "Leprosy_drug_discovery"
    },
    {
        name: "Sepsis",
        pathogen: "Multiple pathogens",
        type: "bacterial",
        cases: ">500,000",
        targets: ["TNF", "IL6", "IL1B"],
        drugs: ["Hydrocortisone", "Vitamin C"],
        pathway: "Cytokine storm",
        github: "Sepsis_drug_discovery"
    },
    {
        name: "Dengue",
        pathogen: "Dengue virus (DENV)",
        type: "viral",
        cases: ">500,000",
        targets: ["VEGFA", "TNF", "IL6"],
        drugs: ["Celecoxib", "Doxycycline"],
        pathway: "Vascular leak",
        github: "Dengue_drug_discovery"
    },
    {
        name: "Typhoid",
        pathogen: "Salmonella typhi",
        type: "bacterial",
        cases: ">100,000",
        targets: ["TLR4", "IL6", "TNF"],
        drugs: ["Azithromycin", "Fluoroquinolones"],
        pathway: "Innate immunity",
        github: "Typhoid_drug_discovery"
    },
    {
        name: "Malaria",
        pathogen: "Plasmodium spp.",
        type: "parasitic",
        cases: "3,000,000",
        targets: ["ANGPT2", "TNF", "IL6"],
        drugs: ["Statins", "Artesunate"],
        pathway: "Endothelial",
        github: "Malaria_drug_discovery"
    },
    {
        name: "KFD",
        pathogen: "KFDV (Flavivirus)",
        type: "viral",
        cases: "~500",
        targets: ["ANGPT2", "VWF", "TNF"],
        drugs: ["Ribavirin", "Supportive"],
        pathway: "Hemorrhagic",
        github: "KFD_drug_discovery"
    },
    {
        name: "Scrub Typhus",
        pathogen: "Orientia tsutsugamushi",
        type: "bacterial",
        cases: ">100,000",
        targets: ["TNF", "IL6", "TLR2"],
        drugs: ["Doxycycline", "Azithromycin"],
        pathway: "Rickettsial",
        github: "ScrubTyphus_drug_discovery"
    },
    {
        name: "Leptospirosis",
        pathogen: "Leptospira spp.",
        type: "bacterial",
        cases: ">100,000",
        targets: ["TNF", "IL6", "ANGPT2"],
        drugs: ["Doxycycline", "Penicillin"],
        pathway: "Renal/Hepatic",
        github: "Leptospirosis_drug_discovery"
    },
    {
        name: "Chikungunya",
        pathogen: "Chikungunya virus",
        type: "viral",
        cases: ">100,000",
        targets: ["TNF", "IL6", "MMP1"],
        drugs: ["NSAIDs", "Methotrexate"],
        pathway: "Joint inflammation",
        github: "Chikungunya_drug_discovery"
    },
    {
        name: "Filariasis",
        pathogen: "Wuchereria bancrofti",
        type: "parasitic",
        cases: "15,000,000",
        targets: ["TGFB1", "TNF", "VEGFC"],
        drugs: ["Doxycycline", "Ivermectin"],
        pathway: "Fibrosis/Lymphatic",
        github: "Filariasis_drug_discovery"
    },
    {
        name: "Kala-azar",
        pathogen: "Leishmania donovani",
        type: "parasitic",
        cases: "~12,000",
        targets: ["TNF", "IFNG", "NOS2"],
        drugs: ["AmBisome", "IFN-gamma"],
        pathway: "Macrophage/Th1",
        github: "Kalaazar_drug_discovery"
    }
];

const commonTargets = [
    { target: "TNF", diseases: 11, pathway: "Inflammation", drugs: "Pentoxifylline, Thalidomide" },
    { target: "IL6", diseases: 10, pathway: "Inflammation", drugs: "Tocilizumab, Vitamin D" },
    { target: "ANGPT2", diseases: 5, pathway: "Endothelial", drugs: "Statins (indirect)" },
    { target: "NOS2", diseases: 4, pathway: "Macrophage", drugs: "L-Arginine, Statins" },
    { target: "IFNG", diseases: 4, pathway: "Th1 response", drugs: "IFN-gamma, Vitamin D" },
    { target: "TLR2/4", diseases: 4, pathway: "Innate immunity", drugs: "Vitamin D" },
    { target: "TGFB1", diseases: 3, pathway: "Fibrosis", drugs: "Pirfenidone" },
    { target: "MMP1", diseases: 2, pathway: "Matrix", drugs: "Doxycycline" }
];

const drugCandidates = [
    { name: "Doxycycline", diseases: 6, mechanism: "MMP inhibition, anti-inflammatory", cost: 50, nlem: true },
    { name: "Atorvastatin", diseases: 5, mechanism: "Anti-inflammatory, autophagy, endothelial", cost: 100, nlem: true },
    { name: "Metformin", diseases: 4, mechanism: "AMPK activation, autophagy enhancement", cost: 50, nlem: true },
    { name: "Vitamin D", diseases: 4, mechanism: "Immunomodulation, cathelicidin", cost: 50, nlem: true },
    { name: "Azithromycin", diseases: 3, mechanism: "Immunomodulatory, anti-inflammatory", cost: 100, nlem: true },
    { name: "N-Acetylcysteine", diseases: 3, mechanism: "Antioxidant, glutathione precursor", cost: 200, nlem: true },
    { name: "Verapamil", diseases: 2, mechanism: "Efflux inhibition, autophagy", cost: 100, nlem: true },
    { name: "Pentoxifylline", diseases: 2, mechanism: "Anti-TNF, rheological improvement", cost: 150, nlem: true }
];

const strategyMatrix = {
    diseases: ["Leprosy", "Sepsis", "Dengue", "Typhoid", "Malaria", "KFD", "Scrub", "Lepto", "Chik", "Filaria", "KA"],
    strategies: ["Anti-inflammatory", "Autophagy", "Endothelial", "Immunomod", "Antifibrotic"],
    data: [
        [1.0, 0.5, 0.3, 0.8, 0.2],
        [1.0, 0.4, 0.6, 0.5, 0.1],
        [0.8, 0.3, 0.9, 0.4, 0.1],
        [0.9, 0.3, 0.4, 0.7, 0.1],
        [0.7, 0.3, 0.9, 0.5, 0.1],
        [0.8, 0.2, 0.9, 0.4, 0.1],
        [0.9, 0.3, 0.7, 0.5, 0.1],
        [0.8, 0.3, 0.7, 0.4, 0.2],
        [0.9, 0.3, 0.4, 0.5, 0.3],
        [0.6, 0.4, 0.5, 0.5, 0.9],
        [0.5, 0.3, 0.3, 0.9, 0.2]
    ]
};

export interface UserProfile {
  name: string;
  level: number;
  avatar: string;
  totalCash: number;
  gamePoints: number;
}

export interface Factory {
  id: number;
  name: string;
  type: string;
  company: string;
  city: string;
  cityIcon: string;
  experience: number;
  employees: number;
  equipment: number;
  storageCapacity: number;
  equipmentWear: number;
  cash: number;
  revenue: number;
  profit: number;
  profitMSFO: number;
  profitMarginMSFO: number;
  assets: number;
  pastLosses: number;
  debt: number;
  effectiveness: number;
}

export interface Division {
  id: number;
  name: string;
  type: string;
  level: number;
  employees: number;
  requiredEmployees: number;
  equipment: number;
  output: number;
  quality: number;
  product: {
    name: string;
    icon: string;
  };
  rawMaterials: Array<{
    name: string;
    icon: string;
    quantity: number;
  }>;
  storage: {
    quantity: number;
    quality: number;
  };
  cost: number;
  salary: number;
  staffLoad: number;
  requiredQualification: number;
  currentQualification: number;
  training: {
    progress: number;
    cost: number;
  };
  equipmentWear: number;
}

export interface Product {
  id: number;
  name: string;
  icon: string;
}

export interface Supply {
  id: number;
  product: Product;
  required: number;
  inProgress: number;
  inStorage: number;
  storageAdded: number;
  quality: number;
  cost: number;
  purchaseAmount: number;
  total: number;
  hasSupplier: boolean;
}

export interface Sale {
  id: number;
  product: Product;
  productionCapacity: number;
  salesVolume: number;
  revenue: number;
  profit: number;
  inStorage: number;
  quality: number;
  cost: number;
  price: number;
}

export const mockUserProfile: UserProfile = {
  name: "Смирнов С.А.",
  level: 194,
  avatar: "👨‍💼",
  totalCash: 63524306,
  gamePoints: 3891,
};

export const mockFactory: Factory = {
  id: 639137,
  name: "ПРОДУКТОВЫЙ ХАБ",
  type: "Пищевая промышленность",
  company: "Bubašvabe",
  city: "Флоренция",
  cityIcon: "🇮🇹",
  experience: 2167,
  employees: 59500,
  equipment: 5950,
  storageCapacity: 32.75,
  equipmentWear: 45,
  cash: 63524306,
  revenue: 3763146520,
  profit: -4873736307,
  profitMSFO: 777170683,
  profitMarginMSFO: 2.21,
  assets: 35126262635,
  pastLosses: 4873736307,
  debt: 1853949824,
  effectiveness: 85,
};

export const mockDivisions: Division[] = [
  {
    id: 697937,
    name: "Разливочный цех #697937",
    type: "Разливочный цех",
    level: 15,
    employees: 4000,
    requiredEmployees: 4000,
    equipment: 400,
    output: 145315,
    quality: 15.64,
    product: {
      name: "Пиво",
      icon: "🍺",
    },
    rawMaterials: [
      { name: "Хмель", icon: "🌿", quantity: 7264 },
      { name: "Сахар", icon: "🧂", quantity: 3632 },
    ],
    storage: {
      quantity: 2953212,
      quality: 15.83,
    },
    cost: 273,
    salary: 81420000,
    staffLoad: 100,
    requiredQualification: 12.75,
    currentQualification: 12.51,
    training: {
      progress: 0,
      cost: 0,
    },
    equipmentWear: 45,
  },
  {
    id: 717135,
    name: "Разливочный цех #717135",
    type: "Разливочный цех",
    level: 20,
    employees: 5500,
    requiredEmployees: 5500,
    equipment: 550,
    output: 399043,
    quality: 16.22,
    product: {
      name: "Прохладительные напитки",
      icon: "🥤",
    },
    rawMaterials: [
      { name: "Сахар", icon: "🧂", quantity: 7976 },
      { name: "Стекло", icon: "🧪", quantity: 3988 },
      { name: "Бумага", icon: "📄", quantity: 15953 },
    ],
    storage: {
      quantity: 974874,
      quality: 16.22,
    },
    cost: 134,
    salary: 111952500,
    staffLoad: 100,
    requiredQualification: 12.78,
    currentQualification: 12.31,
    training: {
      progress: 0,
      cost: 0,
    },
    equipmentWear: 45,
  },
  {
    id: 693549,
    name: "Цех мясо-молочной продукции #693549",
    type: "Цех мясо-молочной продукции",
    level: 40,
    employees: 11500,
    requiredEmployees: 11500,
    equipment: 1150,
    output: 83471,
    quality: 15.52,
    product: {
      name: "Хлопья",
      icon: "🥣",
    },
    rawMaterials: [
      { name: "Молоко", icon: "🥛", quantity: 834637 },
      { name: "Хлопья", icon: "🌾", quantity: 4173 },
    ],
    storage: {
      quantity: 2953212,
      quality: 15.52,
    },
    cost: 1527,
    salary: 234082500,
    staffLoad: 100,
    requiredQualification: 12.75,
    currentQualification: 12.44,
    training: {
      progress: 0,
      cost: 0,
    },
    equipmentWear: 45,
  },
];

export const mockSupplies: Supply[] = [
  {
    id: 1,
    product: { id: 1, name: "Мука", icon: "🌾" },
    required: 576613,
    inProgress: 0,
    inStorage: 2610679,
    storageAdded: 0,
    quality: 16.88,
    cost: 39.85,
    purchaseAmount: 0,
    total: 0,
    hasSupplier: false,
  },
  {
    id: 2,
    product: { id: 2, name: "Сахар", icon: "🧂" },
    required: 55835,
    inProgress: 0,
    inStorage: 90000,
    storageAdded: 0,
    quality: 16.55,
    cost: 53.59,
    purchaseAmount: 0,
    total: 0,
    hasSupplier: false,
  },
  {
    id: 3,
    product: { id: 3, name: "Картофель", icon: "🥔" },
    required: 558683,
    inProgress: 558704,
    inStorage: 1117342,
    storageAdded: 558704,
    quality: 16.72,
    cost: 53.98,
    purchaseAmount: 558704,
    total: 30210801,
    hasSupplier: true,
  },
  {
    id: 4,
    product: { id: 4, name: "Молоко", icon: "🥛" },
    required: 9397537,
    inProgress: 8333173,
    inStorage: 23546198,
    storageAdded: 1202440,
    quality: 17.16,
    cost: 74.08,
    purchaseAmount: 11777141,
    total: 893131288,
    hasSupplier: true,
  },
  {
    id: 5,
    product: { id: 5, name: "Мясо", icon: "🥩" },
    required: 576613,
    inProgress: 578200,
    inStorage: 1151636,
    storageAdded: 578200,
    quality: 17.03,
    cost: 374,
    purchaseAmount: 578200,
    total: 216331275,
    hasSupplier: true,
  },
  {
    id: 6,
    product: { id: 6, name: "Морковь", icon: "🥕" },
    required: 1117366,
    inProgress: 730283,
    inStorage: 2964968,
    storageAdded: 0,
    quality: 20.32,
    cost: 58.6,
    purchaseAmount: 1117410,
    total: 67044600,
    hasSupplier: true,
  },
  {
    id: 7,
    product: { id: 7, name: "Свекла", icon: "🧅" },
    required: 5593396,
    inProgress: 0,
    inStorage: 3222445,
    storageAdded: 0,
    quality: 16.55,
    cost: 19.03,
    purchaseAmount: 0,
    total: 0,
    hasSupplier: false,
  },
  {
    id: 8,
    product: { id: 8, name: "Бумага", icon: "📄" },
    required: 70472,
    inProgress: 1,
    inStorage: 256767,
    storageAdded: 0,
    quality: 17.67,
    cost: 660,
    purchaseAmount: 1,
    total: 660,
    hasSupplier: true,
  },
];

export const mockSales: Sale[] = [
  {
    id: 1,
    product: { id: 1, name: "Детская смесь", icon: "🍼" },
    productionCapacity: 127137,
    salesVolume: 101439888,
    revenue: 355983600,
    profit: 101439888,
    inStorage: 7,
    quality: 17.24,
    cost: 2007,
    price: 2800,
  },
  {
    id: 2,
    product: { id: 2, name: "Йогурт", icon: "🥤" },
    productionCapacity: 3078444,
    salesVolume: 94474360,
    revenue: 600296590,
    profit: 94474360,
    inStorage: 7,
    quality: 17.76,
    cost: 164,
    price: 195,
  },
  {
    id: 3,
    product: { id: 3, name: "Колбаса", icon: "🌭" },
    productionCapacity: 351965,
    salesVolume: 138507202,
    revenue: 454034852,
    profit: 138507202,
    inStorage: 656507,
    quality: 16.46,
    cost: 897,
    price: 1290,
  },
  {
    id: 4,
    product: { id: 4, name: "Масло", icon: "🧈" },
    productionCapacity: 542068,
    salesVolume: 94710242,
    revenue: 319820120,
    profit: 94710242,
    inStorage: 1977025,
    quality: 16.54,
    cost: 415,
    price: 590,
  },
  {
    id: 5,
    product: { id: 5, name: "Мука", icon: "🌾" },
    productionCapacity: 3428468,
    salesVolume: 34835273,
    revenue: 171423400,
    profit: 34835273,
    inStorage: 2610679,
    quality: 16.88,
    cost: 39.85,
    price: 50,
  },
  {
    id: 6,
    product: { id: 6, name: "Пиво", icon: "🍺" },
    productionCapacity: 1185922,
    salesVolume: 79998998,
    revenue: 403213480,
    profit: 79998998,
    inStorage: 2953212,
    quality: 15.83,
    cost: 273,
    price: 340,
  },
  {
    id: 7,
    product: { id: 7, name: "Прохладительные напитки", icon: "🥤" },
    productionCapacity: 3063591,
    salesVolume: 110484149,
    revenue: 520810468,
    profit: 110484149,
    inStorage: 974874,
    quality: 16.22,
    cost: 134,
    price: 170,
  },
  {
    id: 8,
    product: { id: 8, name: "Сахар", icon: "🧂" },
    productionCapacity: 5537646,
    salesVolume: 63191678,
    revenue: 359946993,
    profit: 63191678,
    inStorage: 90000,
    quality: 16.55,
    cost: 53.59,
    price: 65,
  },
  {
    id: 9,
    product: { id: 9, name: "Сыр", icon: "🧀" },
    productionCapacity: 135592,
    salesVolume: 62693972,
    revenue: 269828080,
    profit: 62693972,
    inStorage: 878801,
    quality: 15.52,
    cost: 1528,
    price: 1990,
  },
  {
    id: 10,
    product: { id: 10, name: "Корм", icon: "🥫" },
    productionCapacity: 1011462,
    salesVolume: 9257651,
    revenue: 308495913,
    profit: 9257651,
    inStorage: 3369133,
    quality: 17.26,
    cost: 296,
    price: 305,
  },
];

export interface Report {
  week: number;
  previousWeek: number;
  total: number;
}

export interface FinancialReport {
  name: string;
  week: number;
  weekChange: number;
  previousWeek: number;
  total: number;
  subItems?: FinancialReport[];
}

export const mockFinancialReports: FinancialReport[] = [
  {
    name: "Доходы",
    week: 3763146520,
    weekChange: 281921664,
    previousWeek: 3481224856,
    total: 886557741740,
    subItems: [
      {
        name: "Выручка от продажи товаров, услуг",
        week: 3763146520,
        weekChange: 281921664,
        previousWeek: 3481224856,
        total: 886125981740,
      },
      {
        name: "Прочие доходы",
        week: 0,
        weekChange: 0,
        previousWeek: 0,
        total: 431760000,
      },
    ],
  },
  {
    name: "Расходы",
    week: 4000481255,
    weekChange: 803022788,
    previousWeek: 3197458467,
    total: 703866028140,
    subItems: [
      {
        name: "Покупка сырья, товаров",
        week: 1889333763,
        weekChange: 580298263,
        previousWeek: 1309035501,
        total: 305384652840,
      },
      {
        name: "Электроэнергия",
        week: 306569086,
        weekChange: 12310408,
        previousWeek: 294258678,
        total: 53262497940,
      },
      {
        name: "Транспортные расходы",
        week: 301289482,
        weekChange: 210396547,
        previousWeek: 90892935,
        total: 20301474840,
      },
      {
        name: "Таможенные платежи",
        week: 0,
        weekChange: 0,
        previousWeek: 0,
        total: 535214140,
      },
      {
        name: "Расходы на персонал",
        week: 1215966965,
        weekChange: 0,
        previousWeek: 1215966965,
        total: 233111344740,
      },
      {
        name: "Административные расходы",
        week: 249266959,
        weekChange: 17571,
        previousWeek: 249249388,
        total: 48309861340,
      },
    ],
  },
];

export const mockAssetReports = {
  materialAssets: {
    week: 35126262635,
    weekChange: 5656197232,
    previousWeek: 29470065403,
    subItems: [
      {
        name: "Здания, сооружения",
        week: 8425200000,
        weekChange: 0,
        previousWeek: 8425200000,
      },
      {
        name: "Оборудование",
        week: 13825435842,
        weekChange: 4308142328,
        previousWeek: 9517293514,
      },
      {
        name: "Сырье, товары",
        week: 12875626793,
        weekChange: 1348054904,
        previousWeek: 11527571889,
      },
    ],
  },
  totalAssets: {
    week: 35126262635,
    weekChange: 5656197232,
    previousWeek: 29470065403,
  },
  debt: {
    week: 1853949824,
    weekChange: 5290242,
    previousWeek: 1848659582,
    subItems: [
      {
        name: "Задолженность перед персоналом",
        week: 1215966965,
        weekChange: 0,
        previousWeek: 1215966965,
      },
      {
        name: "Задолженность перед поставщиками",
        week: 599775639,
        weekChange: 43939594,
        previousWeek: 555836045,
      },
      {
        name: "Задолженность по налогам",
        week: 0,
        weekChange: -38649352,
        previousWeek: 38649352,
      },
      {
        name: "Задолженность по штрафам",
        week: 38207220,
        weekChange: 0,
        previousWeek: 38207220,
      },
    ],
  },
  totalDebt: {
    week: 1853949824,
    weekChange: 5290242,
    previousWeek: 1848659582,
  },
  netAssets: {
    week: 33272312811,
    weekChange: 5650906990,
    previousWeek: 27621405821,
  },
};

export const mockProductCosts = [
  {
    product: "Корм",
    division: "Мельничный цех #542816",
    produced: 1117368,
    quality: 17.26,
    cost: 294.57,
    totalCost: 329144235,
  },
  {
    product: "Мука",
    division: "Мельничный цех #642194",
    produced: 4245598,
    quality: 16.88,
    cost: 39.84,
    totalCost: 169165189,
  },
  {
    product: "Сыр",
    division: "Цех мясо-молочной продукции #693549",
    produced: 584100,
    quality: 15.52,
    cost: 1527.42,
    totalCost: 892162763,
  },
  {
    product: "Колбаса",
    division: "Цех мясо-молочной продукции #697597",
    produced: 576836,
    quality: 16.46,
    cost: 897.51,
    totalCost: 517713553,
  },
  {
    product: "Пиво",
    division: "Разливочный цех #697937",
    produced: 1013185,
    quality: 15.64,
    cost: 272.22,
    totalCost: 275804945,
  },
  {
    product: "Прохладительные напитки",
    division: "Разливочный цех #717135",
    produced: 2789069,
    quality: 16.22,
    cost: 134.09,
    totalCost: 373976921,
  },
  {
    product: "Масло",
    division: "",
    produced: 804933,
    quality: 16.05,
    cost: 416.24,
    totalCost: 335044091,
  },
  {
    product: "Йогурт",
    division: "Цех мясо-молочной продукции #740332",
    produced: 3078445,
    quality: 17.76,
    cost: 164.31,
    totalCost: 505822438,
  },
  {
    product: "Сахар",
    division: "Мельничный цех #748761",
    produced: 5593399,
    quality: 16.55,
    cost: 53.59,
    totalCost: 299743099,
  },
  {
    product: "Детская смесь",
    division: "Цех мясо-молочной продукции #946946",
    produced: 127137,
    quality: 17.24,
    cost: 2002.12,
    totalCost: 254544472,
  },
];

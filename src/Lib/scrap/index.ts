export const stylff = {
  id: "KpcjrrJrxQBNxSwkJhVpziL24t4aYrix",
  title: "How many questions are available here?",
  options: [
    {
      label: "One",
      value: "1748728711160",
      _id: "683b7b8f70022ccbbf16fe33",
    },
    {
      label: "Two",
      value: "1748728712394",
      _id: "683b7b8f70022ccbbf16fe34",
    },
    {
      label: "A little more than one",
      value: "1748728713768",
      _id: "683b7b8f70022ccbbf16fe35",
    },
  ],
  answer: ["lmao"],
  type: "single",
};
// interface for the above object
interface Question {
  id: string;
  title: string;
  options: { label: string; value: string; _id: string }[];
  answer: string[];
  type: "single" | "multiple";
}
const questions: Question[] = [
  {
    id: "KpcjrrJrxQBNxSwkJhVp1",
    title: "Which ancient civilization built the pyramids of Giza?",
    options: [
      {
        label: "Mesopotamians",
        value: "1748728711161",
        _id: "683b7b8f70022ccbbf16fe40",
      },
      {
        label: "Egyptians",
        value: "1748728711162",
        _id: "683b7b8f70022ccbbf16fe41",
      },
      {
        label: "Greeks",
        value: "1748728711163",
        _id: "683b7b8f70022ccbbf16fe42",
      },
      {
        label: "Romans",
        value: "1748728711164",
        _id: "683b7b8f70022ccbbf16fe43",
      },
    ],
    answer: ["1748728711162"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp2",
    title: "What is the main function of mitochondria in cells?",
    options: [
      {
        label: "Protein synthesis",
        value: "1748728711165",
        _id: "683b7b8f70022ccbbf16fe44",
      },
      {
        label: "Energy production",
        value: "1748728711166",
        _id: "683b7b8f70022ccbbf16fe45",
      },
      {
        label: "Cell division",
        value: "1748728711167",
        _id: "683b7b8f70022ccbbf16fe46",
      },
      {
        label: "Waste removal",
        value: "1748728711168",
        _id: "683b7b8f70022ccbbf16fe47",
      },
    ],
    answer: ["1748728711166"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp3",
    title: "Which of these are key principles of supply chain management?",
    options: [
      {
        label: "Inventory optimization",
        value: "1748728711169",
        _id: "683b7b8f70022ccbbf16fe48",
      },
      {
        label: "Demand forecasting",
        value: "1748728711170",
        _id: "683b7b8f70022ccbbf16fe49",
      },
      {
        label: "Supplier relationship",
        value: "1748728711171",
        _id: "683b7b8f70022ccbbf16fe50",
      },
      {
        label: "Logistics management",
        value: "1748728711172",
        _id: "683b7b8f70022ccbbf16fe51",
      },
    ],
    answer: [
      "1748728711169",
      "1748728711170",
      "1748728711171",
      "1748728711172",
    ],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp4",
    title: "Which continent is the Sahara Desert located in?",
    options: [
      {
        label: "Asia",
        value: "1748728711173",
        _id: "683b7b8f70022ccbbf16fe52",
      },
      {
        label: "Africa",
        value: "1748728711174",
        _id: "683b7b8f70022ccbbf16fe53",
      },
      {
        label: "South America",
        value: "1748728711175",
        _id: "683b7b8f70022ccbbf16fe54",
      },
      {
        label: "Australia",
        value: "1748728711176",
        _id: "683b7b8f70022ccbbf16fe55",
      },
    ],
    answer: ["1748728711174"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp5",
    title: "Who was the first President of the United States?",
    options: [
      {
        label: "Thomas Jefferson",
        value: "1748728711177",
        _id: "683b7b8f70022ccbbf16fe56",
      },
      {
        label: "John Adams",
        value: "1748728711178",
        _id: "683b7b8f70022ccbbf16fe57",
      },
      {
        label: "George Washington",
        value: "1748728711179",
        _id: "683b7b8f70022ccbbf16fe58",
      },
      {
        label: "Benjamin Franklin",
        value: "1748728711180",
        _id: "683b7b8f70022ccbbf16fe59",
      },
    ],
    answer: ["1748728711179"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp6",
    title: "Which of these are noble gases?",
    options: [
      {
        label: "Helium",
        value: "1748728711181",
        _id: "683b7b8f70022ccbbf16fe60",
      },
      {
        label: "Neon",
        value: "1748728711182",
        _id: "683b7b8f70022ccbbf16fe61",
      },
      {
        label: "Argon",
        value: "1748728711183",
        _id: "683b7b8f70022ccbbf16fe62",
      },
      {
        label: "Oxygen",
        value: "1748728711184",
        _id: "683b7b8f70022ccbbf16fe63",
      },
    ],
    answer: ["1748728711181", "1748728711182", "1748728711183"],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp7",
    title: "What is the capital of Brazil?",
    options: [
      {
        label: "Rio de Janeiro",
        value: "1748728711185",
        _id: "683b7b8f70022ccbbf16fe64",
      },
      {
        label: "São Paulo",
        value: "1748728711186",
        _id: "683b7b8f70022ccbbf16fe65",
      },
      {
        label: "Brasília",
        value: "1748728711187",
        _id: "683b7b8f70022ccbbf16fe66",
      },
      {
        label: "Salvador",
        value: "1748728711188",
        _id: "683b7b8f70022ccbbf16fe67",
      },
    ],
    answer: ["1748728711187"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp8",
    title: "Which financial statements are crucial for business analysis?",
    options: [
      {
        label: "Balance Sheet",
        value: "1748728711189",
        _id: "683b7b8f70022ccbbf16fe68",
      },
      {
        label: "Income Statement",
        value: "1748728711190",
        _id: "683b7b8f70022ccbbf16fe69",
      },
      {
        label: "Cash Flow Statement",
        value: "1748728711191",
        _id: "683b7b8f70022ccbbf16fe70",
      },
      {
        label: "Statement of Changes in Equity",
        value: "1748728711192",
        _id: "683b7b8f70022ccbbf16fe71",
      },
    ],
    answer: ["1748728711189", "1748728711190", "1748728711191"],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp9",
    title: "What is the largest planet in our solar system?",
    options: [
      {
        label: "Mars",
        value: "1748728711193",
        _id: "683b7b8f70022ccbbf16fe72",
      },
      {
        label: "Saturn",
        value: "1748728711194",
        _id: "683b7b8f70022ccbbf16fe73",
      },
      {
        label: "Jupiter",
        value: "1748728711195",
        _id: "683b7b8f70022ccbbf16fe74",
      },
      {
        label: "Neptune",
        value: "1748728711196",
        _id: "683b7b8f70022ccbbf16fe75",
      },
    ],
    answer: ["1748728711195"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp10",
    title: "Which empire was founded by Genghis Khan?",
    options: [
      {
        label: "Roman Empire",
        value: "1748728711197",
        _id: "683b7b8f70022ccbbf16fe76",
      },
      {
        label: "Mongol Empire",
        value: "1748728711198",
        _id: "683b7b8f70022ccbbf16fe77",
      },
      {
        label: "Persian Empire",
        value: "1748728711199",
        _id: "683b7b8f70022ccbbf16fe78",
      },
      {
        label: "Ottoman Empire",
        value: "1748728711200",
        _id: "683b7b8f70022ccbbf16fe79",
      },
    ],
    answer: ["1748728711198"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp11",
    title: "Which of these are renewable energy sources?",
    options: [
      {
        label: "Solar",
        value: "1748728711201",
        _id: "683b7b8f70022ccbbf16fe80",
      },
      {
        label: "Wind",
        value: "1748728711202",
        _id: "683b7b8f70022ccbbf16fe81",
      },
      {
        label: "Coal",
        value: "1748728711203",
        _id: "683b7b8f70022ccbbf16fe82",
      },
      {
        label: "Hydroelectric",
        value: "1748728711204",
        _id: "683b7b8f70022ccbbf16fe83",
      },
    ],
    answer: ["1748728711201", "1748728711202", "1748728711204"],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp12",
    title: "What is the currency of Japan?",
    options: [
      { label: "Won", value: "1748728711205", _id: "683b7b8f70022ccbbf16fe84" },
      {
        label: "Yuan",
        value: "1748728711206",
        _id: "683b7b8f70022ccbbf16fe85",
      },
      { label: "Yen", value: "1748728711207", _id: "683b7b8f70022ccbbf16fe86" },
      {
        label: "Ringgit",
        value: "1748728711208",
        _id: "683b7b8f70022ccbbf16fe87",
      },
    ],
    answer: ["1748728711207"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp13",
    title: "Which elements make up water?",
    options: [
      {
        label: "Hydrogen",
        value: "1748728711209",
        _id: "683b7b8f70022ccbbf16fe88",
      },
      {
        label: "Oxygen",
        value: "1748728711210",
        _id: "683b7b8f70022ccbbf16fe89",
      },
      {
        label: "Nitrogen",
        value: "1748728711211",
        _id: "683b7b8f70022ccbbf16fe90",
      },
      {
        label: "Carbon",
        value: "1748728711212",
        _id: "683b7b8f70022ccbbf16fe91",
      },
    ],
    answer: ["1748728711209", "1748728711210"],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp14",
    title: "Who painted the Mona Lisa?",
    options: [
      {
        label: "Vincent van Gogh",
        value: "1748728711213",
        _id: "683b7b8f70022ccbbf16fe92",
      },
      {
        label: "Leonardo da Vinci",
        value: "1748728711214",
        _id: "683b7b8f70022ccbbf16fe93",
      },
      {
        label: "Pablo Picasso",
        value: "1748728711215",
        _id: "683b7b8f70022ccbbf16fe94",
      },
      {
        label: "Michelangelo",
        value: "1748728711216",
        _id: "683b7b8f70022ccbbf16fe95",
      },
    ],
    answer: ["1748728711214"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp15",
    title: "Which countries are part of Scandinavia?",
    options: [
      {
        label: "Norway",
        value: "1748728711217",
        _id: "683b7b8f70022ccbbf16fe96",
      },
      {
        label: "Sweden",
        value: "1748728711218",
        _id: "683b7b8f70022ccbbf16fe97",
      },
      {
        label: "Denmark",
        value: "1748728711219",
        _id: "683b7b8f70022ccbbf16fe98",
      },
      {
        label: "Finland",
        value: "1748728711220",
        _id: "683b7b8f70022ccbbf16fe99",
      },
    ],
    answer: ["1748728711217", "1748728711218", "1748728711219"],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp16",
    title:
      "What is the process of converting light energy into chemical energy in plants called?",
    options: [
      {
        label: "Respiration",
        value: "1748728711221",
        _id: "683b7b8f70022ccbbf16fa00",
      },
      {
        label: "Photosynthesis",
        value: "1748728711222",
        _id: "683b7b8f70022ccbbf16fa01",
      },
      {
        label: "Fermentation",
        value: "1748728711223",
        _id: "683b7b8f70022ccbbf16fa02",
      },
      {
        label: "Decomposition",
        value: "1748728711224",
        _id: "683b7b8f70022ccbbf16fa03",
      },
    ],
    answer: ["1748728711222"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp17",
    title: "Which marketing strategies are commonly used in digital marketing?",
    options: [
      { label: "SEO", value: "1748728711225", _id: "683b7b8f70022ccbbf16fa04" },
      {
        label: "Social Media Marketing",
        value: "1748728711226",
        _id: "683b7b8f70022ccbbf16fa05",
      },
      {
        label: "Content Marketing",
        value: "1748728711227",
        _id: "683b7b8f70022ccbbf16fa06",
      },
      {
        label: "Email Marketing",
        value: "1748728711228",
        _id: "683b7b8f70022ccbbf16fa07",
      },
    ],
    answer: [
      "1748728711225",
      "1748728711226",
      "1748728711227",
      "1748728711228",
    ],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp18",
    title: "Which mountain range separates Europe from Asia?",
    options: [
      {
        label: "Alps",
        value: "1748728711229",
        _id: "683b7b8f70022ccbbf16fa08",
      },
      {
        label: "Himalayas",
        value: "1748728711230",
        _id: "683b7b8f70022ccbbf16fa09",
      },
      {
        label: "Ural Mountains",
        value: "1748728711231",
        _id: "683b7b8f70022ccbbf16fa10",
      },
      {
        label: "Andes",
        value: "1748728711232",
        _id: "683b7b8f70022ccbbf16fa11",
      },
    ],
    answer: ["1748728711231"],
    type: "single",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp19",
    title: "What were the major causes of World War I?",
    options: [
      {
        label: "Militarism",
        value: "1748728711233",
        _id: "683b7b8f70022ccbbf16fa12",
      },
      {
        label: "Alliances",
        value: "1748728711234",
        _id: "683b7b8f70022ccbbf16fa13",
      },
      {
        label: "Nationalism",
        value: "1748728711235",
        _id: "683b7b8f70022ccbbf16fa14",
      },
      {
        label: "Imperialism",
        value: "1748728711236",
        _id: "683b7b8f70022ccbbf16fa15",
      },
    ],
    answer: [
      "1748728711233",
      "1748728711234",
      "1748728711235",
      "1748728711236",
    ],
    type: "multiple",
  },
  {
    id: "KpcjrrJrxQBNxSwkJhVp20",
    title: "What is the speed of light in vacuum?",
    options: [
      {
        label: "299,792 kilometers per second",
        value: "1748728711237",
        _id: "683b7b8f70022ccbbf16fa16",
      },
      {
        label: "199,792 kilometers per second",
        value: "1748728711238",
        _id: "683b7b8f70022ccbbf16fa17",
      },
      {
        label: "399,792 kilometers per second",
        value: "1748728711239",
        _id: "683b7b8f70022ccbbf16fa18",
      },
      {
        label: "499,792 kilometers per second",
        value: "1748728711240",
        _id: "683b7b8f70022ccbbf16fa19",
      },
    ],
    answer: ["1748728711237"],
    type: "single",
  },
];

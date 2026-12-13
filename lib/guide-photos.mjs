/**
 * Self-hosted guide photos. Every file is a Wikimedia Commons photograph
 * under CC BY or CC BY-SA. Do not swap in Klook, stock, or AI images.
 */
export const TRIP_CARDS = [
  {
    id: "manila",
    place: "Manila",
    city: "Manila",
    line: "Fort Santiago, inside the walled city of Intramuros.",
    klookKey: "manila",
    photos: [
      {
        src: "/images/guides/manila-fort-santiago.webp",
        width: 1200,
        height: 800,
        alt: "The carved stone gate of Fort Santiago in Intramuros, Manila, with visitors standing at the arch",
        author: "Vyacheslav Argenberg",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Manila,_Fort_Santiago,_Walled_city_of_Intramuros,_Philippines.jpg",
        sourceName: "Wikimedia Commons",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      },
    ],
  },
  {
    id: "cebu",
    place: "Cebu",
    city: "Cebu",
    line: "Kawasan Falls, the canyon swim south of the city.",
    klookKey: "cebu",
    photos: [
      {
        src: "/images/guides/cebu-kawasan-falls.webp",
        width: 1000,
        height: 664,
        alt: "Turquoise water at the base of Kawasan Falls in Cebu, with two white cascades and bamboo rafts",
        author: "Andrewhaimerl",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Kawasan_Falls,_Cebu,_Philippines1.jpg",
        sourceName: "Wikimedia Commons",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      },
    ],
  },
  {
    id: "bohol",
    place: "Bohol",
    city: "Bohol",
    line: "The Chocolate Hills, and a Philippine tarsier in the forest.",
    klookKey: "bohol",
    photos: [
      {
        src: "/images/guides/bohol-chocolate-hills.webp",
        width: 1000,
        height: 666,
        alt: "The rounded grassy cones of the Chocolate Hills in Carmen, Bohol, under a bright sky",
        author: "Wolfgang Hägele",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Chocolate_Hills_Carmen_Bohol_2019.jpg",
        sourceName: "Wikimedia Commons",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      },
      {
        src: "/images/guides/bohol-philippine-tarsier.webp",
        width: 1000,
        height: 666,
        alt: "A Philippine tarsier with large eyes resting on a branch in Bohol",
        author: "Charles J. Sharp",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Philippine_tarsier_(Carlito_syrichta_fraterculus)_Bohol.jpg",
        sourceName: "Wikimedia Commons",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      },
    ],
  },
  {
    id: "iloilo",
    place: "Iloilo",
    city: "Iloilo",
    line: "Miag-ao Church, a UNESCO World Heritage site.",
    klookKey: "iloilo",
    photos: [
      {
        src: "/images/guides/iloilo-miagao-church.webp",
        width: 1200,
        height: 904,
        alt: "The carved stone facade and bell towers of Miag-ao Church in Iloilo",
        author: "Ralff Nestor Nacor",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Miagao_Church,_Iloilo,_Aug_2024_(1).jpg",
        sourceName: "Wikimedia Commons",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      },
    ],
  },
  {
    id: "bacolod",
    place: "Bacolod",
    city: "Bacolod",
    line: "The Ruins, the old mansion in Talisay.",
    klookKey: "bacolod",
    photos: [
      {
        src: "/images/guides/bacolod-the-ruins.webp",
        width: 1000,
        height: 776,
        alt: "The arched stone shell of The Ruins mansion in Talisay, near Bacolod",
        author: "Anna D. Cabrera",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Ruins_Mansion.jpg",
        sourceName: "Wikimedia Commons",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      },
    ],
  },
];

export const GUIDE_CARD_IDS = {
  "/blog/tagalog-phrases-for-tourists": ["manila"],
  "/blog/cebuano-phrases-for-cebu-trip": ["cebu", "bohol"],
  "/blog/ilonggo-phrases-iloilo-bacolod": ["iloilo", "bacolod"],
};

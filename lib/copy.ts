/**
 * Every translatable string.
 *
 * `Copy` is the contract — a key missing from either locale fails the build,
 * so the two versions cannot silently drift. Links, media paths and contact
 * details live in site.ts instead.
 */

export type Lang = "mn" | "en";

export const LANGS: readonly Lang[] = ["mn", "en"];

export interface Copy {
  nav: string[];

  header: {
    menu: string;
    close: string;
    book: string;
    dialogLabel: string;
    tagline: string;
  };

  hero: {
    /* One array item per masked line. */
    headline: string[];
    caption: string;
    imageAlt: string;
    scroll: string;
  };

  intro: {
    /* One long paragraph, as the reference sets it, then the figures. */
    body: string;
    facts: { value: string; label: string }[];
  };

  rooms: {
    heading: string;
    body: string;
    amenities: string[];
    imageAlt: string;
  };

  offer: {
    cards: { heading: string; body: string; imageAlt: string }[];
  };

  roomTypes: {
    eyebrow: string;
    heading: string;
    note: string;
    /* Same order as site.roomTypes. */
    items: { name: string; capacity: string }[];
    countLabel: string;
    viewAll: string;
  };

  /* The dedicated /rooms page — the full rate sheet, one entry per
     site.rooms, same order. */
  roomsPage: {
    eyebrow: string;
    heading: string;
    intro: string;
    back: string;
    priceLabel: string;
    pending: string;
    enquire: string;
    items: { name: string; capacity: string }[];
  };

  footer: {
    navLabel: string;
    roomsLabel: string;
    contactLabel: string;
    bookLabel: string;
    bookLine: string;
    allRooms: string;
    rights: string;
    place: string;
  };

  /* The dynamic /rooms/[slug] detail page. */
  roomDetail: {
    back: string;
    amenitiesLabel: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundCta: string;
  };

  place: {
    eyebrow: string;
    heading: string;
    body: string;
    link: string;
    imageAlts: [string, string];
  };

  location: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    imageAlt: string;
  };

  booking: {
    title: string;
    checkIn: string;
    checkOut: string;
    adults: string;
    children: string;
    note: string;
    submit: string;
    /* The site has no PMS behind it, so nothing here promises a confirmed
       booking — the form sends an enquiry. */
    disclaimer: string;
  };

  /* Shared contact wording. The standalone Contact section was removed once
     the footer covered it, so only what the footer and the burger overlay
     still use survives here. */
  contact: {
    phoneLabel: string;
    findUs: string;
    callCta: string;
    emailCta: string;
  };
}

/* ------------------------------------------------------------------ */
/*  Монгол                                                             */
/* ------------------------------------------------------------------ */

const mn: Copy = {
  nav: [
    "Нүүр",
    "Өрөөнүүд",
    "Тохижилт",
    "Ресторан ба супермаркет",
    "Байршил",
    "Холбоо барих",
  ],

  header: {
    menu: "Цэс",
    close: "Хаах",
    book: "Өрөө захиалах",
    dialogLabel: "Үндсэн цэс",
    tagline: "ЗОЧИД БУУДАЛ · ЧОЙБАЛСАН",
  },

  hero: {
    headline: ["Дорнодын зүрхэнд,", "2005 оноос хойш."],
    caption: "24 өрөө · Өглөөний цай багтсан · Дулаан граж",
    imageAlt: "Ольхон төвийн ногоон фасад, Чойбалсан",
    scroll: "Доош",
  },

  intro: {
    body: "Ольхон бол Дорнод аймгийн Чойбалсан хотод 2005 оноос ажиллаж байгаа зочид буудал. Гурван давхар барилгад 24 өрөө, өдөр шөнөгүй ажилладаг ресторан, супермаркет гурав нэг дор багтдаг. Аймгийн төвөөс гурван километр — урт замаас ирсэн хүн машинаа харуултай дулаан гражид тавиад, өглөөний цайгаа доод давхартаа уудаг.",
    facts: [
      { value: "24", label: "ӨРӨӨ" },
      { value: "49", label: "ОР" },
      { value: "24", label: "ЦАГИЙН РЕСТОРАН" },
      { value: "3", label: "КМ ТӨВӨӨС" },
    ],
  },

  rooms: {
    heading: "Аль өрөөнд ч ижил зүйл бэлэн байдаг.",
    body: "Хагас люкс, бүтэн люкс, гэр бүлийн — багтаамж нь өөр ч тохижилт нь адилхан. Ганцаараа ирсэн ажлын хүн ч, хүүхэдтэй гэр бүл ч ижил стандарттай өрөөнд буудаг. Өглөөний цай бүх өрөөний үнэд багтсан.",
    amenities: [
      "Wi-Fi интернэт",
      "Мини бар",
      "Агааржуулагч",
      "74 сувагтай кабелийн ТВ",
      "Тусдаа ариун цэврийн өрөө, шүршүүр",
      "Өглөөний цай багтсан",
    ],
    imageAlt: "Ольхон буудлын өрөө",
  },

  offer: {
    cards: [
      {
        heading: "Харуултай дулаан граж",
        body: "Дорнодын өвөл машинд амаргүй. Гражийг халаадаг, харуултай — шөнөжингөө гадаа зогсоох шаардлагагүй, өглөө нь хөдөлгүүр асдаг.",
        imageAlt: "Дулаан граж",
      },
      {
        heading: "Ресторан, супермаркет — нэг барилгад",
        body: "Ресторан өдөр шөнөгүй ажилладаг тул хэдэн цагт ирсэн ч хоол байна. Доод давхарт нь супермаркет — замд хэрэгтэй юмаа шөнө ч авах боломжтой. Хот руу гарах шаардлагагүй.",
        imageAlt: "Ресторан",
      },
    ],
  },

  roomTypes: {
    eyebrow: "ӨРӨӨНИЙ ТӨРӨЛ",
    heading: "Хорин дөрвөн өрөө, гурван төрөл.",
    note: "Өрөөний тоо аймгийн аялал жуулчлалын бүртгэлээс. Үнэ, багц захиалгын нөхцөлийг утсаар эсвэл и-мэйлээр хэлнэ.",
    items: [
      { name: "Нэг ортой люкс", capacity: "1 зочин" },
      { name: "Хоёр ортой люкс", capacity: "2 зочин" },
      { name: "Дөрвөн ортой стандарт", capacity: "4 зочин" },
    ],
    countLabel: "өрөө",
    viewAll: "Бүх өрөөг харах",
  },

  roomsPage: {
    eyebrow: "ҮНИЙН ХҮСНЭГТ",
    heading: "Найман үнийн ангилал, нэг тохижилт.",
    intro: "Бүх өрөөнд адилхан зүйл бэлэн: Wi-Fi, мини бар, агааржуулагч, 74 сувагтай кабелийн ТВ, тусдаа шүршүүр, өглөөний цай багтсан. Зарим ангилалын үнэ, өрөөний тоо хараахан тодорхойгүй байгаа тул утсаар лавлана уу.",
    back: "Нүүр хуудас",
    priceLabel: "Шөнийн үнэ",
    pending: "Тодруулж байна",
    enquire: "Асуулт илгээх",
    items: [
      { name: "Парламент өрөө", capacity: "Тодруулж байна" },
      { name: "Бүтэн люкс — 1 ортой", capacity: "1 зочин" },
      { name: "Хагас люкс — 1 ортой", capacity: "1 зочин" },
      { name: "Хагас люкс — 2 ортой", capacity: "2 зочин" },
      { name: "Бүтэн люкс — 2 ортой", capacity: "2 зочин" },
      { name: "Гэр бүлийн өрөө", capacity: "2 зочин" },
      { name: "Гурван ортой люкс", capacity: "3 зочин" },
      { name: "Дөрвөн ортой стандарт", capacity: "4 зочин" },
    ],
  },

  footer: {
    navLabel: "ХУУДАС",
    roomsLabel: "ӨРӨӨ",
    contactLabel: "ХОЛБОО БАРИХ",
    bookLabel: "ЗАХИАЛГА",
    bookLine: "Ийш хүртэл уншсан бол, залгаад асуучихад болно.",
    allRooms: "Бүх өрөө",
    rights: "Бүх эрх хамгаалагдсан.",
    place: "2005 ОНООС · ЧОЙБАЛСАН",
  },

  roomDetail: {
    back: "Бүх өрөө",
    amenitiesLabel: "Тохижилт",
    notFoundTitle: "Энэ өрөө олдсонгүй",
    notFoundBody: "Холбоос буруу эсвэл өрөөг устгасан байж магадгүй.",
    notFoundCta: "Бүх өрөө рүү буцах",
  },

  place: {
    eyebrow: "ЗАМЫН ЭЦЭСТ",
    heading: "Долоон зуун километрийн дараа.",
    body: "Улаанбаатараас Чойбалсан хүртэл долоон зуун километр. Ирэхэд орой болсон байдаг, хоол хийх газар хаагдсан байдаг, машинаа хаана тавихаа мэдэхгүй байдаг — Ольхоны хувьд эдгээрийн аль нь ч асуудал биш. Аймгийн төвөөс гурван километрт, гэрэл нь шөнөжингөө асаалттай.",
    link: "Байршил харах",
    imageAlts: ["Дорнодын тал", "Буудал руу ойртох зам"],
  },

  location: {
    eyebrow: "БАЙРШИЛ",
    heading: "Ногоон фасадыг хайж ол.",
    body: "Ольхон Хэрлэн сумын төвд, 7-р багт байрладаг — 51–52-р байрны хойно. Гурван давхар, ногоон фасад, дээрээ өөрийн нэрээ бичсэн — хол зайнаас ч танигдана. Машин зогсоох зай барилгын урд болон дулаан гражид бэлэн.",
    cta: "Газрын зураг дээр нээх",
    imageAlt: "Ольхоны ногоон фасад, гудамжны талаас",
  },

  booking: {
    title: "Шууд захиалах",
    checkIn: "Ирэх өдөр",
    checkOut: "Гарах өдөр",
    adults: "Том хүн",
    children: "Хүүхэд",
    note: "Нэмэлт тэмдэглэл",
    submit: "Захиалгын хүсэлт илгээх",
    disclaimer:
      "Хүсэлт хүлээн авмагц утсаар эсвэл и-мэйлээр баталгаажуулна. Онлайн төлбөр одоогоор байхгүй.",
  },

  contact: {
    eyebrow: "ХОЛБОО БАРИХ",
    heading: "Асуух зүйл байвал, залгаарай.",
    body: "Захиалга, үнэ, сул өрөөний талаар утсаар эсвэл и-мэйлээр асууж болно. Дөрвөн дугаар холбогдож болдог, гол шугам доор байна — бусад нь завгүй үед туслах дугаарууд.",
    addressLabel: "Хаяг",
    phoneLabel: "Утас",
    emailLabel: "И-мэйл",
    findUs: "Газрын зураг дээр",
    callCta: "Залгах",
    emailCta: "И-мэйл бичих",
    altLabel: "Бусад дугаар",
    imageAlt: "Ольхоны фасад, өдрийн гэрэлд",
  },
};

/* ------------------------------------------------------------------ */
/*  English                                                            */
/* ------------------------------------------------------------------ */

const en: Copy = {
  nav: [
    "Home",
    "Rooms",
    "Amenities",
    "Restaurant & Supermarket",
    "Location",
    "Contact",
  ],

  header: {
    menu: "Menu",
    close: "Close",
    book: "Book a room",
    dialogLabel: "Main menu",
    tagline: "HOTEL · CHOIBALSAN",
  },

  hero: {
    headline: ["In the heart of Dornod,", "since 2005."],
    caption: "24 rooms · Breakfast included · Heated garage",
    imageAlt: "The green facade of Olihon Töv, Choibalsan",
    scroll: "Scroll",
  },

  intro: {
    body: "Olihon has been open in Choibalsan, in the province of Dornod, since 2005. Three floors hold twenty-four rooms, a restaurant that never closes and a supermarket, all under the one roof. Three kilometres from the centre of town — far enough out that you can leave the car in a guarded heated garage after a long drive, and take breakfast on the floor below.",
    facts: [
      { value: "24", label: "ROOMS" },
      { value: "49", label: "BEDS" },
      { value: "24", label: "HOUR RESTAURANT" },
      { value: "3", label: "KM FROM THE CENTRE" },
    ],
  },

  rooms: {
    heading: "Whichever room you take, the same things are waiting.",
    body: "Half suite, full suite, family — the capacity differs, the fittings do not. Someone here on business alone and a family with children are put up to the same standard. Breakfast is in the price of every room.",
    amenities: [
      "Wi-Fi throughout",
      "Mini bar",
      "Air conditioning",
      "74-channel cable TV",
      "Private bathroom and shower",
      "Breakfast included",
    ],
    imageAlt: "A room at Olihon",
  },

  offer: {
    cards: [
      {
        heading: "A guarded, heated garage",
        body: "Winter in Dornod is hard on a car. The garage is heated and watched, so nothing has to stand outside overnight and the engine turns over in the morning.",
        imageAlt: "The heated garage",
      },
      {
        heading: "Restaurant and supermarket, same building",
        body: "The restaurant never closes, so there is food whatever time you arrive. The supermarket is on the ground floor for whatever the road made you forget. No need to go back into town.",
        imageAlt: "The restaurant",
      },
    ],
  },

  roomTypes: {
    eyebrow: "ROOM TYPES",
    heading: "Twenty-four rooms, three kinds.",
    note: "Room counts come from the provincial tourism register. Rates and group terms are given by phone or email.",
    items: [
      { name: "Single suite", capacity: "1 guest" },
      { name: "Double suite", capacity: "2 guests" },
      { name: "Four-bed standard", capacity: "4 guests" },
    ],
    countLabel: "rooms",
    viewAll: "View all rooms",
  },

  roomsPage: {
    eyebrow: "RATE SHEET",
    heading: "Eight rate tiers, one standard of fitting.",
    intro: "Every room carries the same fittings: Wi-Fi, mini bar, air conditioning, 74-channel cable TV, a private shower, breakfast included. Rate or room count for a few categories is still being confirmed — call to check.",
    back: "Home",
    priceLabel: "Per night",
    pending: "To be confirmed",
    enquire: "Send an enquiry",
    items: [
      { name: "Parliament Suite", capacity: "To be confirmed" },
      { name: "Full Suite — Single", capacity: "1 guest" },
      { name: "Half Suite — Single", capacity: "1 guest" },
      { name: "Half Suite — Twin", capacity: "2 guests" },
      { name: "Full Suite — Twin", capacity: "2 guests" },
      { name: "Family Room", capacity: "2 guests" },
      { name: "Triple Suite", capacity: "3 guests" },
      { name: "Standard Quad", capacity: "4 guests" },
    ],
  },

  footer: {
    navLabel: "SITEMAP",
    roomsLabel: "ROOMS",
    contactLabel: "CONTACT",
    bookLabel: "BOOKING",
    bookLine: "You've read this far — you may as well call.",
    allRooms: "All rooms",
    rights: "All rights reserved.",
    place: "SINCE 2005 · CHOIBALSAN",
  },

  roomDetail: {
    back: "All rooms",
    amenitiesLabel: "Fittings",
    notFoundTitle: "This room couldn't be found",
    notFoundBody: "The link may be wrong, or the room has been removed.",
    notFoundCta: "Back to all rooms",
  },

  place: {
    eyebrow: "AT THE END OF THE ROAD",
    heading: "Seven hundred kilometres later.",
    body: "It is seven hundred kilometres from Ulaanbaatar to Choibalsan. You tend to arrive late, after the kitchens have shut, unsure where to leave the car — none of which is a problem here. Three kilometres from the centre of town, with the lights on all night.",
    link: "See the location",
    imageAlts: ["The Dornod steppe", "The approach to the hotel"],
  },

  location: {
    eyebrow: "LOCATION",
    heading: "Look for the green facade.",
    body: "Olihon sits in the centre of Kherlen sum, in the 7th khoroo — behind blocks 51 and 52. Three storeys, green from top to bottom, with its own name painted across the roofline — visible from a distance. Parking is in front of the building and in the heated garage.",
    cta: "Open in Google Maps",
    imageAlt: "The green facade of Olihon, from the street",
  },

  booking: {
    title: "Book direct",
    checkIn: "Check in",
    checkOut: "Check out",
    adults: "Adults",
    children: "Children",
    note: "Anything we should know",
    submit: "Send an enquiry",
    disclaimer:
      "We confirm every request by phone or email. There is no online payment yet.",
  },

  contact: {
    eyebrow: "CONTACT",
    heading: "If you have a question, call.",
    body: "Bookings, rates and availability are handled by phone or email. The line below is the one to try first — the others are backup numbers for when it's busy.",
    addressLabel: "Address",
    phoneLabel: "Telephone",
    emailLabel: "Email",
    findUs: "Open in maps",
    callCta: "Call",
    emailCta: "Send an email",
    altLabel: "Other numbers",
    imageAlt: "The Olihon facade in daylight",
  },
};

export const copy: Record<Lang, Copy> = { mn, en };

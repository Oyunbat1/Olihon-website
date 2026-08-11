/**
 * Structural, non-translatable configuration.
 *
 * Everything below is drawn from olihon-brand-identity.md, which traced it
 * back to the venue's own Facebook page, Google Places and the Dornod
 * tourism inventory. Room counts and prices are deliberately absent: the
 * two sources for those disagree, so they are a Discovery question rather
 * than something to publish.
 */

export const site = {
  name: "ОЛЬХОН",
  nameLatin: "OLIHON",
  founded: 2005,

  hero: {
    image: "/images/building.png",
  },

  /**
   * `place[1]` (the arrival shot) and the hero are the venue's own building.
   * `place[0]` is a real aerial of Choibalsan. `room`, `roomTypes` and the
   * `garage`/`restaurant` interiors are close-matching stock photography,
   * standing in until Olihon's own room and amenity photography is
   * collected. Swap any file at these exact paths and nothing else changes.
   */
  media: {
    room: "/images/room-suite.jpg",
    garage: "/images/garage.jpg",
    restaurant: "/images/restaurant.jpg",
    roomTypes: [
      "/images/room-single.jpg",
      "/images/room-double.jpg",
      "/images/room-standard.jpg",
    ],
    place: ["/images/place-wide.jpg", "/images/place-near.jpg"],
    location: "/images/location.jpg",
    contact: "/images/contact.jpg",
  },

  /**
   * Counts come from the provincial tourism inventory, which the brand audit
   * treated as the verified source. Prices are deliberately absent — the
   * inventory and the venue's own Facebook pricing disagree on both the
   * category names and the figures, so that is a Discovery question.
   */
  roomTypes: [
    { key: "single", count: 4 },
    { key: "double", count: 15 },
    { key: "standard", count: 2 },
  ],

  /**
   * The full rate sheet, reconciled from the 2019 provincial register
   * (counts) against the venue's own 2026 Facebook pricing post (rates).
   * Every row still has at least one unconfirmed field — nothing here fills
   * a gap the sources didn't give.
   *
   * "half-lux-1" and "half-lux-2"/"family" most likely price the same
   * physical rooms as "lux-1" and "lux-2" at a different tier rather than
   * naming separate stock: the register's 24-room total only reconciles
   * against parliament(1) + lux-1(4) + lux-2(15) + lux-3(2) +
   * standard-4(2) = 24. Listed as eight separate rates anyway, since that
   * is what the venue itself publishes — a Discovery call resolves which
   * reading is correct.
   *
   * Only four room photographs exist; categories sharing a bed count share
   * a photo until each rate gets its own.
   */
  rooms: [
    { slug: "parliament", capacity: null, count: 1, price: null, image: "/images/room-suite.jpg" },
    { slug: "lux-1", capacity: 1, count: 4, price: 350000, image: "/images/room-single.jpg" },
    { slug: "half-lux-1", capacity: 1, count: null, price: 200000, image: "/images/room-single.jpg" },
    { slug: "half-lux-2", capacity: 2, count: null, price: 250000, image: "/images/room-double.jpg" },
    { slug: "lux-2", capacity: 2, count: 15, price: 280000, image: "/images/room-double.jpg" },
    { slug: "family", capacity: 2, count: null, price: 300000, image: "/images/room-double.jpg" },
    { slug: "lux-3", capacity: 3, count: 2, price: null, image: "/images/room-standard.jpg" },
    { slug: "standard-4", capacity: 4, count: 2, price: null, image: "/images/room-standard.jpg" },
  ],

  /* Which rates the footer shortlists. Held as slugs rather than indices so
     the labels stay derived from copy.roomsPage.items and cannot drift. */
  footerRooms: ["lux-1", "lux-2", "family"],

  cta: {
    bookHref: "#book",
  },

  /* Anchors are fixed; labels come from copy.nav by index. */
  nav: [
    { href: "#top" },
    { href: "#rooms" },
    { href: "#amenities" },
    { href: "#restaurant" },
    { href: "#location" },
    { href: "#contact" },
  ],

  contact: {
    /* Four numbers are in circulation across the venue's listings; this is
       the one to confirm as the reservations line during Discovery. */
    phone: "9958 2530",
    phoneHref: "tel:+97699582530",
    phoneAlt: ["9902 8287", "9958 2988", "7058 2835"],
    email: "olikhon@yahoo.com",
    emailHref: "mailto:olikhon@yahoo.com",
    addressLines: [
      "Хянганы гудамж, 7-р баг",
      "Хэрлэн сум, Дорнод аймаг",
      "51–52-р байрны хойно",
    ],
    addressLinesEn: [
      "Khyangan street, 7th khoroo",
      "Kherlen sum, Dornod province",
      "Behind blocks 51–52",
    ],
    mapHref: "https://maps.google.com/?q=48.0712,114.5216",
    coords: { lat: 48.0712, lng: 114.5216 },
  },

  socials: [{ label: "Facebook", href: "https://facebook.com/Olikhon.xxk" }],

  /* Verified in the brand audit. */
  facts: {
    rooms: 24,
    beds: 49,
    kmFromUB: 700,
    kmFromCentre: 3,
    restaurantHours: "24/7",
  },
} as const;

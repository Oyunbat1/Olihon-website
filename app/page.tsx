import Hero from "@/components/Hero";
import Intro from "@/components/sections/Intro";
import Rooms from "@/components/sections/Rooms";
import Offer from "@/components/sections/Offer";
import RoomTypes from "@/components/sections/RoomTypes";
import Place from "@/components/sections/Place";
import Location from "@/components/sections/Location";
import Contact from "@/components/sections/Contact";

/**
 * The hero is `sticky top-0`; everything after it carries its own opaque
 * background and a higher z-index, so the page reads as sheets drawn up over
 * a pinned photograph. `<main>` must not clip its overflow or the sticky
 * position stops working.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Rooms />
      <Offer />
      <RoomTypes />
      <Place />
      <Location />
      <Contact />

      {/* Real footer chrome (logo, socials, copyright) is intentionally
          not built yet — Oyunbat is deciding what kind fits the site. */}
    </main>
  );
}

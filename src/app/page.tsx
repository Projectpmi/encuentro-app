import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhatToExpect } from "@/components/WhatToExpect";
import { HowItWorks } from "@/components/HowItWorks";
import { UpcomingEvents } from "@/components/UpcomingEvents";
import { Security } from "@/components/Security";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatToExpect />
        <HowItWorks />
        <UpcomingEvents />
        <Security />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

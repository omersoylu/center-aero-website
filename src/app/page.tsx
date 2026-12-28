import { AircraftPlatforms } from "@/components/aircraft-platforms";
import { Audiences } from "@/components/audiences";
import { Claims } from "@/components/claims";
import { Contact } from "@/components/contact";
import { HowItWorks } from "@/components/how-it-works";
import { Journey } from "@/components/journey/journey";
import { PlatformMarquee } from "@/components/platform-marquee";
import { ProductGroups } from "@/components/product-groups";
import { SearchAgent } from "@/components/search-agent";
import { Footer, Header } from "@/components/site-chrome";
import { Vision } from "@/components/vision";

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Journey />
        <div id="after">
          <PlatformMarquee />
          <Claims />
          <SearchAgent />
          <HowItWorks />
          <ProductGroups />
          <AircraftPlatforms />
          <Vision />
          <Audiences />
          <Contact />
        </div>
      </main>
      <Footer year={new Date().getFullYear()} />
    </>
  );
}

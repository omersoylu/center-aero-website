import { Journey } from "@/components/journey/journey";
import { Contact, Groups, How, Platforms, Sell, Statement } from "@/components/sections";
import { Footer, Header } from "@/components/site-chrome";

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Journey />
        <Statement />
        <Groups />
        <Sell />
        <How />
        <Platforms />
        <Contact />
      </main>
      <Footer year={new Date().getFullYear()} />
    </>
  );
}

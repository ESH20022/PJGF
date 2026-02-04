import Hero from "@/components/Hero";
import PracticeAreas from "@/components/PracticeAreas";
import AttorneyGrid from "@/components/AttorneyGrid";
import TitleServices from "@/components/TitleServices";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <PracticeAreas />
      <AttorneyGrid />
      <TitleServices />
      <Footer />
    </main>
  );
}

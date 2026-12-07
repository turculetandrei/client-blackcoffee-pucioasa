import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Signature from "@/components/Signature";
import Bar from "@/components/Bar";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import CallPill from "@/components/CallPill";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Signature />
        <Bar />
        <Menu />
        <Gallery />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <CallPill />
    </>
  );
}

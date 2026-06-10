import Header from "./components/Header";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import Value from "./components/Value";
import Incentive from "./components/Incentive";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Partners />
        <Value />
        <Incentive />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

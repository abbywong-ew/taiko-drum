import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Evolution from "@/components/Evolution";
import Products from "@/components/Products";
import Features from "@/components/Features";
import QualityAssessment from "@/components/QualityAssessment";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Evolution />
        <Products />
        <Features />
        <QualityAssessment />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

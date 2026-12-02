
import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Programs from "../components/home/Programs";
import Membership from "../components/home/Membership";
import Footer from "../components/home/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Programs />
        <Membership />
      </main>

      <Footer />
    </>
  );
}

import dynamic from "next/dynamic";
import Impact from "@/components/Impact";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });

export default function Home() {
  return (
    <>
      <Hero />
      <Impact />
      <Gallery />
      <Footer />
    </>
  );
}

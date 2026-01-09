import Navbar from "@/components/layout/Navbar";
import Preloader from "@/components/sections/Preloader"; 
import Solution from "@/components/sections/Solution"; 
import AssistanceScroll from "@/components/sections/AssistanceScroll";
import WhyCompanion from "@/components/sections/WhyCompanion";
import CompanionForEveryone from "@/components/sections/CompanionForEveryone"; 
import Specifications from "@/components/sections/Specifications"; 
// moved HowItWorks to the bottom
import HowItWorks from "@/components/sections/HowItWorks";
import Footer from "@/components/layout/Footer"; 

export default function Home() {
  return (
    <main className="min-h-screen bg-white"> 
      <Navbar />
      <Preloader />
      <Solution />
      <AssistanceScroll />
      <WhyCompanion />
      <CompanionForEveryone />
      
      {/* 1. Specifications comes first now */}
      <Specifications />

      {/* 2. How It Works comes after */}
      <HowItWorks />

      <Footer />
    </main>
  );
}
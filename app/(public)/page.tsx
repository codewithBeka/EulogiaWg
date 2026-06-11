import About from "@/components/About";
import BenefitSection from "@/components/Detail-About/BenefitSection";
import FeauterProjects from "@/components/Feature-projects/FeauterProjects";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import NavBar from "@/components/NavBar";
import ProjectsSection from "@/components/ProjectsSection/ProjectsSection";
import SkillsScroll from "@/components/SkillsScroll";
import TestimonialSection from "@/components/TestimonialSection";

export default async function Home() {


  return (
    <>
      <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* <Toaster /> */}
        <NavBar/>
        <Hero />
        <About/>
     </div>
        <div className="">

        <FeauterProjects/>
        </div>
       <div className="relative min-h-screen w-full overflow-x-hidden">
        
        <BenefitSection/>
        <TestimonialSection/>
        <SkillsScroll/>
        <ProjectsSection/>
        <Features/>
        </div>
   
     
    </>
  );
}

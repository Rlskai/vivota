import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import ValueProp from "@/components/sections/ValueProp";
import Subjects from "@/components/sections/Subjects";
import Tutors from "@/components/sections/Tutors";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ValueProp />
      <Subjects />
      <Tutors />
      <Testimonials />
      <CTA />
    </>
  );
}

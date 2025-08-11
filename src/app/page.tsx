"use client";

import Navigation from "@/components/layout/Navigation";
import Acknowledgements from "@/components/sections/Acknowledgements";
import Benchmarks from "@/components/sections/Benchmarks";
import CreativeControl from "@/components/sections/CreativeControl";
import FeatureHighlights from "@/components/sections/FeatureHighlights";
import Flow from "@/components/sections/Flow";
import HeroSection from "@/components/sections/Hero";
import Limitations from "@/components/sections/Limitations";
import Partnership from "@/components/sections/Partnership";
import ProductionWorkflows from "@/components/sections/ProductionWorkflows";
import SafetyResponsibility from "@/components/sections/SafetyResponsibility";
import TabNavigation from "@/components/sections/TabNavigation";
import TryVeoSection from "@/components/sections/TryVeo";
import Veo2Capabilities from "@/components/sections/Veo2Capabilities";
import Veo3Section from "@/components/sections/Veo3Section";
import Footer from "@/components/layout/Footer";


export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex min-h-screen flex-col items-center justify-between text-white">
        <HeroSection />
        <FeatureHighlights />
        <TabNavigation />
        <Veo3Section />
        <CreativeControl />
        <Partnership />
        <Veo2Capabilities />
        <Flow />
        <Benchmarks />
        <SafetyResponsibility />
        <Limitations />
        <ProductionWorkflows />
        <TryVeoSection />
        <Acknowledgements />
      </main>
      <Footer />
    </>
  );
}
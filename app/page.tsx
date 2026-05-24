import { InaugurationHero } from '@/components/hero/inauguration-hero';
import { GovernanceStrip } from '@/components/sections/governance-strip';
import { PersonaRouter } from '@/components/sections/persona-router';
import { MarqueeBand } from '@/components/ui/marquee-band';
import { SectionDivider } from '@/components/ui/section-divider';
import { Invitation } from '@/components/sections/invitation';
import { CapabilityZoom } from '@/components/sections/capability-zoom';
import { WhySiliguri } from '@/components/sections/why-siliguri';
import { WhatInaugurated } from '@/components/sections/what-inaugurated';
import { Assembly } from '@/components/sections/assembly';
import { Programme } from '@/components/sections/programme';
import { Logistics } from '@/components/sections/logistics';
import { Rsvp } from '@/components/sections/rsvp';
import { PressKit } from '@/components/sections/press-kit';
import { KnowledgeGarden } from '@/components/sections/knowledge-garden';
import { Footer } from '@/components/layout/footer';

export default function Page() {
  return (
    <main id="main" className="relative">
      <InaugurationHero />
      <GovernanceStrip />
      <PersonaRouter />
      <MarqueeBand />

      <SectionDivider index="01" label="A Letter" bn="চিঠি" />
      <Invitation />

      {/* Cinematic transition — the void zooms through to the Vision */}
      <CapabilityZoom />

      <SectionDivider index="02" label="Why Siliguri" bn="কেন শিলিগুড়ি" />
      <WhySiliguri />

      <SectionDivider index="03" label="The Institution" bn="প্রতিষ্ঠান" />
      <WhatInaugurated />

      {/* The Assembly — pinned scroll narrative, the Centre's architecture builds */}
      <Assembly />

      <SectionDivider index="04" label="Programme" bn="কার্যক্রম" />
      <Programme />

      <SectionDivider index="05" label="Logistics" bn="ব্যবস্থা" />
      <Logistics />

      <SectionDivider index="06" label="Respond" bn="উত্তর" />
      <Rsvp />

      <SectionDivider index="07" label="Knowledge Garden" bn="জ্ঞান-বাগান" variant="dark" />
      <KnowledgeGarden />

      <SectionDivider index="08" label="Press · DPR" bn="সংবাদ" />
      <PressKit />

      <Footer />
    </main>
  );
}

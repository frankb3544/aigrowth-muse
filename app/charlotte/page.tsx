import type { Metadata } from "next";
import BuiltAndOwn from "@/components/BuiltAndOwn";
import CharlottePrograms from "@/components/CharlottePrograms";
import FinalCta from "@/components/FinalCta";
import Proof from "@/components/Proof";
import { PageHero, PageShell } from "@/components/ui";
import { thursdayEventJsonLd, trainingEventJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Charlotte — local programs, live builds & the Automation Lab",
  description:
    "Build AI From Here is rooted in Charlotte, Concord, and Cabarrus County: a live build session on the first Thursday of the month and a Training session on the second, at Collaboration Central, plus the monthly Automation Lab, the Builder's Cohort, and Build School for students.",
  alternates: { canonical: "/charlotte" },
};

export default function CharlottePage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(thursdayEventJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(trainingEventJsonLd),
        }}
      />
      <PageHero
        tag="Charlotte, NC"
        title="Built here, for the people who work here."
        intro="We're not a course shipped in from somewhere else. We're local — Charlotte, Concord, and Cabarrus County — building real things with real neighbours, in a real classroom, every month."
        theme="local"
        stamp="Made in Charlotte"
        note="Charlotte · Concord · Cabarrus"
        motifVariant={3}
      />
      <Proof variant="bulletin" />
      <CharlottePrograms variant="bulletin" />
      <BuiltAndOwn />
      <FinalCta />
    </PageShell>
  );
}

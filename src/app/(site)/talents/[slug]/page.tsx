import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import PageHeading from "@/components/PageHeading";

// Intros summarised from each artist's own website (messworld.vn,
// tailorm8s.com), 2026-12-08 — nothing here beyond what those sites state.
type Talent = {
  name: string;
  tagline: string;
  intro: string[];
  website: string;
};

const TALENTS: Record<string, Talent> = {
  mess: {
    name: "mess.",
    tagline: "Music director, DJ & performer",
    intro: [
      "mess. is a music director and performer from the mountains of Việt Nam, shaping what the future of Vietnamese sound can be. Her work blends highland roots with electronic, R&B and hip-hop.",
      "She creates music for fashion runways, brands and film, builds interactive sound artworks, and plays DJ and live sets on stages from Boiler Room and SXSW to Tomorrowland 2026, where she represented Vietnam. She has built her professional career with Mõ Music House.",
    ],
    website: "https://www.messworld.vn",
  },
  "tailor-m8s": {
    name: "Tailor M8S",
    tagline: "Producer duo — made-to-measure music",
    intro: [
      "Tailor M8S is a Vietnamese producer duo, Kida the Ego and Zakariel, founded in July 2025. Every track is cut to fit one artist: 90s–00s hip-hop and R&B, dressed in the sound of today.",
      "Kida the Ego leads rhythm, percussion, bass and arrangement; Zakariel brings melody, strings, orchestra and synths. They favour live sessions with real players — mic'd percussion, live keys, MPC grooves — and have produced for Low G, Bwine, Gucxibi and more.",
    ],
    website: "https://www.tailorm8s.com",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const talent = TALENTS[slug];
  if (!talent) return {};
  const description = talent.intro[0];
  return {
    title: `${talent.name} | Mõ Music House Talents`,
    description,
    alternates: { canonical: `/talents/${slug}` },
    openGraph: {
      title: `${talent.name} | Mõ Music House Talents`,
      description,
    },
  };
}

export default async function TalentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const talent = TALENTS[slug];
  if (!talent) notFound();

  const domain = talent.website.replace(/^https?:\/\//, "");

  return (
    <>
      <div className="px-6 md:px-10 pt-32 pb-32 min-h-[60vh]">
        <PageHeading className="font-[family-name:var(--font-display-h1)] text-5xl md:text-7xl text-white mb-4">
          {talent.name}
        </PageHeading>
        <p className="text-accent text-sm uppercase tracking-wide mb-10">
          {talent.tagline}
        </p>
        <div className="max-w-2xl space-y-5 text-white/75 text-lg leading-relaxed">
          {talent.intro.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={talent.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-accent px-8 py-3 text-accent text-sm uppercase tracking-wide hover:bg-accent/10 transition-colors"
          >
            Visit {talent.name}&rsquo;s website ↗
          </a>
          <a
            href={talent.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 text-sm hover:text-accent transition-colors"
          >
            {domain}
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
}

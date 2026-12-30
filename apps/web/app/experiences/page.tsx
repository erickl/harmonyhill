import CuratedExperiences from "@/components/CuratedExperiences";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata = {
    title: 'Curated Experiences | Harmony Hill Bali',
    description: 'Balinese massage, yoga, flower baths, temple visits and a complimentary village walk. Discover experiences in and around Harmony Hill, Bali.',
    alternates: {
        canonical: '/experiences',
    },
}

export default function Experiences() {
    return (
        // Offset for the fixed header, so it doesn't cover the title
        <main style={{paddingTop: "2.8rem"}}>
            <CuratedExperiences />
            <FloatingButtons />
        </main>
    )
}

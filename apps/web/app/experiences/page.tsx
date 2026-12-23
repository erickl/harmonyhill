import CuratedExperiences from "@/components/CuratedExperiences";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata = {
    title: 'Curated Experiences | Harmony Hill Bali',
    alternates: {
        canonical: '/experiences',
    },
}

export default function Experiences() {
    return (
        <main>
            <CuratedExperiences />
            <FloatingButtons />
        </main>
    )
}

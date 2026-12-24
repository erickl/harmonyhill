'use client';

import {useEffect, useRef, useState} from "react";
import styles from "./CuratedExperiences.module.css";
import ResponsiveGallery from "./ResponsiveGallery";

const options = {rounded: false, captionPosition: "below" as const, index: 0};
const aspectRatio = "10/6";

const tabs = {
    "Wellness": [
        { src: "/images/deck-massage.avif", alt: "Massage on the deck", aspectRatio: aspectRatio, title: "Traditional Balinese Massage", description: "Passed down through generations, traditional Balinese massage blends long, fluid strokes with targeted pressure point work and natural aromatic oils. It is an ancient, gentle ritual crafted to melt away fatigue, improve energy flow, and leave you deeply relaxed in the heart of the jungle." },
        { src: "/images/deck-massage.avif", alt: "Massage on the deck", aspectRatio: aspectRatio, title: "Specialized Wellness Treatments", description: "Beyond classic massage, our local practitioners offer deeply restorative therapies designed to revive your senses and nourish your skin. Four-Hands Massage: Double the care and rhythmic pressure as two therapists work in complete synchrony to quiet a busy mind and induce total relaxation. Abhyanga: A traditional Ayurvedic warm-oil therapy featuring long, rhythmic strokes that nourish the skin, flush out tension, and ground your physical energy. Nourishing Botanical Facial: A gentle, rejuvenating facial using pure, plant-based ingredients to cleanse, hydrate, and restore your skin’s natural radiance." },
        { src: "/images/deck-massage.avif", alt: "flowers", aspectRatio: aspectRatio, title: "Fresh flower rituals", description: "Immerse yourself in a living piece of art. Handcrafted using fresh, colorful local flowers arranged in traditional designs, our flower baths offer a deeply soothing, beautiful way to unwind, soak, and nourish your skin in the peace of the valley." },
        { src: "/images/deck-massage.avif", alt: "yoga", aspectRatio: aspectRatio, title: "Yoga & Meditation", description: "The private wooden deck above the canopy is an effortless place to find stillness or enjoy your daily movement. You will find two yoga mats waiting in your room, ready whenever inspiration strikes. Should you wish to deepen your practice, we are happy to arrange a private yoga or meditation instructor to lead a personalized session right at the villa." },
    ], 
    "Culture": [
        { src: "/images/rice-paddy-tour.avif", alt: "Village and valley walk", aspectRatio: aspectRatio, title: "Complimentary village & valley walk", description: "Step straight outside the villa and experience real Balinese village life. Our private guided walk takes you through serene rice fields, down to a hidden valley waterfall, and into our traditional village. It’s a beautiful way to see authentic Balinese life unfold around you and learn firsthand about our culture and customs from the people who live here." },
        { src: "/images/barong2.avif", alt: "Canang sari offerings", aspectRatio: aspectRatio, title: "Canang Sari Offering Workshop", description: "Step into one of Bali's most beautiful daily traditions. Guided by our local team, you’ll learn how to weave traditional palm-leaf offerings and arrange fresh flowers according to age-old symbolic guidelines. Gain an authentic understanding of Tri Hita Karana, the Balinese belief in maintaining harmony between people, nature, and the spiritual world." },
        { src: "/images/gunung-kawi.avif", alt: "Pura Tirta Empul", aspectRatio: aspectRatio, title: "Pura Tirta Empul", description: "Located just minutes from Harmony Hill in our home village of Manukaya, Tirta Empul is Bali’s largest spring water temple and a sacred sanctuary dating back to 962 AD. Admire the ancient Balinese architecture or participate in a traditional Melukat water purification ritual." },
        { src: "/images/gunung-kawi.avif", alt: "Gunung Kawi", aspectRatio: aspectRatio, title: "Candi Gunung Kawi, the Valley of Kings", description: "Step back in time with a visit to Gunung Kawi, an 11th-century royal monument carved directly into the rock face. Set at the bottom of a lush river valley, a walk down the stone steps leads you through ancient rice fields, stone shrines, and quiet monastic caves." },
        { src: "/images/gunung-kawi.avif", alt: "Pura Pegulingan", aspectRatio: aspectRatio, title: "Pura Pegulingan", description: "Tucked in the quiet rice fields of Manukaya, this 10th-century temple is a rare piece of ancient history. Uniquely featuring a central Buddhist stupa integrated into a Balinese Hindu courtyard, it stands as a peaceful monument to centuries of spiritual harmony." },
        { src: "/images/gunung-kawi.avif", alt: "Pura Mengening", aspectRatio: aspectRatio, title: "Pura Mengening", description: "For a peaceful, unhurried temple experience, Pura Mengening offers a quiet sanctuary surrounded by towering trees and gentle water springs. A hidden gem of Tampaksiring, it provides an intimate space for quiet reflection and traditional purification." },
    ], 
    "Adventure": [
        { src: "/images/batur-optimized.avif", alt: "Kintamani", aspectRatio: aspectRatio, description: "Hike up Mount Batur to see the sun rise over the island, or ride through the lava fields by jeep" },
        { src: "/images/batur-optimized.avif", alt: "Kintamani", aspectRatio: aspectRatio, description: "Hike up Mount Batur to see the sun rise over the island, or ride through the lava fields by jeep" },
        { src: "/images/batur-optimized.avif", alt: "Kintamani", aspectRatio: aspectRatio, description: "Hike up Mount Batur to see the sun rise over the island, or ride through the lava fields by jeep" },
    ], 
    "Culinary": [
        { src: "/images/floating-breakfast.avif", alt: "Floating Breakfast", aspectRatio: aspectRatio, description: "Start your day with a delicious breakfast served on a floating platform, in the sun, surrounded by lush jungle" },
        { src: "/images/floating-breakfast.avif", alt: "Floating Breakfast", aspectRatio: aspectRatio, description: "Start your day with a delicious breakfast served on a floating platform, in the sun, surrounded by lush jungle" },
        { src: "/images/floating-breakfast.avif", alt: "Floating Breakfast", aspectRatio: aspectRatio, description: "Start your day with a delicious breakfast served on a floating platform, in the sun, surrounded by lush jungle" },
    ], 
    "Celebrations": [
        { src: "/images/romantic-bed-petals.avif", alt: "Romantic Bed Decoration", aspectRatio: aspectRatio, description: "Make your stay extra special with a romantic bed decoration" },
        { src: "/images/romantic-bed-petals.avif", alt: "Romantic Bed Decoration", aspectRatio: aspectRatio, description: "Make your stay extra special with a romantic bed decoration" },
        { src: "/images/romantic-bed-petals.avif", alt: "Romantic Bed Decoration", aspectRatio: aspectRatio, description: "Make your stay extra special with a romantic bed decoration" },
    ]
};

const tabNames = Object.keys(tabs) as (keyof typeof tabs)[];

export default function CuratedExperiences({}) {
    const [selectedTab, setSelectedTab] = useState(tabNames[0]);
    const tabRefs = useRef<Record<string, HTMLSpanElement | null>>({});
    const [indicator, setIndicator] = useState({left: 0, width: 0});

    useEffect(() => {
        const update = () => {
            const el = tabRefs.current[selectedTab];
            if (el) setIndicator({left: el.offsetLeft, width: el.offsetWidth});
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [selectedTab]);

    return (
        <div className={styles.main}>
            <h2 className="section-title">
                Curated Experiences
            </h2>

            {/* Hori=izontal tab navbar */}
            <div className={styles.expTabs}>
                {tabNames.map((tabName) => {
                    return (
                        <span 
                            key={`tab-${tabName}`}
                            ref={(el) => { tabRefs.current[tabName] = el; }}
                            className={`${styles.expTab}${selectedTab === tabName ? ` ${styles.selected}` : ""}`}
                            onClick={() => setSelectedTab(tabName)}
                        >
                            {tabName}
                        </span>
                    );
                })}
                <span
                    className={styles.indicator}
                    style={{left: indicator.left, width: indicator.width}}
                />
            </div>
            
            <div 
                className={styles.tabContent}
            >
                <ResponsiveGallery
                    images={tabs[selectedTab]}
                    options={options}
                />
            </div>

        </div>
    )
}

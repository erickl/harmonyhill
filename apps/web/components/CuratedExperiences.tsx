'use client';

import {useEffect, useRef, useState} from "react";
import styles from "./CuratedExperiences.module.css";
import ResponsiveGallery from "./ResponsiveGallery";

const options = {rounded: false, captionPosition: "below" as const, index: 0};
const aspectRatio = "10/6";

const tabs = {
    "Wellness": [
        { src: "/images/deck-massage.avif", alt: "Massage on the deck", aspectRatio: aspectRatio, description: "Relax and rejuvenate with a soothing massage in the open air" },
        { src: "/images/deck-massage.avif", alt: "Massage on the deck", aspectRatio: aspectRatio, description: "Relax and rejuvenate with a soothing massage in the open air" },
        { src: "/images/deck-massage.avif", alt: "Massage on the deck", aspectRatio: aspectRatio, description: "Relax and rejuvenate with a soothing massage in the open air" },
    ], 
    "Culture": [
        { src: "/images/barong2.avif", alt: "Barong Bali", aspectRatio: aspectRatio, description: "Get lost in bustling Ubud - Bali's cultural and culinary heaven. We will share our favorite eats or organize a driver for you" },
        { src: "/images/gunung-kawi.avif", alt: "Gunung Kawi", aspectRatio: aspectRatio, description: "Experience stillness at Gunung Kawi, or do a purification ritual at Bali's largest spring water temple" },
        { src: "/images/gunung-kawi.avif", alt: "Gunung Kawi", aspectRatio: aspectRatio, description: "Experience stillness at Gunung Kawi, or do a purification ritual at Bali's largest spring water temple" },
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

const images = [
    { src: "/images/gunung-kawi.avif",     alt: "Gunung Kawi", aspectRatio: "10/6", description: "Experience stillness at Gunung Kawi, or do a purification ritual at Bali's largest spring water temple" },
    { src: "/images/barong2.avif",         alt: "Barong Bali", aspectRatio: "10/6", description: "Get lost in bustling Ubud - Bali's cultural and culinary heaven. We will share our favorite eats or organize a driver for you" },
    { src: "/images/batur-optimized.avif", alt: "Kintamani",   aspectRatio: "10/6", description: "Hike up Mount Batur to see the sun rise over the island, or ride through the lava fields by jeep" },
];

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

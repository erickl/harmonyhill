'use client';

import styles from "./WhatAwaitsYou.module.css";
import Image from "next/image";
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SlidePrev2 from '@/components/SlidePrev2';
import SlideNext2 from '@/components/SlideNext2';

const chapterList = [{
        title: "Your Dedicated Villa Team",
        text: "Personalized care, whenever you need it. From the moment you wake, our team is ready to assist, whether that’s our lovely chef preparing your meals, daily housekeeping, or arranging local excursions. We handle every detail during the day, giving you full-service support with total privacy when you need it.",
        alt: "Javanese jamu",
        image: "/images/dewa-juice.avif",
        imageMobile: "/images/dewa-juice-mobile.avif",
    }, {
        title: "Nature’s Kitchen",
        text: "At Harmony Hill, every meal is an essential part of your sanctuary experience. We are on a constant mission to curate the finest locally grown, healthful, and delightful ingredients. Rooted in a philosophy of conscious living, our kitchen honors a full-circle connection to the earth. We minimize our ecological footprint while maximizing your well-being, proving that thoughtful hospitality and deep nourishment can go hand in hand.",
        alt: "Vegan sushi",
        image: "/images/sushi-close.avif",
        imageMobile: "/images/sushi-close-mobile.avif",
    }, {
        title: "Experience Authentic Bali",
        text: "Harmony Hill is deeply rooted in the heart of a traditional Balinese village, far removed from the crowded resort hubs. We believe the best way to experience our island home is through the eyes of those who live here. To welcome you into our community, we invite all our guests to join us on a complimentary village, rice field, and waterfall walk. Led by our local team, it’s an intimate invitation to learn about Balinese culture, share stories, and experience the quiet wonder of our island as a welcomed guest, not just a visitor.",
        alt: "Rice paddy tour",
        image: "/images/rice-paddy-tour.avif",
        imageMobile: "/images/rice-paddy-tour-mobile.avif",
    }, {
        title: "Morning Rituals & In-Villa Refreshments",
        text: "Upon your arrival, enjoy a fresh, vibrant basket of local seasonal tropical fruits, thoughtfully prepared to welcome you to the valley. Each morning, savor a freshly prepared 100% plant-based breakfast crafted by our chef. Choose from signature favorites like our creamy chia pudding, double-topped avocado/scramble toast or scrumptious Indonesian waffles. To keep you energized throughout your stay, your villa is fully stocked with unlimited 100% Arabica coffee from the high-altitude region of Wanagiri. Grind and brew your own fresh cup whenever you wish, enjoyed right on your private terrace.",
        alt: "Breakfast nook cat",
        image: "/images/breakfast-nook-cat.avif",
        imageMobile: "/images/breakfast-nook-cat-mobile.avif",
    }, {
        title: "Cradled by the Jungle",
        text: "Extending out toward the canopy, each villa’s private wooden deck offers an open-air front row to the lush valley below. It’s a space designed for whatever pace you choose, whether that’s a morning yoga practice, a few quiet moments of meditation, or simply sipping coffee as the jungle valley comes alive.",
        alt: "Rice paddy view",
        image: "/images/rice-paddy-view-2.avif",
        imageMobile: "/images/rice-paddy-view-2-mobile.avif",
}];

export default function WhatAwaitsYou({ }) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        align: 'start',
        dragFree: true,
    });

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

    // Scroll progress (0–1) for the mobile progress bar
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!emblaApi) return;
        const update = () => setProgress(Math.max(0, Math.min(1, emblaApi.scrollProgress())));
        update();
        emblaApi.on('scroll', update).on('reInit', update);
        return () => {
            emblaApi.off('scroll', update).off('reInit', update);
        };
    }, [emblaApi]);

    return (
        <section id="stay-in" className={styles.section}>
            <h2 className="section-title">
                What awaits you?
            </h2>

            <div className={styles.chapterList}>
                <div className={`${styles.navigators} ${styles.navigatorPrev}`}>
                    <SlidePrev2
                        onClick={scrollPrev}
                    />
                </div>

                <div className={styles.emblaViewport} ref={emblaRef}>
                    <div className={styles.emblaContainer}>
                        {chapterList.map((chapter, index) => (
                            <div key={index} className={styles.chapter}>
                                <Image
                                    src={chapter.image}
                                    className={styles.desktopOnly}
                                    alt={chapter.alt}
                                    width={300}
                                    height={533}
                                    style={{
                                        objectFit: 'cover',
                                        objectPosition: '70% 30%'
                                    }}
                                />
                                <Image
                                    src={chapter.imageMobile}
                                    className={styles.mobileOnly}
                                    alt={chapter.alt}
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    style={{
                                        // overwriting the width/height props
                                        width: '100%',
                                        height: '433px',
                                        objectFit: 'cover',
                                        objectPosition: '70% 20%'
                                    }}
                                />
                                <div className={styles.chapterAbout}>
                                    <h3 className={styles.chapterAboutHeader}>
                                        {chapter.title}
                                    </h3>
                                    <span className={styles.chapterText}>
                                        {chapter.text}
                                    </span>
                                </div>
                            </div>
                        ))}
                        
                        {/* Empty chapter to enable user to see the last chapter clearly */}
                        <div>
                            <div className={styles.chapter}>
                                <div
                                    style={{ height: '533px', width: '300px', backgroundColor: 'transparent' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`${styles.navigators} ${styles.navigatorNext}`}>
                    <SlideNext2
                        onClick={scrollNext}
                    />
                </div>
            </div>

            <div className={styles.mobileNav}>
                <div className={styles.progressTrack}>
                    <div className={styles.progressBar} style={{ width: `${progress * 100}%` }} />
                </div>
                <button className={styles.arrow} onClick={scrollPrev} aria-label="Previous slide">
                    <ChevronLeft size={26} strokeWidth={1.25} />
                </button>
                <button className={styles.arrow} onClick={scrollNext} aria-label="Next slide">
                    <ChevronRight size={26} strokeWidth={1.25} />
                </button>
            </div>
        </section>
    );
}

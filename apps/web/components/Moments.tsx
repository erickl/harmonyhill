'use client';

import styles from "./Moments.module.css";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import SlidePrev2 from '@/components/SlidePrev2';
import SlideNext2 from '@/components/SlideNext2';

const momentList = [{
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
    position: "75% 50%", // the guests are right of center
}, {
    title: "Morning Rituals & In-Villa Refreshments",
    text: "Upon your arrival, enjoy a fresh, vibrant basket of local seasonal tropical fruits, thoughtfully prepared to welcome you to the valley. Each morning, savor a freshly prepared 100% plant-based breakfast crafted by our chef. Choose from signature favorites like our creamy chia pudding, double-topped avocado/scramble toast or scrumptious Indonesian waffles. To keep you energized throughout your stay, your villa is fully stocked with unlimited 100% Arabica coffee from the high-altitude region of Wanagiri. Grind and brew your own fresh cup whenever you wish, enjoyed right on your private terrace.",
    alt: "Breakfast nook cat",
    image: "/images/breakfast-nook-cat.avif",
    imageMobile: "/images/breakfast-nook-cat-mobile.avif",
}];

export default function Moments() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start' });

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

    // Side panel with the clicked moment. The selection is kept on close, so the content stays while sliding out
    const panelRef = useRef<HTMLDialogElement>(null);
    const [selected, setSelected] = useState(momentList[0]);

    const openPanel = (moment: typeof selected) => {
        setSelected(moment);
        panelRef.current?.showModal();
    };
    const closePanel = () => panelRef.current?.close();

    // Scroll progress (0–1) for the mobile progress bar and the fade on the right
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
        <section className={styles.momentsSection}>
            <h2 className="section-title">Moments at Harmony Hill</h2>

            <div className={styles.carousel}>
                <div className={styles.navigator}>
                    <SlidePrev2 onClick={scrollPrev} />
                </div>

                <div
                    className={`${styles.emblaViewport} ${progress > 0.99 ? styles.atEnd : ''}`}
                    ref={emblaRef}
                >
                    <div className={styles.emblaContainer}>
                        {momentList.map((moment) => (
                            <div key={moment.title} className={styles.moment}>
                                <h3 className={styles.momentTitle}>{moment.title}</h3>
                                <button
                                    type="button"
                                    className={styles.momentImage}
                                    onClick={() => openPanel(moment)}
                                    aria-haspopup="dialog"
                                    aria-label={`Open ${moment.title}`}
                                >
                                    <Image
                                        src={moment.image}
                                        alt={moment.alt}
                                        fill
                                        sizes="(min-width: 1000px) 750px, 600px"
                                        style={{ objectFit: 'cover', objectPosition: moment.position }}
                                    />
                                </button>
                                <p className={styles.momentText}>{moment.text}</p>
                            </div>
                        ))}

                        {/* Last card, links to all experiences */}
                        <div className={styles.moment}>
                            <Link href="/experiences" className={styles.exploreCard} draggable={false}>
                                <Plus size={96} strokeWidth={1} aria-hidden="true" />
                                <span>Explore our full offering here</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className={styles.navigator}>
                    <SlideNext2 onClick={scrollNext} />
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

            {/* A click on the dialog itself (not its content) is a click on the backdrop */}
            <dialog
                ref={panelRef}
                className={styles.panel}
                aria-labelledby="moment-panel-title"
                onClick={(e) => e.target === e.currentTarget && closePanel()}
            >
                <div className={styles.panelContent}>
                    <button type="button" className={styles.panelClose} onClick={closePanel} aria-label="Close">
                        <X size={26} strokeWidth={1.5} />
                    </button>
                    <h3 id="moment-panel-title" className={styles.panelTitle}>{selected.title}</h3>
                    <div className={styles.panelImage}>
                        <Image
                            src={selected.image}
                            alt={selected.alt}
                            fill
                            sizes="(min-width: 700px) max(30vw, 400px), 100vw"
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                    <p>{selected.text}</p>
                </div>
            </dialog>
        </section>
    );
}

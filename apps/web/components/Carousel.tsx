'use client';

import React, { useCallback, useMemo, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import HHImage from "./HHImage";
import { Deck } from "@/types";
import styles from "./Carousel.module.css";
import SlidePrev from '@/components/SlidePrev';
import SlideNext from '@/components/SlideNext';

export default function Carousel({ style, images, options }: Deck) {
    const max = 6000;
    const min = 4000;
    const rotationInterval = useMemo(() => Math.floor(Math.random() * (max - min + 1)) + min, []);

    const autoplayOptions = {
        delay: rotationInterval,
        stopOnInteraction: false, // Stop if guest clicks a slide
        stopOnMouseEnter: true,   // Pauses when hovering
    };

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay(autoplayOptions)]);
    // Load only the first slide in the carousel when opening, maximizing performance
    const [slidesInView, setSlidesInView] = useState<number[]>([0]);

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

    const updateSlidesInView = useCallback((api: any) => {
        // Get the indices of slides currently visible in the viewport
        setSlidesInView((prev) => {
            const inView = api.slidesInView();
            // Use Set to not "un-load" images once seen
            return Array.from(new Set([...prev, ...inView]))
        })
    }, []);

    useEffect(() => {
        if (!emblaApi) return
        emblaApi.on('slidesInView', updateSlidesInView)
        emblaApi.on('init', updateSlidesInView)
    }, [emblaApi, updateSlidesInView]);

    const arrows = (
        <>
            <SlidePrev 
                onClick={scrollPrev}
            />
            <SlideNext 
                onClick={scrollNext}
            />
        </>
    );

    return (
        <div className={styles.embla} style={style} id="villa-carousel">
            {/* 1. Viewport (The "Window") */}
            <div className={styles.emblaViewport} ref={emblaRef}>
                {/* 2. Container (The long strip of images) */}
                <div className={styles.emblaContainer}>
                    {images.map((img, index) => {
                        // Build a new object instead of mutating the shared props
                        const slideImg = {
                            ...img,
                            aspectRatio: options?.aspectRatio ?? img.aspectRatio,
                            options: {
                                ...img.options,
                                index: index,
                                rounded: img.options?.rounded ?? options?.rounded ?? true,
                                captionPosition: img.options?.captionPosition ?? options?.captionPosition
                            }
                        };

                        return (
                            <div className={styles.emblaSlide} key={index}>
                                {slidesInView.includes(index) ? (
                                    <HHImage
                                        {...slideImg}
                                    />
                                ) : (
                                    <div 
                                        className="w-full h-[500px] bg-neutral-800 animate-pulse"
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* 3. Navigation Buttons. With captions below, center them on the image instead of the whole slide */}
            {options?.captionPosition === 'below' ? (
                <div
                    className={styles.arrowsOnImage}
                    style={{ aspectRatio: options.aspectRatio ?? images[0]?.aspectRatio ?? "16/9" }}
                >
                    {arrows}
                </div>
            ) : arrows}
        </div>
    );
}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);

    const pathname = usePathname();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        setScrolled(pathname === '/');
        setHidden(false);

        // Clamp to the real scroll range so iOS overscroll bounce at the
        // top/bottom isn't mistaken for a change of direction.
        const getScrollY = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            return Math.min(Math.max(window.scrollY, 0), Math.max(max, 0));
        };

        let lastY = getScrollY();

        const handleScroll = () => {
            const y = getScrollY();
            setScrolled(pathname === '/' && y < 700);

            const delta = y - lastY;
            if (Math.abs(delta) < 5) return; // ignore jitter
            setHidden(delta > 0 && y > 80);
            lastY = y;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [pathname]);

    return (
        <header className={`${styles.stickyBanner} ${scrolled ? styles.scrolled : ''} ${hidden && !isOpen ? styles.hidden : ''}`}>
            <nav className={styles.mainNav}>
                {/* <div className={styles.bookNowHeader}><a href="/book" target="_blank" rel="noopener">Book Now</a></div> */}
                
                <div className={styles.navLinksContainer}>
                    <ul className={`${styles.mainNavLinks} ${isOpen ? styles.active : ""}`} id="main-nav-links">
                        <li onClick={() => setIsOpen(false)}><Link href="/#our-villas">Our Villas</Link></li>
                        <li onClick={() => setIsOpen(false)}><Link href="/#stay-in">Stay In</Link></li>
                        <li onClick={() => setIsOpen(false)}><Link href="/#explore">Explore</Link></li>
                        <li className={styles.bookNowHeader} onClick={() => setIsOpen(false)}><a href="/book">Reserve</a></li>
                        {/* <li onClick={() => setIsOpen(false)}><Link href="/#availability">Availability</Link></li> */}
                    </ul>
                </div>

                <button 
                    className={`${styles.hamburger} ${scrolled ? styles.scrolled : ''}`} 
                    id="hamburger" aria-label="Menu"
                    onClick={toggleMenu}
                >
                    {isOpen ? "✕" : "☰"}
                </button>
            </nav>
        </header>
    );
}

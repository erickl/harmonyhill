import styles from "./page.module.css";
import HeroVideo from "@/components/HeroVideo";
import AboutUs from "@/components/AboutUs";
import OurVillas from "@/components/OurVillas";
import NaturesKitchen from "@/components/NaturesKitchen";
import StayIn from "@/components/StayIn";
import Explore from "@/components/Explore";
import ReadyForParadise from "@/components/ReadyForParadise";
import GoodToKnow from "@/components/GoodToKnow";
import FindUs from "@/components/FindUs";
import WhatAwaitsYou from "@/components/WhatAwaitsYou";
import Faq from "@/components/Faq";
import LeafDivider from "@/components/LeafDivider";
import FloatingButtons from "@/components/FloatingButtons";
import Moments from "@/components/Moments";
import WhatTheySay from "@/components/WhatTheySay";
import HotelStructuredData from "@/components/HotelStructuredData";

export default function Home() {
    return (
        <div className={styles.page}>
            <HotelStructuredData />
            <main className={styles.main}>
                <HeroVideo />
                <AboutUs />
                <OurVillas />
                <WhatAwaitsYou />
                {/* <NaturesKitchen /> */}
                {/* <StayIn /> */}
                {/* <Moments /> */}
                <Explore />
                <WhatTheySay />
                
                <FindUs />
                {/* <ReadyForParadise /> */}
                {/* <LeafDivider /> */}
                {/* <LazySection><Availability /></LazySection> */}
                {/* <LazySection><LeafDivider /></LazySection> */}
                {/* <GoodToKnow /> */}
                <Faq />
                <FloatingButtons />
            </main>
        </div>
    );
}

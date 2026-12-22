'use client';

import { useState } from "react";
import Link from 'next/link';
import styles from "./Faq.module.css";
import SectionExpandButton from "./SectionExpandButton";

export default function Faq() {
    const [open, setOpen] = useState<Record<string, boolean>>({});

    const handleExpand = (sectionName : string) => {
        const isOpen = open[sectionName] === true;
        setOpen({...open, [sectionName] : !isOpen});
    }

    return (
        <section id="faq" className={styles.sectionBackground} itemScope itemType="https://schema.org/FAQPage">

            <h2 className="section-title">Common Questions</h2>
     
            <div className={styles.faqItem} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <div className={styles.faqHeader}>
                    <SectionExpandButton
                        open={open["distance"]}
                        onClick={() => handleExpand("distance")}
                    />
                    <h3 className={styles.faqQuestion} itemProp="name" onClick={() => handleExpand("distance")}>How far is Harmony Hill from central Ubud?</h3>
                </div>
                <div className={`${styles.faqAnswerWrapper} ${open["distance"] ? styles.expanded : ""}`}>
                <div className={styles.faqAnswer} itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p itemProp="text">We are located in the peaceful Tampaksiring region, about a 30-minute drive
                        from the center of Ubud.</p>
                </div>
                </div>
            </div>

            <div className={styles.faqItem} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <div className={styles.faqHeader}>
                    <SectionExpandButton
                        open={open["breakfast"]}
                        onClick={() => handleExpand("breakfast")}
                    />
                    <h3 className={styles.faqQuestion} itemProp="name" onClick={() => handleExpand("breakfast")}>Is breakfast included in the stay?</h3>
                </div>
                <div className={`${styles.faqAnswerWrapper} ${open["breakfast"] ? styles.expanded : ""}`}>
                <div className={styles.faqAnswer} itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p itemProp="text">Yes, a nourishing homecooked breakfast is included with your stay. We offer savoury
                        options like avocado toast with scrambled tofu and sweet delights like waffles and chia pudding. We
                        also pride ourselves on serving locally grown arabica coffee. For more details, please take a look
                        at our <u><Link href="https://www.canva.com/design/DAGZCJNzgeA/L9Tz7Y8pdyin1PZQ9KeN7Q/view?utm_content=DAGZCJNzgeA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h99deea3dde" target="_blank" className="white-link">menu</Link></u>.
                    </p>
                </div>
                </div>
            </div>

            <div className={styles.faqItem} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <div className={styles.faqHeader}>
                    <SectionExpandButton
                        open={open["transport"]}
                        onClick={() => handleExpand("transport")}
                    />
                    <h3 className={styles.faqQuestion} itemProp="name" onClick={() => handleExpand("transport")}>Can you assist with transport?</h3>
                </div>
                <div className={`${styles.faqAnswerWrapper} ${open["transport"] ? styles.expanded : ""}`}>
                <div className={styles.faqAnswer} itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p itemProp="text">Absolutely. We can arrange a private driver from our village to meet you at the
                        airport, harbour or anywhere else you need.
                        Please contact us via <u><Link href="mailto:harmonyhillbali@gmail.com" target="_blank"
                            className="white-link">email</Link></u> or <u><Link className="white-link"
                                href="https://wa.me/message/TVA3I5GFI5VLO1">WhatsApp</Link></u> to coordinate.</p>
                </div>
                </div>
            </div>

            <div className={styles.faqItem} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <div className={styles.faqHeader}>
                    <SectionExpandButton
                        open={open["children"]}
                        onClick={() => handleExpand("children")}
                    />
                    <h3 className={styles.faqQuestion} itemProp="name" onClick={() => handleExpand("children")}>Is your villa child friendly?</h3>
                </div>
                <div className={`${styles.faqAnswerWrapper} ${open["children"] ? styles.expanded : ""}`}>
                <div className={styles.faqAnswer} itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p itemProp="text">
                        Yes we absolutely love to welcome children 🙂 I would say about half our guests are families with children,
                        including little ones. There’s lots of fun activities to do around.
                        There’s just a few things to consider:
                        <br />•⁠  ⁠Our villa is on a slope so the deck overlooks the pool below. You can see the railing
                        {" "}<Link href="https://harmonyhillbali.com/harmonyhill-gallery.html " target="_blank" className="white-link">here</Link>:
                        <br />•⁠  ⁠⁠The pool is not fenced off
                        <br />•⁠  ⁠Our garden flows seamlessly into the valley and surrounding nature. That means native Bali wildlife
                        can sometimes visit our garden as well. We have only seen one snake in the year that we have been open and
                        it wasn’t dangerous, but we want to call it out as encounters can always happen.
                        On the more fun side, we get lots of butterflies, squirrels and even fireflies at night. We also have 3 cats :)

                        Every child is different so we want to give you the best information upfront so you can decide what feels right for your family 🙏😌

                        We are happy to offer a childminding service (IDR 50K/hour).
                    </p>
                </div>
                </div>
            </div>
        </section>
    )
}
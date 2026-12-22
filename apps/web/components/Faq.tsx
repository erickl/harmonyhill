'use client';

import { useState, type ReactNode } from "react";
import Link from 'next/link';
import styles from "./Faq.module.css";
import SectionExpandButton from "./SectionExpandButton";

const faqList: { id: string; question: string; answer: ReactNode }[] = [{
        id: "distance",
        question: "Where is Harmony Hill located?",
        answer: (
            <>
                We are right in between central Ubud and Kintamani, 30-40 minutes drive each way.
                The villa is tucked away in a quiet village, surrounded by rice fields and jungle.
                So you can enjoy the peace and quiet of nature, experience authentic Balinese culture
                while still being close to the action of Ubud, as well as close to the adventures of the volcanoes of Kintamani.
                As a bonus, we are also only 5 minutes drive from the famous Tirta Empul temple,
                where you can experience a traditional Balinese purification ritual,
                as well as the mysterious Gunung Kawi, a 11th-century temple complex with 10 rock-cut shrines.
            </>
        ),
    }, {
        id: "breakfast",
        question: "Is breakfast included in the stay?",
        answer: (
            <>
                Yes, a nourishing homecooked breakfast is included with your stay. We offer savoury
                options like avocado toast with scrambled tofu and sweet delights like waffles and chia pudding. We
                also pride ourselves on serving locally grown arabica coffee. For more details, please take a look
                at our <u><Link href="https://www.canva.com/design/DAGZCJNzgeA/L9Tz7Y8pdyin1PZQ9KeN7Q/view?utm_content=DAGZCJNzgeA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h99deea3dde" target="_blank" className="white-link">menu</Link></u>.
            </>
        ),
    }, {
        id: "transport",
        question: "Can you assist with transport?",
        answer: (
            <>
                Absolutely. We can arrange a private driver from our village to meet you at the
                airport, harbour or anywhere else you need.
                Please contact us via <u><Link href="mailto:harmonyhillbali@gmail.com" target="_blank"
                className="white-link">email</Link></u> or <u><Link className="white-link"
                href="https://wa.me/message/TVA3I5GFI5VLO1">WhatsApp</Link></u> to coordinate.
            </>
        ),
    }, {
        id: "children",
        question: "Is your villa child friendly?",
        answer: (
            <>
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
            </>
        ),
    }, {
        id: "dietary-restrictions",
        question: "Do you accommodate dietary restrictions, such as gluten-free, halal, pure veg or allum-free?",
        answer: (
            <>
                Yes! Because we cook everything from scratch, we are happy to customize dishes for you. 
                Our kitchen is 100% plant-based and thereby pure veg and halal by design (we don’t use alcohol in our cooking). 
                We can modify much of our menu to be allium-free and a large part of our menu is gluten free. 
                Feel free to contact us to discuss any special requirements you might have.
            </>
        ),
    }, {
        id: "vegan-amenities",
        question: "Are your amenities vegan as well?",
        answer: (
            <>
                Yes, we have carefully selected everything we provide during your stay to be free from animal products and 
                cruelty-free to the best of our knowledge. For example, our scented candles use soy wax and our soaps and 
                shampoos are certified vegan. We also avoid using insecticides and pesticides in our garden, and never recommend 
                cruel activities such as luwak coffee to our guests. If you are unsure whether a certain activity, food or practice 
                is animal-friendly, feel free to reach out for advice. We are also very eager to learn if there is something we have 
                overlooked on our side.
            </>
        ),
    }];

export default function Faq() {
    const [open, setOpen] = useState<Record<string, boolean>>({});

    const handleExpand = (sectionName : string) => {
        const isOpen = open[sectionName] === true;
        setOpen({...open, [sectionName] : !isOpen});
    }

    return (
        <section id="faq" className={styles.sectionBackground} itemScope itemType="https://schema.org/FAQPage">

            <h2 className="section-title">Common Questions</h2>
     
            {faqList.map((faq) => (
                <div key={faq.id} className={styles.faqItem} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                    <div className={styles.faqHeader}>
                        <SectionExpandButton
                            open={open[faq.id]}
                            onClick={() => handleExpand(faq.id)}
                        />
                        <h3 className={styles.faqQuestion} itemProp="name" onClick={() => handleExpand(faq.id)}>
                            {faq.question}
                        </h3>
                    </div>
                    <div className={`${styles.faqAnswerWrapper} ${open[faq.id] ? styles.expanded : ""}`}>
                    <div className={styles.faqAnswer} itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                        <p itemProp="text">
                            {faq.answer}
                        </p>
                    </div>
                    </div>
                </div>
            ))}
        </section>
    )
}
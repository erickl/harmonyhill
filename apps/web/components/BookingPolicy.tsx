'use client';

import { useState } from "react";
import styles from "./BookingPolicy.module.css";
import SectionExpandButton from "./SectionExpandButton";

export default function BookingPolicy() {
    const [open, setOpen] = useState<Record<string, boolean>>({});

    const handleExpand = (sectionName : string) => {
        const isOpen = open[sectionName] === true;
        setOpen({...open, [sectionName] : !isOpen}); 
    }

    return (
        <div className={styles.policyContent}>

            <div className={styles.policyHeader}>
                <SectionExpandButton 
                    open={open["paymentTerms"]}
                    onClick={() => handleExpand("paymentTerms")}
                />
               
                <h3 className={styles.policyHeaderTitle}>
                    Booking & Payment Terms
                </h3>
            </div>

            <div className={`${styles.policyBodyWrapper} ${open["paymentTerms"] ? styles.expanded : ""}`}>
                <div className={styles.policyBody}>
                    • <strong>Deposit</strong>: A <strong>50% deposit</strong> is required to secure your reservation. <br />
                    • <strong>Confirmation:</strong> Once we receive your request, we will send payment instructions via email
                    or WhatsApp.
                    Please complete the transfer within <strong>48 hours</strong> to confirm your stay.<br />
                    {/* • <strong>Final Balance:</strong> The remaining 50% is due <strong>30 days prior to arrival</strong>. 
                    Please  note that reservations may be  cancelled if the final payment is not received by this deadline.<br /> */}
                    • <strong>Final Balance:</strong> The remaining 50% must be settled <strong>latest one week before arrival</strong>.
                    {/* • <strong>Last-Minute Bookings:</strong> For reservations made within 30 days of check-in, <strong>full
                        payment</strong> is required within 24 hours to confirm the booking.<br />  */}
                </div>
            </div>

            <div className={styles.policyHeader}>
                <SectionExpandButton 
                    open={open["cancellationPolicy"]}
                    onClick={() => handleExpand("cancellationPolicy")}
                />
                <h3 className={styles.policyHeaderTitle}>
                    Cancellation Policy
                </h3>
            </div>
            
            <div className={`${styles.policyBodyWrapper} ${open["cancellationPolicy"] ? styles.expanded : ""}`}>
                <div className={styles.policyBody}>
                    • Deposits are refundable up to 30 days before your check-in date, minus a <strong>10% administrative
                        fee</strong> and any applicable bank charges.
                    {/* • No refunds will be issued for reasons related to wild life or power outages. */}
                </div>
            </div>

            <div className={styles.policyHeader}>
                <SectionExpandButton 
                    open={open["whatToExpect"]}
                    onClick={() => handleExpand("whatToExpect")}
                />
                <h3 className={styles.policyHeaderTitle}>
                    What To Expect
                </h3>
            </div>

            <div className={`${styles.policyBodyWrapper} ${open["whatToExpect"] ? styles.expanded : ""}`}>
                <div className={styles.policyBody}>
                    • <strong>Location:</strong> We are about <strong>30 minutes north of Ubud</strong> in a traditional village.<br />
                    • <strong>AC:</strong> Thanks to our highland elevation, evenings stay naturally cool. The villas are designed for open airflow and ceiling fans instead of AC.<br />
                    • <strong>Meals:</strong> We are <strong>100% vegan</strong> and all our dishes are plant-based.<br />
                    • <strong>Local wildlife:</strong> We are <strong>sometimes visited by cicadas</strong>. They're about the size of your thumb but they
                    screech at impressively high volume. Guests should be prepared to hear them a few hours per day. <br />
                    • <strong>Menu:</strong> Our menu evolves with the seasons and nearly all our products are locally sourced. We are building a food garden, which provides jackfruit, durian, passion fruit,
                                        chaya (the miracle spinach tree) amongst other treasures<br />
                    • <strong>Fluffly friends:</strong> The largest and furriest creatures you're likely to encounter are our
                            four Bali kittens - all foundlings who found their way into our hearts<br />
                </div>
            </div>

            <br /> <br />
            <br /> <br />
        </div>
    );
}
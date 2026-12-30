import styles from "./WhatTheySay.module.css";

const reviews = [{
    text: "Our Experience with Harmony Hill was extraordinary... All the vegan meals were worth trying, we especially loved their cookies",
    name: "Maciej",
    source: "Google",
    link: "https://maps.app.goo.gl/Ky2H221M9KqW7iPk8",
}, {
    text: "I stayed here for a month and honestly wish I could have stayed even longer… the view is incredible, and the whole place feels peaceful, cozy, and special. Everyone was incredibly kind, responsive, and helpful with absolutely everything — organizing trips and activities, answering questions, giving recommendations, and always making sure I felt well taken care of. The food was also fantastic…  all genuinely delicious and made with a lot of care.",
    name: "Cosima",
    source: "Google",
    link: "https://maps.app.goo.gl/uxHjh4jEDhyBEKrbA",
}, {
    text: "As vegans, we were excited for some amazing vegan food and Harmony Hill did not disappoint. Made's food was home cooking presented in the manner of what you would find in a 5 Star restaurant. Dewa made sure at all times to provide a level of service that frankly we found surprising.",
    name: "Cherie",
    source: "Google",
    link: "https://maps.app.goo.gl/XDUhxwgoo88QtZmH6",
}, {
    text: "I stayed here for a month and honestly wish I could have stayed even longer… the view is incredible, and the whole place feels peaceful, cozy, and special. Everyone was incredibly kind, responsive, and helpful with absolutely everything — organizing trips and activities, answering questions, giving recommendations, and always making sure I felt well taken care of. The food was also fantastic…  all genuinely delicious and made with a lot of care.",
    name: "Łukasz",
    source: "Google",
    link: "https://maps.app.goo.gl/3TFLHcWaKXKqGtuh8",
}, {
    text: "We loved everything from the food to the cats that visit us when we wake up. We have never tried vegan food and it made us want to try it again because the food was really good",
    name: "Sofia",
    source: "Google",
    link: "https://maps.app.goo.gl/eq9KBfS4x5nnHHPA6",
}, {
    text: "5 stars! Harmony hill is by far the best place I have ever stayed! Everything has so much thought put into it. Beautiful rooms and surrounded by nature. The food was fresh and delicious. The staff was so nice and welcoming. I can't wait to come back!",
    name: "Krysta",
    source: "Google",
    link: "https://maps.app.goo.gl/efjBvQLhoLpprLUh9",
}, {
    text: "The food is prepared fresh with local produce found in the markets and taste amazing. The customer service was superb, we have been truly well looked after. Cannot recommend this place enough - our only regret is not staying longer",
    name: "Wojciech",
    source: "Google",
    link: "https://maps.app.goo.gl/SKQVSLcsV16MgXDq6",
}, {
    text: "Our needs however tricky were met with joy and real good humour. The children loved the location but most of all they loved the people taking care of us. It is a fantastic spot. There is no reason to leave the house, however if you do there is much beauty to see",
    name: "Polly",
    source: "Google",
    link: "https://maps.app.goo.gl/tzJNH8MWpUtdWVov6",
}, {
    text: "This place is absolutely stunning — truly nestled in the most beautiful jungle. They really go the extra mile… Breakfast included some excellent vegan options — we’re not vegan, but we loved every dish! They were very helpful in arranging tours, massages, drivers, and anything else we needed to make our stay unforgettable. We would definitely love to come back!",
    name: "Rox",
    source: "Google",
    link: "https://maps.app.goo.gl/Gp2hG5qKF3MtcLdJA",
}, {
    text: "Harmony Hill is a truly magical place. It’s the kind of place where you instantly slow down and breathe a little deeper. What made our stay so memorable was the kindness and thoughtfulness of the team. They went above and beyond to make my husband’s birthday feel really special with little touches we’ll never forget. The children adored the friendly cats and had so much fun at the towel-folding workshop, Harmony Hill is not just a beautiful place to stay—it’s an experience filled with care, creativity, and heart. We can’t wait to return",
    name: "Rosie",
    source: "Google",
    link: "https://maps.app.goo.gl/ds6Cjh1joC4hJm959",
}, {
    text: "What an idyllic place to relax and enjoy nature!  We absolutely loved  our 3 night stay at Harmony Hill and felt very looked after by the kind, friendly attentive staff. We are not vegans or vegetarians but found the food very delicious and nourishing.  If you are a lover of nature and want a relaxing escape from the Hustle & Bustle then Harmony Hill is the perfect place for this! ",
    name: "Faith",
    source: "Google",
    link: "https://maps.app.goo.gl/JJEUuubFdMRvE7DY8",
}, {
    text: "Harmony Hill is a hidden gem—so serene, so beautiful, and the perfect place to truly unwind. Surrounded by lush nature and peaceful energy, it felt like a sanctuary tucked away from the world. The staff were incredibly warm, thoughtful, and attentive. One of the highlights of our stay was the guided walking tour through the nearby village—it was such a special way to connect with the local culture and landscape. If you’re craving peace, beauty, and heartfelt hospitality, Harmony Hill delivers it all. We left feeling rested, inspired, and already dreaming of our next visit",
    name: "Novita",
    source: "Google",
    link: "https://maps.app.goo.gl/4LzmNcYsomcHsfkL7",
}];

export default function WhatTheySay() {
    return (
        <section id="what-they-say" className={styles.reviewsSection}>
            <h2 className={`section-title ${styles.title}`}>What they say about Harmony Hill</h2>

            <ul className={styles.reviewList}>
                {reviews.map((review) => (
                    <li key={review.name} className={styles.review}>
                        <p className={styles.reviewText}>{review.text}</p>
                        <div className={styles.reviewName}>{review.name}</div>
                        <a
                            href={review.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="green-link"
                            aria-label={`Read the review by ${review.name} on ${review.source}`}
                        >
                            {review.source};
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

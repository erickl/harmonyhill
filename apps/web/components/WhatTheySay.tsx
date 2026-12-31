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
}, {
    text: "This was such a magical & unforgettable experience. The view from the deck is incredible to wake up to each morning. The food was divine. The staff were so sweet & helpful & friendly",
    name: "Briana",
    source: "Google",
    link: "https://maps.app.goo.gl/m3uDQVXu5v1Yb8tXA",
}, {
    text: "If you are looking for the perfect nature immersion in Bali, look no further than Harmony Hill and The Jungle Nook …. Most notable is the food. For all foodies this place is perfection on a plate. Every dish is crafted delicious art. We cannot express how amazing this place is to stay and how at home we felt with this team",
    name: "Beth",
    source: "Google",
    link: "https://maps.app.goo.gl/4dWNTcZVbgGZaob88",
}, {
    text: "I absolutely loved my stay at Harmony Hill! Everything was so beautifully designed and presented. I felt so relaxed and connected to nature. The food was delicious, the staff were happy to help with anything I needed, communication was easy and clear throughout, and the cats were super sweet. I stayed for 3 nights, and it felt a little short",
    name: "Cat",
    source: "Google",
    link: "https://maps.app.goo.gl/PTjnbiVJvrzfd8Dr5",
}, {
    text: "An absolute gem. We felt right at home from the beginning. The place is gorgeous from the divine bath and waking up with the doors open to jungle views, like something out of a dream! The vegan food and hospitality was incredible: fresh, delicious and healthy!",
    name: "Christina",
    source: "Google",
    link: "https://maps.app.goo.gl/G8T8BYz3AD9ung2w6",
}, {
    text: "Stayed here 5 days and wishing it was longer. Truly the best accommodation so far on Bali. Amazing view, super hospitality and great cottage",
    name: "Tom",
    source: "Google",
    link: "https://maps.app.goo.gl/Ep8PK5rGeRhAcV2DA",
}, {
    text: "Came here for 3 nights and loved every second of it! It’s one of those places that looks great in photos but even more beautiful in person... Definitely want to come back to this little slice of heaven",
    name: "Celine",
    source: "Google",
    link: "https://maps.app.goo.gl/H5iz5QqRDXbNbXU2A",
}, {
    text: "We had a magical time staying at the Jungle Nook. Dewa and the the whole team made us feel incredibly welcome.. The Nook is even more beautiful than in the photos - I've stayed in dozens of AirBnBs over the years and this place is exceptional. It's simultaneously peaceful and secluded, whilst still feeling like you're in the "action" of the jungle",
    name: "Will",
    source: "Google",
    link: "https://maps.app.goo.gl/pFRU13naJSdEkmjz9",
}, {
    text: "Harmony Hill was honestly one of the highlights of my time in Bali. The space is so beautiful and peaceful — the kind of place where you instantly feel calmer the moment you arrive. What really stood out though was the people. And the food… wow. The chef is truly talented. As a vegan, I felt so looked after — some of the best vegan meals I had in Bali. I’m really grateful for my time here",
    name: "Amélie",
    source: "Google",
    link: "https://maps.app.goo.gl/bqHo8u7eGPmecGRV6",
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

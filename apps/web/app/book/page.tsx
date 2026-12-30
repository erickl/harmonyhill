import MangoBooking from "@/components/MangoBooking";
import BookingPolicy from "@/components/BookingPolicy";
import Carousel from "@/components/Carousel";
import WhatsAppButton from "@/components/WhatsAppButton";
import EmailButton from "@/components/EmailButton";

export const metadata = {
    title: 'Book Your Stay | Harmony Hill Bali',
    description: 'Check availability and book your stay at Harmony Hill, a vegan boutique hotel north of Ubud, Bali. Homecooked plant-based breakfast included.',
    alternates: {
        canonical: '/book',
    },
}

const images = [
    { src: '/images/pool-deck-view.avif',      alt: 'Infinity Pool',             aspectRatio: "16/7" },
    { src: '/images/bdr-3-villa-1.avif',       alt: 'bed room',                  aspectRatio: "16/7" },
    { src: '/images/living-room-villa-1.avif', alt: 'spacious living room',      aspectRatio: "16/7" },
    { src: '/images/villa-1-taking-bath.avif', alt: 'luxurious copper bath tub', aspectRatio: "16/7" },
    { src: '/images/infinity-pool-view.avif',  alt: 'jungle infinity pool',      aspectRatio: "16/7" },
];

const mainContainerStyle = {
    width: "min(100%, 900px)",
    margin: "0 auto",
    marginLeft: "auto",
    marginRight: "auto",
    fontSize:"1.1rem"
}

export default function Book() {
    return (
        <main>
            <div style={mainContainerStyle}>
                <Carousel
                    style={{marginTop:"3.5rem"}}
                    images={images} 
                    options={{rounded: false}} 
                />
                <div>
                    <h1 style={{marginLeft:"1rem", marginRight:"1rem"}}>
                        Book Your Stay
                    </h1>
                    <div  style={{marginLeft:"1rem", marginRight:"1rem"}}>
                        Please enter your dates below to see availability. We cannot wait to welcome you!
                    </div>
                    {/* <SirvoyBooking /> */}

                    <MangoBooking />

                    <div style={{marginLeft: "1rem"}}>
                        Any questions? Please don't hesitate to contact us
                        <div style={{display:"flex", flexDirection:"row", alignItems: "center"}}>
                            <WhatsAppButton />
                            <EmailButton />
                        </div>
                    </div>

                    <br />

                    <BookingPolicy />
                </div>
            </div>
        </main>
    );
}
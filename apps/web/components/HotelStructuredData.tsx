// Invisible schema.org data (JSON-LD) that describes the hotel to search engines and LLMs.
// Keep it in sync with what the site says, and with our Google Business listing.
const baseUrl = 'https://www.harmonyhillbali.com';

const amenity = (name: string, description?: string) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
    ...(description && { description }),
});

const kingBeds = (numberOfBeds: number) => ({
    '@type': 'BedDetails',
    typeOfBed: 'King',
    numberOfBeds,
});

const maxGuests = (maxValue: number) => ({
    '@type': 'QuantitativeValue',
    maxValue,
    unitCode: 'C62', // "one", i.e. a plain count
});

const hotel = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': `${baseUrl}/#hotel`,
    name: 'Harmony Hill',
    description: 'Plant-based boutique hotel and villas north of Ubud, Bali, with jungle and rice field views.',
    url: baseUrl,
    logo: `${baseUrl}/images/logo-colorful.png`,
    image: [
        `${baseUrl}/images/infinity-pool-jungle-view.avif`,
        `${baseUrl}/images/hh-drone-front-2.avif`,
        `${baseUrl}/images/nook-bed-view.avif`,
    ],
    telephone: '+6287789040323',
    email: 'harmonyhillbali@gmail.com',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Manik Tawang, Manukaya, Kec. Tampaksiring',
        addressLocality: 'Kabupaten Gianyar',
        addressRegion: 'Bali',
        postalCode: '80552',
        addressCountry: 'ID',
    },
    geo: {
        '@type': 'GeoCoordinates',
        latitude: -8.4231944,
        longitude: 115.321546,
    },
    hasMap: 'https://maps.app.goo.gl/CQWqgPz2JoxfKxji8',
    sameAs: [
        'https://www.instagram.com/harmonyhill.bali',
        'https://www.facebook.com/profile.php?id=61564303381449',
        'https://id.pinterest.com/harmonyhillbali/',
    ],
    checkinTime: '14:00',
    checkoutTime: '11:00',
    amenityFeature: [
        amenity('Free Wi-Fi'),
        amenity('Free parking', 'Scooter parking, plus one car spot that requires advance notice.'),
        amenity('Breakfast included', 'Homecooked, 100% plant-based breakfast.'),
        amenity('100% vegan kitchen'),
        amenity('Private chef'),
        amenity('Childminding service', 'Available at extra cost.'),
    ],
    containsPlace: [{
        '@type': 'Accommodation',
        '@id': `${baseUrl}/#harmony-hill-villa`,
        name: 'Harmony Hill villa',
        description: 'Three-bedroom villa with a wooden deck and private infinity pool overlooking rice paddies and jungle valley.',
        url: `${baseUrl}/harmonyhill-gallery`,
        image: `${baseUrl}/images/infinity-pool-view.avif`,
        numberOfBedrooms: 3,
        numberOfBathroomsTotal: 3,
        occupancy: maxGuests(6),
        bed: kingBeds(3),
        amenityFeature: [
            amenity('Private infinity pool'),
            amenity('Private chef'),
            amenity('Private kitchen'),
            amenity('Ensuite bathrooms'),
            amenity('Deck'),
        ],
    }, {
        '@type': 'Accommodation',
        '@id': `${baseUrl}/#jungle-nook`,
        name: 'The Jungle Nook',
        description: 'One-bedroom cottage with a copper bathtub and a private wooden deck overlooking the valley.',
        url: `${baseUrl}/junglenook-gallery`,
        image: `${baseUrl}/images/nook-deck-view.avif`,
        numberOfBedrooms: 1,
        numberOfBathroomsTotal: 1,
        occupancy: maxGuests(2),
        bed: kingBeds(1),
        amenityFeature: [
            amenity('Private chef'),
            amenity('Private kitchen'),
            amenity('Ensuite bathroom with copper bathtub'),
            amenity('Private deck'),
        ],
    }],
};

export default function HotelStructuredData() {
    return (
        <script
            type="application/ld+json"
            // Escape "<" so the content can never close the script tag
            dangerouslySetInnerHTML={{ __html: JSON.stringify(hotel).replace(/</g, '\\u003c') }}
        />
    );
}

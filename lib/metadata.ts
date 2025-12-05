import type { Metadata } from 'next';

export const siteMetadata = {
    title: 'Madan Dental - Your #1 Choice for a Healthy Smile',
    description: 'Experience luxury dental care in our modern clinic with sky blue comfort and golden service excellence. Trusted by 1000+ patients with 15+ years of experience.',
    url: 'https://madandental.com',
    siteName: 'Madan Dental',
    locale: 'en_US',
    type: 'website',
    phone: '+1 (234) 567-890',
    email: 'info@madandental.com',
    address: '123 Dental Street, City, State 12345',
    openingHours: 'Mo-Fr 09:00-18:00, Sa 10:00-16:00',
};

export const generateMetadata = (): Metadata => {
    return {
        title: siteMetadata.title,
        description: siteMetadata.description,
        keywords: [
            'dental clinic',
            'dentist',
            'cosmetic dentistry',
            'dental implants',
            'teeth whitening',
            'orthodontics',
            'preventive care',
            'root canal',
            'pediatric dentistry',
            'family dentist',
            'modern dental care',
            'sky blue dental chairs',
            'luxury dental clinic',
        ],
        authors: [{ name: 'Madan Dental' }],
        creator: 'Madan Dental',
        publisher: 'Madan Dental',
        formatDetection: {
            email: false,
            address: false,
            telephone: false,
        },
        metadataBase: new URL(siteMetadata.url),
        alternates: {
            canonical: '/',
        },
        openGraph: {
            title: siteMetadata.title,
            description: siteMetadata.description,
            url: siteMetadata.url,
            siteName: siteMetadata.siteName,
            locale: siteMetadata.locale,
            type: 'website',
            images: [
                {
                    url: '/og-image.jpg',
                    width: 1200,
                    height: 630,
                    alt: 'Madan Dental - Modern Dental Clinic',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: siteMetadata.title,
            description: siteMetadata.description,
            images: ['/og-image.jpg'],
            creator: '@madandental',
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        verification: {
            google: 'your-google-verification-code',
            // yandex: 'your-yandex-verification-code',
            // bing: 'your-bing-verification-code',
        },
    };
};

export const generateLocalBusinessSchema = () => {
    return {
        '@context': 'https://schema.org',
        '@type': 'Dentist',
        name: siteMetadata.siteName,
        description: siteMetadata.description,
        url: siteMetadata.url,
        telephone: siteMetadata.phone,
        email: siteMetadata.email,
        address: {
            '@type': 'PostalAddress',
            streetAddress: '123 Dental Street',
            addressLocality: 'City',
            addressRegion: 'State',
            postalCode: '12345',
            addressCountry: 'US',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: '40.7128',
            longitude: '-74.0060',
        },
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                opens: '09:00',
                closes: '18:00',
            },
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: 'Saturday',
                opens: '10:00',
                closes: '16:00',
            },
        ],
        priceRange: '$$',
        image: `${siteMetadata.url}/hero-image.jpg`,
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '5',
            reviewCount: '1000',
        },
        sameAs: [
            'https://www.facebook.com/madandental',
            'https://www.instagram.com/madandental',
            'https://twitter.com/madandental',
            'https://www.linkedin.com/company/madandental',
        ],
    };
};

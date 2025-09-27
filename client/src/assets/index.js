// import logoBlack from "./images/logo/YEENOLOW.svg";
import blackLogo from "./images/appLogo/BLACKYINOLOW.svg"
import whiteLogo from "./images/appLogo/WHITEYINOLOW.svg"
import FirstBanner from "./images/banner/FirstBanner.webp";
// import logoWhite from "./images/logo/YEENOLOW_white_logo.svg";
import woman1 from "./images/dress/Everyday_Core_Legging_Carmine_5_800x.jpg";
import woman2 from "./images/dress/OliviaSculptBraCarmine6_800x.jpg";
import woman3 from "./images/dress/ELMTSJacketWhddite1_2000x.webp";
import womenCategory from  "./images/dress/W_Bras.webp";
import middleBanner0 from "./images/banner/MiddleBanner0.webp"
import middleBanner1 from "./images/banner/middleBanner1.webp"
import collectionMenImage from "./images/dress/collectionsMen.webp"
import { CiMail } from "react-icons/ci";

// /home/alaskaboi/git-projects/yenolow/client/src/assets/images/dress/collectionsMen.webp
export {
    // logoBlack,
    // logoWhite,
    FirstBanner,
    woman1,
    woman2,
    woman3,
    middleBanner0,
    middleBanner1,
    blackLogo, 
    whiteLogo
};

export const products = [
    {
    id: 1,
    name: "Apex Vault Short",
    slug: "short sleeve shirt",
    price: 60,
    defaultColor: "TACTICAL LOVE",
    size: ['S', 'M', 'L','XL'],
    createdAt: "2025-08-05T12:00:00Z", // <-- Add this (ISO format preferred)
    material: [
      '85% Polyamide, 15% Spandex',
      'Hand to dry',
      'Cold wash',
      'Do not iron',
      'Do not tumble dry'
    ],
     fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
    description: 'The AeroFlex Tank is designed for peak output and unrestricted movement. Engineered from a lightweight, ultra-smooth nylon-elastane blend, this tank delivers breathable support with four-way stretch that moves with you-never against you. The AeroFlex Tank is designed for peak output and unrestricted movement. Engineered from a lightweight, ultra-smooth nylon-elastane blend, this tank delivers breathable support with four-way stretch that moves with you-never against you.',
    highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
    ],
    tags: ["wig", "heels"],
    productLine: "Men's short sleeve shirt",
    
    colors: [
      {
        name: "TACTICAL LOVE",
        hex: "#00FF00", // optional
        images: [woman3, woman1, collectionMenImage]
      },
      {
        name: "Red",
        hex: "#FF0000",
        images: [woman1, woman3, collectionMenImage]
      }
    ]
    },
    {
        id: 2,
        name: "Aeroflex Vault Tank",
        slug: "Training short",
        price: 200,
        // color: "Yellow",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['XXL', 'S', 'L'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
        fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["wig", "heels"],
        productLine: "Men's Training short",

        defaultColor: "Green",

        colors: [
      
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 3,
        name: "Amplify Contour legging",
        slug: "Contour-legging-extra",
        price: 200,
        // color: "Blue",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['M', 'L','XL'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["wig", "heels"],
        productLine: "Women's Tenacity Strappy Bra",
        defaultColor: "Yellow",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        
        
        ]

    },

    {
        id: 4,
        name: "Longe Shorts",
        slug: "Mens-shorts-sexy",
        price: 200,
        // color: "Pink",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['L','XL'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["shoe", "socks"],
        productLine: "Women's Tenacity Strappy Bra",
        defaultColor: "Red",

        colors: [
    
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 5,
        name: "Maximun Pleasure",
        slug: "Ladies-underwear-sex",
        price: 200,
        // color: "Black",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S', 'M','XL'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["shoe", "socks"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Green",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
      
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 6,
        name: "Tight Jeans",
        slug: "Jeans-vintage-blue",
        price: 60,
        // color: "Pink",
        // colors: ["Red", "Pink"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['L'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["shoe", "socks"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Blue",

        colors: [
        
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 7,
        name: "Double TSA Standard",
        slug: "Double-trouble-wide-anniversayy",
        price: 200,
        // color: "Red",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S', 'M'],
        createdAt: "2025-03-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["shoe", "socks"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Pink",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
       
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
       
        ]

    },

    {
        id: 8,
        name: "Baggie Wear Fashionista",
        slug: "Baggie-Wear-Fashionista",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S', 'XL'],
        createdAt: "2025-02-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["shoe", "socks"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Yellow",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
      
        ]

    },

    {
        id: 9,
        name: "Louis Andor Man",
        slug: "Louis-Andor-Man",
        price: 200,
        // color: "Blue",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S', 'M', 'L','XL', 'XXL'],
        createdAt: "2025-01-09T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["underwear", "sleeve"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Black",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 10,
        name: "Mini skits Shorts",
        slug: "Mini-skits-Shorts",
        price: 200,
        // color: "Pink",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['M', 'XL', 'XXL'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["underwear", "sleeve"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Black",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 11,
        name: "Revive legos",
        slug: "Trapper-size-wear-men-sexy",
        price: 60,
        // color: "Brown",
        // colors: ["Red", "Green", "Brown"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['M', 'L','XL','XXL'],
        createdAt: "2025-04-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["underwear", "sleeve"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Green",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 12,
        name: "Elmts qarter zip",
        slug: "Elmts-qarter-zip",
        price: 200,
        // color: "Red",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S', 'L'],
        createdAt: "2025-04-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["Bra", "gym"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Blue",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

    {
        id: 13,
        name: "Three pillar heavyweight hoodie",
        slug: "Three-pillar-heavyweight-hoodie",
        price: 200,
        // color: "Pink",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['M', 'L',],
        createdAt: "2025-07-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["Bra", "gym"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Red",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]


    },

    {
        id: 14,
        name: "Power Long Sleeve",
        slug: "Power-Long-Sleeve",
        price: 200,
        // color: "Yellow",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S','L'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["Bra", "gym"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Pink",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 15,
        name: "South Dakoto rail",
        slug: "South-Dakota-Anthem",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["condom", "shorts"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Black",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 16,
        name: "Basics Long Sleeve",
        slug: "Basics_Long_Sleeve",
        price: 60,
        // color: "Green",
        // colors: ["Red", "Green"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['XL'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["condom", "shorts"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Blue",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 17,
        name: "Marvel Shorts",
        slug: "Longe_Shorts",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['M', 'L'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["casual", "shorts"],
        productLine: "Women's Tenacity Strappy Bra",
        defaultColor: "Yellow",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 18,
        name: "Jacket Shorts",
        slug: "Jackie-Clan-Anniversay",
        price: 200,
        // color: "Red",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S', 'L','XL'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["casual", "shorts"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Green",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 19,
        name: "Top Gun Refurbish",
        slug: "Top-Gun-Refurbish",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: [ 'XXL','XL'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["casual", "leggings"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Yellow",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 20,
        name: "Boys Men designer",
        slug: "Boys-Men-designer",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['S'],
        createdAt: "2025-07-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["casual", "leggings"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Pink",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 21,
        name: "Medium Wear prada",
        slug: "Medium-Wear-prada",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['XL'],
        createdAt: "2025-05-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["casual", "leggings"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Black",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 22,
        name: "Elite swfit short 5",
        slug: "Elite-swfit-shorts-men-hero",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['XXL'],
        createdAt: "2025-01-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["casual", "leggings"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Blue",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },
    {
        id: 23,
        name: "Ranger Dango maxwels",
        slug: "Ranger-Dango-maxwels",
        price: 200,
        // color: "Green",
        // colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        // images: [woman3,woman1,collectionMenImage, woman1, woman3],
        size: ['M', 'L'],
        createdAt: "2025-09-05T12:00:00Z", // <-- Add this (ISO format preferred)
        material: [
            '85% Polyamide, 15% Spandex',
            'We recommend washing inside-out on cold setting',
            'Hand to dry'
        ],
         fit: [
            'This item has a slim fit.',
            'Narrow cut, tapered waist, fitted appearance',
            'Zac is 6"/185.4, wearing a size XL with a 48/122c, chest'
        ],
        description: 'Our Basics line features a premium soft fabric, with added quick-dry technology, making it the perfect basic to add to your wardrobe. This Basics Baby Tee is perfect for building the foundation of your gym outfits. The double layered front makes the piece even more versatile and wearable for everyday life. ',
        highlights: [
        'Four way stretch',
        'Bonded seams for reduced friction',
        'Silver reflective logo on the back nick and side'
        ],
        tags: ["casual", "leggings"],
        productLine: "Women's Tenacity Strappy Bra",

        defaultColor: "Red",

        colors: [
        {
            name: "Yellow",
            hex: "#FFFF00",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Red",
            hex: "#FF0000",
            images: [woman3, collectionMenImage, woman1]
        },
        {
            name: "Green",
            hex: "#00FF00",
            images: [collectionMenImage, woman1, woman3]
        },
        {
            name: "Black",
            hex: "#000000",
            images: [woman1, woman3, collectionMenImage]
        },
        {
            name: "Pink",
            hex: "#FFC0CB",
            images: [woman3, woman1, collectionMenImage]
        },
        {
            name: "Blue",
            hex: "#0000FF",
            images: [collectionMenImage, woman3, woman1]
        }
        ]

    },

];

export const collectionsWomen = [
    {
        id: 1,
        name: "Basic Long Sleeve",
        price: 60,
        collections: "BRAS",
        img: [womenCategory,womenCategory],
    },
    {
        id: 2,
        name: "Longe Shorts",
        price: 200,
        colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        collections: "LEGGINGS",
        img: [womenCategory,womenCategory],
    },
    {
        id: 3,
        name: "Basic Long Sleeve",
        price: 60,
        colors: ["Red"],
        collections: "SHORTS",
        img: [womenCategory,womenCategory],
    },
    {
        id: 4,
        name: "Longe Shorts",
        price: 200,
        colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        collections: "PANTS",
        img: [womenCategory,womenCategory],
    },
    {
        id: 5,
        name: "Basic Long Sleeve",
        price: 60,
        colors: ["Red"],
        collections: "JACKETS",
        img: [womenCategory,womenCategory],
    },
    {
        id: 6,
        name: "Longe Shorts",
        price: 200,
        colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        collections: "SHIRTS",
        img: [womenCategory,womenCategory],
    },
] 


export const collectionsMen = [
    {
        id: 1,
        name: "Basic Long Sleeve",
        price: 60,
        collections: "TANKS",
        img: [collectionMenImage,collectionMenImage],
    },
    {
        id: 2,
        name: "Longe Shorts",
        price: 200,
        colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        collections: "HOODIES",
        img: [collectionMenImage,collectionMenImage],
    },
    {
        id: 3,
        name: "Basic Long Sleeve",
        price: 60,
        colors: ["Red"],
        collections: "SHORTS",
        img: [collectionMenImage,collectionMenImage],
    },
    {
        id: 4,
        name: "Longe Shorts",
        price: 200,
        colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        collections: "PANTS",
        img: [collectionMenImage,collectionMenImage],
    },
    {
        id: 5,
        name: "Basic Long Sleeve",
        price: 60,
        colors: ["Red"],
        collections: "WORKOUT",
        img: [collectionMenImage,collectionMenImage],
    },
    {
        id: 6,
        name: "Longe Shorts",
        price: 200,
        colors: ["Red", "Green", "Yellow", "Black", "Pink", "Blue"],
        collections: "SHIRTS",
        img: [collectionMenImage,collectionMenImage],
    },
] 






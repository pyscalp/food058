/**
 * @typedef {Object} NavLinkItem
 * @property {string} name - The display name of the navigation link.
 * @property {string} path - The path for the navigation link.
 */

/**
 * @type {NavLinkItem[]}
 */
export const NAV_LINKS = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

/**
 * @typedef {Object} SocialLinkItem
 * @property {string} name - The name of the social media platform.
 * @property {string} url - The URL to the social media profile.
 * @property {string} icon - The Lucide icon name (string representation).
 */

/**
 * @type {SocialLinkItem[]}
 */
export const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://facebook.com/jakasamudra', icon: 'Facebook' },
  { name: 'Instagram', url: 'https://instagram.com/jakasamudra', icon: 'Instagram' },
  { name: 'WhatsApp', url: 'https://wa.me/6281234567890', icon: 'Phone' }, // Using Phone for WhatsApp
];

/**
 * @typedef {Object} BusinessInfo
 * @property {string} address - The business address.
 * @property {string} phone - The business phone number.
 * @property {string} email - The business email address.
 * @property {string[]} hours - Array of opening hours.
 */

/**
 * @type {BusinessInfo}
 */
export const BUSINESS_INFO = {
  address: 'Jl. Kenangan Indah No. 123, Jakarta Selatan',
  phone: '+62 812-3456-7890',
  email: 'info@jakasamudra.com',
  hours: [
    'Senin - Jumat: 10:00 - 22:00',
    'Sabtu - Minggu: 09:00 - 23:00',
  ],
};

/**
 * @typedef {Object} GalleryImage
 * @property {string} src - The source path of the image.
 * @property {string} alt - The alt text for the image.
 * @property {string} category - The category of the image.
 */

/**
 * @type {GalleryImage[]}
 */
export const GALLERY_IMAGES = [
  { src: '/images/gallery-1.svg', alt: 'Nasi Goreng Spesial', category: 'Makanan Utama' },
  { src: '/images/gallery-2.svg', alt: 'Ayam Bakar Madu', category: 'Makanan Utama' },
  { src: '/images/gallery-3.svg', alt: 'Soto Betawi', category: 'Makanan Utama' },
  { src: '/images/gallery-4.svg', alt: 'Interior Warung Makan', category: 'Suasana' },
  { src: '/images/gallery-5.svg', alt: 'Aneka Sambal', category: 'Pelengkap' },
  { src: '/images/gallery-6.svg', alt: 'Es Teh Manis', category: 'Minuman' },
  { src: '/images/gallery-1.svg', alt: 'Gado-gado', category: 'Makanan Utama' },
  { src: '/images/gallery-2.svg', alt: 'Sate Ayam', category: 'Makanan Utama' },
];
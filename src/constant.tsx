
import React from 'react';
import type { UserPersona, Product, Attribute } from './types';

// Avatars
const GautamAvatar = (props: any) => (
    <svg width="100" height="100" viewBox="0 0 125 119" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g clipPath="url(#clip0_Gautam)">
        <path d="M103.854 118.528C103.854 118.528 128.892 90.697 122.998 56.417C117.104 22.137 83.278 19.387 64.986 19.387C46.694 19.387 19.85 22.137 13.956 56.417C8.062 90.697 33.1 118.528 33.1 118.528" fill="#5A6474"/>
        <path d="M99.6387 72.887C99.6387 72.887 113.889 83.507 92.6567 101.907C71.4247 120.307 43.1977 120.307 22.4047 101.907C1.6117 83.507 14.9437 72.887 14.9437 72.887" fill="#3D4552"/>
        <path d="M63.473 66.828C83.237 66.828 98.665 51.588 98.665 32.068C98.665 12.548 83.237 -2.692 63.473 -2.692C43.709 -2.692 28.281 12.548 28.281 32.068C28.281 51.588 43.709 66.828 63.473 66.828Z" fill="#F0D4C9"/>
        <path d="M84.3413 22.842C86.2193 22.842 87.7473 19.962 87.7473 16.59C87.7473 13.218 86.2193 10.338 84.3413 10.338C82.4633 10.338 80.9353 13.218 80.9353 16.59C80.9353 19.962 82.4633 22.842 84.3413 22.842Z" fill="#4B332E"/>
        <path d="M43.0459 22.842C44.9239 22.842 46.4519 19.962 46.4519 16.59C46.4519 13.218 44.9239 10.338 43.0459 10.338C41.1679 10.338 39.6399 13.218 39.6399 16.59C39.6399 19.962 41.1679 22.842 43.0459 22.842Z" fill="#4B332E"/>
        <path d="M72.0469 11.23C72.0469 11.23 72.4869 3.09 63.6929 3.09C54.8989 3.09 54.4589 11.23 54.4589 11.23" stroke="#4B332E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M96.4866 33.682C96.4866 33.682 92.5266 31.642 86.5146 32.322C79.8626 33.072 75.3426 34.122 75.3426 34.122" stroke="#4B332E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30.4609 33.682C30.4609 33.682 34.4209 31.642 40.4329 32.322C47.0849 33.072 51.6049 34.122 51.6049 34.122" stroke="#4B332E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M85.7369 32.068C85.7369 36.378 75.5609 39.868 63.4739 39.868C51.3869 39.868 41.2099 36.378 41.2099 32.068C41.2099 27.758 51.3869 24.268 63.4739 24.268C75.5609 24.268 85.7369 27.758 85.7369 32.068Z" fill="#4B332E"/>
        <path d="M82.8906 32.068L44.0566 32.068" stroke="#F0D4C9" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M63.4741 55.486C63.4741 55.486 67.8741 58.726 73.5481 55.486" stroke="#4B332E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M68.5586 45.478C68.5586 45.478 69.6486 43.158 66.8686 42.718C64.0886 42.278 63.4746 44.598 63.4746 44.598" stroke="#4B332E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M89.3789 26.69C89.3789 26.69 98.4489 32.07 94.7089 39.87C90.9689 47.67 84.1289 45.48 84.1289 45.48" stroke="#4B332E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M37.5684 26.69C37.5684 26.69 28.4984 32.07 32.2384 39.87C35.9784 47.67 42.8184 45.48 42.8184 45.48" stroke="#4B332E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M63.473 19.388C78.337 -1.742 101.905 5.568 101.905 5.568C101.905 5.568 93.937 25.128 63.473 19.388Z" fill="#4B332E"/>
        <path d="M63.4739 19.388C48.6099 -1.742 25.0419 5.568 25.0419 5.568C25.0419 5.568 33.0099 25.128 63.4739 19.388Z" fill="#4B332E"/>
        </g>
        <defs>
        <clipPath id="clip0_Gautam">
        <rect width="125" height="118.528" fill="white"/>
        </clipPath>
        </defs>
    </svg>
);

const JhanviAvatar = (props: any) => (
    <svg width="100" height="100" viewBox="0 0 120 122" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g clipPath="url(#clip0_Jhanvi)">
        <path d="M99.6387 121.728C99.6387 121.728 123.892 94.697 118.238 61.417C112.584 28.137 79.991 25.387 62.486 25.387C44.981 25.387 19.065 28.137 13.411 61.417C7.757 94.697 31.956 121.728 31.956 121.728" fill="#5A6474"/>
        <path d="M62.249 71.972C81.245 71.972 96.082 57.135 96.082 38.139C96.082 19.143 81.245 4.306 62.249 4.306C43.253 4.306 28.416 19.143 28.416 38.139C28.416 57.135 43.253 71.972 62.249 71.972Z" fill="#F0D4C9"/>
        <path d="M95.421 82.593C95.421 82.593 109.111 92.833 88.736 110.613C68.361 128.393 41.246 128.393 21.287 110.613C1.328 92.833 14.331 82.593 14.331 82.593" fill="#3D4552"/>
        <path d="M102.324 38.139C102.324 57.903 84.18 73.331 64.15 73.331C44.12 73.331 25.976 57.903 25.976 38.139C25.976 18.375 44.12 2.947 64.15 2.947C84.18 2.947 102.324 18.375 102.324 38.139Z" fill="#C5B6E2"/>
        <path d="M83.09 28.986C83.09 28.986 86.83 23.386 78.43 23.386C70.03 23.386 69.59 28.986 69.59 28.986" stroke="#1E1E1E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M49.2314 28.986C49.2314 28.986 52.9714 23.386 44.5714 23.386C36.1714 23.386 35.7314 28.986 35.7314 28.986" stroke="#1E1E1E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M62.249 53.06C62.249 53.06 58.729 55.02 54.889 53.06" stroke="#1E1E1E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M72.9096 46.299C72.9096 46.299 71.3796 48.019 69.1796 47.159C66.9796 46.299 66.3696 44.139 66.3696 44.139" stroke="#1E1E1E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M88.7358 38.139C88.7358 38.139 96.0818 25.979 88.7358 19.149C81.3898 12.319 78.4318 19.149 78.4318 19.149" stroke="#A798C9" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M96.5215 32.799C96.5215 32.799 101.882 45.409 90.1315 50.849C78.3815 56.289 74.3015 47.589 74.3015 47.589" stroke="#A798C9" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M86.289 78.432C86.289 78.432 79.459 75.912 73.749 78.432C68.039 80.952 65.519 86.282 62.249 86.282C58.979 86.282 56.459 80.952 50.749 78.432C45.039 75.912 38.209 78.432 38.209 78.432" stroke="#1E1E1E" strokeWidth="2.14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M73.75 82.172C73.75 83.352 72.79 84.312 71.61 84.312C70.43 84.312 69.47 83.352 69.47 82.172C69.47 80.992 70.43 80.032 71.61 80.032C72.79 80.032 73.75 80.992 73.75 82.172Z" fill="#C5B6E2"/>
        </g>
        <defs>
        <clipPath id="clip0_Jhanvi">
        <rect width="120" height="121.728" fill="white"/>
        </clipPath>
        </defs>
    </svg>
);


// Session Data Structure
export interface SessionData {
    id: number;
    name: string;
    session: number;
    users: UserPersona[];
    products: Product[];
    productAttributes: Attribute[];
    userAttributes: Attribute[];
    layout: 'grid' | 'list' | 'carousel';
}

// Dynamic User Data Generator
export const generateUserData = (gender: 'male' | 'female', name: string, city: string, personaOverride?: string): UserPersona => ({
    id: Math.random(),
    name,
    city: city.toUpperCase(),
    platform: ['Google', 'Facebook', 'Instagram', 'TikTok'][Math.floor(Math.random() * 4)],
    device: gender === 'male' ? 'Samsung Galaxy S23' : 'iPhone 16',
    adType: ['search', 'catalog', 'video', 'display'][Math.floor(Math.random() * 4)],
    landsOn: ['Collection', 'Product', 'Category', 'Home'][Math.floor(Math.random() * 4)],
    persona: personaOverride ?? (gender === 'male' ? 'Eco-Conscious Adventurer' : 'Heritage Enthusiast'),
    avatar: gender === 'male' ? GautamAvatar : JhanviAvatar,
});

// Mock Session Data
export const SESSION_DATA: SessionData[] = [
    {
        id: 1,
        name: 'Session 1',
        session: 1,
        users: [
            generateUserData('male', 'Gautam', 'Delhi', 'Explorer'),
            generateUserData('female', 'Priya', 'Mumbai', 'Trust Seeker'),
            generateUserData('male', 'Arjun', 'Bangalore', 'Trust Seeker'),
        ],
        products: [
            { id: 1, name: 'Womens Organic...', imageUrl: 'https://picsum.photos/seed/p1/200/200', price: 30 },
            { id: 2, name: 'Mens Graphic T...', imageUrl: 'https://picsum.photos/seed/p2/200/200', price: 35 },
            { id: 3, name: 'Womens Botanical...', imageUrl: 'https://picsum.photos/seed/p3/200/200', price: 44, originalPrice: 60 },
        ],
        productAttributes: [
            { label: 'Closure Type', value: 'Tie' },
            { label: 'Embellishment Type', value: 'Screen Print' },
            { label: 'Neckline Style', value: 'Crew' },
            { label: 'Silhouette', value: 'Relaxed' },
        ],
        userAttributes: [
            { label: 'Internet Speed', value: 'High' },
            { label: 'Occupation', value: 'Self-Employed' },
            { label: 'Location', value: 'Delhi' },
            { label: 'Os', value: 'Windows' },
        ],
        layout: 'grid'
    },
    {
        id: 2,
        name: 'Session 2',
        session: 2,
        users: [
            generateUserData('female', 'Jhanvi', 'Nagpur', 'Explorer'),
            generateUserData('male', 'Rahul', 'Chennai', 'Trust Seeker'),
            generateUserData('female', 'Sneha', 'Pune', 'Trust Seeker'),
        ],
        products: [
            { id: 4, name: 'Womens Longsleev...', imageUrl: 'https://picsum.photos/seed/p4/200/200', price: 52 },
            { id: 5, name: 'Mens Hoodie...', imageUrl: 'https://picsum.photos/seed/p5/200/200', price: 65 },
            { id: 6, name: 'Womens Graphic T...', imageUrl: 'https://picsum.photos/seed/p6/200/200', price: 38 },
        ],
        productAttributes: [
            { label: 'Sleeve Length', value: 'Three-Quarter' },
            { label: 'Texture Detail', value: 'Smooth' },
            { label: 'Design Theme', value: 'Solid' },
            { label: 'Hemline Shape', value: 'Straight' },
        ],
        userAttributes: [
            { label: 'Weather', value: 'Clouds' },
            { label: 'Touch Sensitivity', value: 'Low' },
            { label: 'Battery', value: 'High' },
            { label: 'Device Type', value: 'Mobile' },
        ],
        layout: 'list'
    },
    {
        id: 3,
        name: 'Session 3',
        session: 3,
        users: [
            generateUserData('male', 'Vikram', 'Hyderabad', 'Explorer'),
            generateUserData('female', 'Ananya', 'Kolkata', 'Trust Seeker'),
            generateUserData('male', 'Karan', 'Ahmedabad', 'Trust Seeker'),
        ],
        products: [
            { id: 7, name: 'Womens Dress...', imageUrl: 'https://picsum.photos/seed/p7/200/200', price: 75 },
            { id: 8, name: 'Mens Shirt...', imageUrl: 'https://picsum.photos/seed/p8/200/200', price: 45 },
            { id: 9, name: 'Womens Skirt...', imageUrl: 'https://picsum.photos/seed/p9/200/200', price: 55 },
        ],
        productAttributes: [
            { label: 'Print Placement', value: 'Front' },
            { label: 'Fabric Sheen', value: 'Matte' },
            { label: 'Graphic Intensity', value: 'Medium' },
            { label: 'Logo Size', value: 'Small' },
        ],
        userAttributes: [
            { label: 'Age Group', value: '25-35' },
            { label: 'Income Level', value: 'Middle' },
            { label: 'Shopping Frequency', value: 'Weekly' },
            { label: 'Brand Preference', value: 'Premium' },
        ],
        layout: 'carousel'
    }
];

// Legacy data for backward compatibility
export const USER_PERSONAS: UserPersona[] = SESSION_DATA[0].users;

export const PRODUCTS: Product[] = [
    { id: 1, name: 'Womens Organic...', imageUrl: 'https://picsum.photos/seed/p1/200/200', price: 30 },
    { id: 2, name: 'Womens Organic...', imageUrl: 'https://picsum.photos/seed/p2/200/200', price: 30 },
    { id: 3, name: 'Womens Organic...', imageUrl: 'https://picsum.photos/seed/p3/200/200', price: 30, originalPrice: 48 },
    { id: 4, name: 'Womens Botanical...', imageUrl: 'https://picsum.photos/seed/p4/200/200', price: 44 },
    { id: 5, name: 'Womens Longsleev...', imageUrl: 'https://picsum.photos/seed/p5/200/200', price: 52 },
    { id: 6, name: 'Womens Graphic T...', imageUrl: 'https://picsum.photos/seed/p6/200/200', price: 38 },
];

export const PRODUCT_ATTRIBUTES: Attribute[] = [
    { label: 'Closure Type', value: 'Tie' },
    { label: 'Embellishment Type', value: 'Screen Print' },
    { label: 'Neckline Style', value: 'Crew' },
    { label: 'Silhouette', value: 'Relaxed' },
    { label: 'Sleeve Length', value: 'Three-Quarter' },
    { label: 'Texture Detail', value: 'Smooth' },
    { label: 'Design Theme', value: 'Solid' },
    { label: 'Hemline Shape', value: 'Straight' },
    { label: 'Print Placement', value: 'Front' },
    { label: 'Fabric Sheen', value: 'Matte' },
    { label: 'Graphic Intensity', value: 'Medium' },
    { label: 'Logo Size', value: 'Small' },
    { label: 'Seam Visibility', value: 'Visible' },
    { label: 'Pattern', value: 'Color Block' },
    { label: 'Material', value: 'Organic Cotton' },
    { label: 'Primary Material', value: 'Organic Cotton' },
    { label: 'Ismulticolor', value: 'True' },
    { label: 'Color', value: 'White' },
];

export const USER_ATTRIBUTES: Attribute[] = [
    { label: 'Internet Speed', value: 'High' },
    { label: 'Occupation', value: 'Self-Employed' },
    { label: 'Location', value: 'Delhi' },
    { label: 'Os', value: 'Windows' },
    { label: 'Weather', value: 'Clouds' },
    { label: 'Touch Sensitivity', value: 'Low' },
    { label: 'Battery', value: 'High' },
];

// Icons
export const HeliumIcon = () => (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="18" r="18" fill="black"/>
        <path d="M7.49988 18.15C7.49988 12.553 12.0529 8 17.6499 8C23.2469 8 27.7999 12.553 27.7999 18.15C27.7999 23.747 23.2469 28.3 17.6499 28.3C12.0529 28.3 7.49988 23.747 7.49988 18.15Z" stroke="white" strokeWidth="1.5"/>
        <ellipse cx="23.95" cy="11.8499" rx="2.7" ry="2.85" fill="white"/>
    </svg>
);

export const ArrowRightIcon = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 11L11 1M11 1H1M11 1V11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const WindowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 6H4V10H8V6Z" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 6H14V10H10V6Z" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 14H14V18H10V14Z" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 14H20V18H16V14Z" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 6H20V10H16V6Z" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 14H4V18H8V14Z" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

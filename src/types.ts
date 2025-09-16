
export interface UserPersona {
    id: number;
    name: string;
    city: string;
    platform: string;
    device: string;
    adType: string;
    landsOn: string;
    persona: string;
    avatar: (props: any) => any;
}

export interface Product {
    id: number;
    name: string;
    imageUrl: string;
    price: number;
    originalPrice?: number;
}

export interface Attribute {
    label: string;
    value: string;
}

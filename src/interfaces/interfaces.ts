import { PropsWithChildren } from "react";

export interface ProductCardProps extends PropsWithChildren {
 product: Product;
}

export interface Product {
 id: string;
 title: string;
 img?: string;
}

export interface ProductButtonsProps {
 counter: number;
 increaseBy: (value: number) => void;
}

export interface ProductContextProps {
 counter: number;
 increaseBy: (value: number) => void;
 product: Product;
}

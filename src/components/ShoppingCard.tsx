import { useProducts } from "../hooks/useProducts";

import styles from "../styles/styles.module.css";

import noImage from "../assets/no-image.jpg";
import { createContext, PropsWithChildren, useContext } from "react";

interface Props extends PropsWithChildren {
 product: Product;
}

interface Product {
 id: string;
 title: string;
 img?: string;
}

interface ProductButtonsProps {
 counter: number;
 increaseBy: (value: number) => void;
}

interface ProductContextProps {
 counter: number;
 increaseBy: (value: number) => void;
 product: Product;
}

const ProductContext = createContext({} as ProductContextProps);
const { Provider } = ProductContext;

export const ProductImage = ({ img = "" }) => {
 const { product } = useContext(ProductContext);

 let imgToShow: string;

 if (img) {
  imgToShow = img;
 } else if (product.img) {
  imgToShow = product.img;
 } else {
  imgToShow = noImage;
 }

 return <img className={styles.productImg} src={imgToShow} alt="Product" />;
};

export const ProductTitle = ({ title }: { title?: string }) => {
 const { product } = useContext(ProductContext);

 return (
  <span className={styles.productDescription}>
   {title ? title : product.title}
  </span>
 );
};

export const ProductButtons = () => {
 const { counter, increaseBy } = useContext(ProductContext);

 return (
  <div className={styles.buttonsContainer}>
   <button onClick={() => increaseBy(-1)} className={styles.buttonMinus}>
    -
   </button>
   <div className={styles.countLabel}>{counter}</div>
   <button onClick={() => increaseBy(+1)} className={styles.buttonAdd}>
    +
   </button>
  </div>
 );
};

export const ShoppingCard = ({ product, children }: Props) => {
 const { counter, increaseBy } = useProducts();

 return (
  <Provider
   value={{
    counter,
    increaseBy,
    product,
   }}
  >
   <div className={styles.productCard}>
    {/* <img className={styles.productImg} src={coffeeMug} alt="coffee-mug" /> */}
    {/* 
   <ProductImage img={product.img} />

   <ProductTitle title={product.title} />

   <ProductButtons counter={counter} increaseBy={increaseBy} /> */}

    {children}
   </div>
  </Provider>
 );
};

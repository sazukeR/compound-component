import {
 ProductButtons,
 ProductImage,
 ProductTitle,
 ShoppingCard,
} from "../components/ShoppingCard";

const product = {
 id: "1",
 title: "Coffee Mug",
 img: "../../public/coffee-mug.png",
};

export const ShoppingPage = () => {
 return (
  <div>
   <h1>Shopping Page</h1>

   <hr />

   <div
    style={{
     display: "flex",
     flexWrap: "wrap",
    }}
   >
    <ShoppingCard product={product}>
     <ProductImage />
     <ProductTitle title={""} />
     <ProductButtons />
    </ShoppingCard>
   </div>
  </div>
 );
};

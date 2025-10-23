import {
 ProductButtons,
 ProductImage,
 ProductTitle,
 ProductCard,
} from "../components";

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
    <ProductCard product={product}>
     <ProductImage />
     <ProductTitle title={""} />
     <ProductButtons />
    </ProductCard>
   </div>
  </div>
 );
};

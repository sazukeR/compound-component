import { createBrowserRouter } from "react-router-dom";
import { Navigation } from "../components/Navigation";
import { ShoppingPage } from "../pages/ShoppingPage";

export const appRouter = createBrowserRouter([
 {
  path: "/",
  element: <Navigation />,
  children: [
   {
    index: true,
    element: <ShoppingPage />,
   },

   {
    path: "/about",
    element: <div>about</div>,
   },

   {
    path: "/users",
    element: <div>users</div>,
   },
  ],
 },
]);

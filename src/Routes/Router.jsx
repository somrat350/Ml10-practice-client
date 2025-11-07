import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import AllProducts from "../Pages/AllProducts";
import ProductDetails from "../Pages/ProductDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/allProducts",
        Component: AllProducts,
      },
      {
        path: "/allProducts/:id",
        Component: ProductDetails,
      },
    ],
  },
]);

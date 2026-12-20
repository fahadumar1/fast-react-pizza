import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Home";
import Cart from "./features/cart/Cart";
import Order from "./features/order/Order";
import AppLayout from "./ui/AppLayout";
import NotFound from "./ui/NotFound";
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    ErrorBoundary: NotFound,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/menu",
        lazy: {
          loader: async () => (await import("./features/menu/Menu")).loader,
          Component: async () => (await import("./features/menu/Menu")).default,
        },
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/order",
        children: [
          {
            path: ":orderId",
            element: <Order />,
            lazy: {
              loader: async () =>
                (await import("./features/order/Order")).loader,
              action: async () =>
                (await import("./features/order/UpdateOrder")).action,
              Component: async () =>
                (await import("./features/order/Order")).default,
            },
          },
          {
            path: "new",

            lazy: {
              action: async () =>
                (await import("./features/order/CreateOrder")).action,
              Component: async () =>
                (await import("./features/order/CreateOrder")).default,
            },
          },
        ],
      },
    ],
  },
]);
function App() {
  return <RouterProvider router={router} />;
}

export default App;

import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Child from "./components/Child/Child";
import Parent from "./components/Parent/Parent";
import Notfound from "./components/Notfound/Notfound";
import Signup from "./components/Signup/Signup";
import Signin from "./components/Signin/Signin";
import Register from "./components/Register/Register";

function App() {
  const [bagCount, setBagCount] = useState(0); // حالة عدد المنتجات

  // دالة لإضافة عنصر للـ Bag
  const addToBag = () => setBagCount(bagCount + 1);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home addToBag={addToBag} /> }, // تمرير الدالة للـ Home
        { path: "about/:id", element: <About /> },
        { path: "parent", element: <Parent /> },
        { path: "child", element: <Child count={bagCount} /> }, // تمرير العدد للـ Child
        { path: "Signup", element: <Signup /> },
        { path: "Signin", element: <Signin /> },
        { path: "Register", element: <Register /> },
        { path: "*", element: <Notfound /> }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;

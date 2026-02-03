import { createBrowserRouter } from "react-router";
import Root from "../Component/Root file/Root";
import Home from "../Component/Home";
import Plants from "../Component/Plants";
import MyProfile from "../Component/MyProfile";
import Login from "../Component/Login";
import Register from "../Component/Register";
import PrivateRouter from "../Private Router/PrivateRouter";
import AboutTree from "../Component/AboutTree";
import PlantsTips from "../Component/PlantsTips";
import About from "../Component/About";
import Contact from "../Component/Contact";
import PrivacyPolicy from "../Component/PrivacyPolicy";
import ErrorPage from "../Component/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        loader: async () => {
          const res = await fetch("/TopPlants.json");
          return res.json();
        },
        index: true,
        Component: Home,
      },
      {
        loader: async () => {
          const res = await fetch("/plants.json");
          return res.json();
        },
        path: "plants",
        Component: Plants,
      },
      {
        path: "MyProfile",
        element: (
          <PrivateRouter>
            <MyProfile></MyProfile>
          </PrivateRouter>
        ),
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        loader: async () => {
          const rse = await fetch("/plants.json");
          return rse.json();
        },
        path: "plant_details/:id",
        element: (
          <PrivateRouter>
            <AboutTree></AboutTree>
          </PrivateRouter>
        ),
      },
      {
        loader: async () => {
          const res = await fetch("/PlantCareTips.json");
          return res.json();
        },
        path: "plant_Tips/:id",
        Component: PlantsTips,
      },
      {
        path: "about",
        Component:About,
      },
      {
        path: "privacy_policy",
        Component: PrivacyPolicy
      },
      {
        path: "contact",
        Component: Contact,
      },
      {
        path: "*",
        Component : ErrorPage 
      }
    ],
  },
]);

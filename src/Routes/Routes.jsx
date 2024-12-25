import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import Home from "../Pages/Home";
import Registration from "../Pages/Registration";
import Login from "../Pages/Login";
import AddQuires from "../Pages/AddQuires";
import MyQuires from "../Pages/MyQuires";
import AllQuires from "../Pages/AllQuires";
import ViewDetailsQuires from "../Components/ViewDetailsQuires.jsx/ViewDetailsQuires";
import UpdateQuires from "../Components/UpdateQuires/UpdateQuires";
import QuiresDetails from "../Pages/QuiresDetails";
import AllRecommended from "../Pages/AllRecommended";
import MyRecommended from "../Pages/MyRecommended";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/registration",
        element: <Registration></Registration>,
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/addQuires",
        element: <AddQuires></AddQuires>,
      },
      {
        path: "/myQuires",
        element: <MyQuires></MyQuires>,
      },
      {
        path: "/allQuires",
        element: <AllQuires></AllQuires>,
      },
      {
        path: "/viewDetailsQuires/:id",
        element: <ViewDetailsQuires></ViewDetailsQuires>,
      },
      {
        path: "/updateQuires/:id",
        element: <UpdateQuires></UpdateQuires>,
      },
      {
        path: "/quiresDetails/:id",
        element: <QuiresDetails></QuiresDetails>,
      },
      {
        path: "/allRecommended",
        element: <AllRecommended></AllRecommended>,
      },
      {
        path: "/myRecommended",
        element: <MyRecommended></MyRecommended>,
      },
    ],
  },
]);
export default router;

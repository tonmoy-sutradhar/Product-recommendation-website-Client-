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
import PrivateRoute from "./PrivateRoute";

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
        element: (
          <PrivateRoute>
            <AddQuires></AddQuires>
          </PrivateRoute>
        ),
      },
      {
        path: "/myQuires",
        element: (
          <PrivateRoute>
            <MyQuires></MyQuires>
          </PrivateRoute>
        ),
      },
      {
        path: "/allQuires",
        element: <AllQuires></AllQuires>,
      },
      {
        path: "/viewDetailsQuires/:id",
        element: (
          <PrivateRoute>
            <ViewDetailsQuires></ViewDetailsQuires>
          </PrivateRoute>
        ),
      },
      {
        path: "/updateQuires/:id",
        element: (
          <PrivateRoute>
            <UpdateQuires></UpdateQuires>
          </PrivateRoute>
        ),
      },
      {
        path: "/quiresDetails/:id",
        element: (
          <PrivateRoute>
            <QuiresDetails></QuiresDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "/allRecommended",
        element: <AllRecommended></AllRecommended>,
      },
      {
        path: "/myRecommended",
        element: (
          <PrivateRoute>
            <MyRecommended></MyRecommended>
          </PrivateRoute>
        ),
      },
    ],
  },
]);
export default router;

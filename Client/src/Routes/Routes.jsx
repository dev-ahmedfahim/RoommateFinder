import { createBrowserRouter } from "react-router";
import MainLayOut from "../MainLayOut/MainLayOut";
import ErrorPage from "../Pages/ErrorPage";
import Home from "../Pages/Home";
import AddToFind from "../Pages/AddToFind";
import BrowseListing from "../Pages/BrowseListing";
import MyListing from "../Pages/MyListing";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import ListingDetails from "../Components/ListingDetails";
import PrivateRoute from "../Private/PrivateRoute";
import UpdateListings from "../Pages/UpdateListings";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOut />,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/add-listing",
        element: (
          <PrivateRoute>
            <AddToFind></AddToFind>,
          </PrivateRoute>
        ),
      },
      {
        path: "/browse-listing",
        element: <BrowseListing></BrowseListing>,
      },
      {
        path: "/my-listing",
        element: (
          <PrivateRoute>
            <MyListing></MyListing>,
          </PrivateRoute>
        ),
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/signup",
        element: <SignUp></SignUp>,
      },
      {
        path: "/details/:id",
        element: (
          <PrivateRoute>
            <ListingDetails></ListingDetails>
          </PrivateRoute>
        ),
      },
      {
        // <<< ADD THIS NEW ROUTE FOR UPDATING
        path: "/edit-listing/:id", // Matches the link in MyListingComponent [cite: 3]
        element: (
          <PrivateRoute>
            
            <UpdateListings />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

import "./App.css";
import Header from "./components/Header";
import About from "./components/About";
import { DataProvider } from "./utils/DataContext";
import { RouterProvider, createBrowserRouter, Outlet } from "react-router-dom";
import Contacts from "./components/Offers";
import Cart from "./components/Cart";
import RestContainer from "./components/Restaurants/RestContainer";
import RestDetails from "./components/Restaurants/RestDetails";
import Error from "./components/Error";
import Search from "./components/Restaurants/Search";
import Offers from "./components/Offers";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import WhatsOnYourMind from "./components/Restaurants/WhatsOnYourMind";
import InMindDetails from "./components/Restaurants/InMindDetails";




const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement:<Error/>,
    children: [
      {
        path: "/",
        element: <RestContainer />
       
      },
       {
        path: "restaurant/:id",
        element: <RestDetails />,
      },

      {
        path: "search",
        element: <Search />,
      },
      {
        path: "offers",
        element: <Offers />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path:'inmind/:id',
         element: <InMindDetails /> 
      }
    ],
  },
]);

function App() {
  return (
   <Provider store={appStore} >
     <DataProvider>
      <RouterProvider router={appRouter} />
    </DataProvider>
   </Provider>
  );
}

export default App;

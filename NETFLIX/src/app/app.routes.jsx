import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Movies from "../pages/Movies";
import Contact from "../pages/contact";
import MyList from "../pages/MyList";
import Explore from "../pages/Explore";
import NotFound from "../pages/NotFound";

export const routes = createBrowserRouter([
    {
        path:"/",
        element:<Home />
    },
    {
        path:"/movies",
        element:<Movies />
    },
    {
        path:"/contact",
        element:<Contact />
    },
    {
        path:"/mylist",
        element:<MyList />
    },
    {
        path:"/explore",
        element:<Explore />
    },
    {
        path:"*",
        element:<NotFound />
    }
    
])
import './App.css'
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import {Toaster} from "react-hot-toast";
import {Provider} from "react-redux";
import store from "./redux/store.js";
import Login from "./pages/Login.jsx";
import Drive from "./pages/Drive.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
    const router = createBrowserRouter(
        [
            {
                element: <ProtectedRoute><Drive/></ProtectedRoute>,
                path: '/'
            }
            ,
            {
                element: <Login mode="login"/>,
                path: '/login'
            },
            {
                element: <Login mode="register"/>,
                path: '/register'
            },
            {
                element: <Navigate to="/" replace/>,
                path: '*'
            }
        ]
    )

    return (
        <Provider store={store}>
            <>
                <Toaster/>
                <RouterProvider router={router}/>
            </>
        </Provider>
    )
}

export default App

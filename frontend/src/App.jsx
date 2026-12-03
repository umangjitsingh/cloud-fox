import './App.css'
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import {Toaster} from "react-hot-toast";
import {Provider} from "react-redux";
import {useEffect} from "react";
import {useDispatch} from "react-redux";
import store from "./redux/store.js";
import Login from "./pages/Login.jsx";
import Drive from "./pages/Drive.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import {checkAuth} from "./redux/authSlice.js";
import SharedFile from "./pages/SharedFile.jsx";
import Dashboard from "./components/layout/Dashboard.jsx";
import Trash from "./pages/Trash.jsx";
import SharedWithMe from "./pages/SharedWithMe.jsx";

function AppContent() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(checkAuth());
    }, [dispatch]);

    const router = createBrowserRouter(
        [
            {
                element: <ProtectedRoute><Dashboard/></ProtectedRoute>,
                path: '/',
                children: [
                    {
                        element: <SharedFile/>,
                        path: 'shared'
                    },
                    {
                        element: <Drive/>,
                        path: ''
                    },
                    {
                        element: <Trash/>,
                        path: 'trash'
                    },
                    {
                        element: <Drive/>,
                        path: 'drive/:folderId'
                    },

                ]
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
                element: <SharedWithMe/>,
                path: '/s/:token'
            },
            {
                element: <Navigate to="/" replace/>,
                path: '*'
            }
        ]
    )

    return (
        <>
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: '#18181b',
                        color: '#f4f4f5',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                    },
                    success: { iconTheme: { primary: '#a78bfa', secondary: '#09090b' } },
                    error: { iconTheme: { primary: '#f87171', secondary: '#09090b' } },
                }}
            />
            <RouterProvider router={router}/>
        </>
    )
}

function App() {
    return (
        <Provider store={store}>
            <AppContent/>
        </Provider>
    )
}

export default App

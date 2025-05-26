import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import MainLayout from './Layout/MainLayout.jsx';
import Home from './Home.jsx';

import RoommateCard from './RoommateCard.jsx';
import RoommateDetails from './RoommateDetails.jsx';
import UpdateRoommate from './UpdateRoommate.jsx';
import SignIn from './SignIn.jsx';
import SignUp from './SignUp.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import AddRoomMate from './AddRoommate.jsx';
import BrowseListing from './BrowseListing.jsx';
import MyListing from './MyListing.jsx';
import PrivateRoute from './Routes/PrivateRoute.jsx';
import ErrrorPage from './ErrrorPage.jsx';
const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement:<ErrrorPage></ErrrorPage>,
        children: [
            {
                index: true,
                loader: () => fetch('http://localhost:3000/roommates'),
                Component: Home
            },
            {
                path: '/addRoommate',
                element: <PrivateRoute><AddRoomMate/></PrivateRoute>,
            },
            {
                path: '/roommateCard',
                Component: RoommateCard,
            },
            {
                path: '/roommateDetails/:id',
                loader: ({ params }) =>
                    fetch(`http://localhost:3000/roommates/${params.id}`),
                element: <PrivateRoute><RoommateDetails></RoommateDetails></PrivateRoute>
            },
            {
                path: 'updateRoommate/:id',
                loader: ({ params }) =>
                    fetch(`http://localhost:3000/roommates/${params.id}`),
                element: <PrivateRoute><UpdateRoommate/></PrivateRoute>,
            },
            {
                path: 'browseListing',
                loader:()=>fetch('http://localhost:3000/allRoommates'),
                Component:BrowseListing
            },
            {
                path: 'myListing',
                loader:({params})=>fetch(`http://localhost:3000/userEmail/${params.email}`),
                element:<PrivateRoute><MyListing></MyListing></PrivateRoute>
            },
            {
                path: 'signIn',
                Component: SignIn,
            },
            {
                path: 'signUp',
                Component: SignUp,
            },
            
        ],
    },
]);
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </StrictMode>,
);

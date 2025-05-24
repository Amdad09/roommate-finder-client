import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import MainLayout from './Layout/MainLayout.jsx';
import Home from './Home.jsx';
import AddRoomMate from './AddRoomMate.jsx';
import RoommateCard from './RoommateCard.jsx';
import RoommateDetails from './RoommateDetails.jsx';
import UpdateRoommate from './UpdateRoommate.jsx';
import SignIn from './SignIn.jsx';
import SignUp from './SignUp.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true,
                loader: () => fetch('http://localhost:3000/roommates'),
                Component: Home,
            },
            {
                path: '/addRoommate',
                Component: AddRoomMate,
            },
            {
                path: '/roommateCard',
                Component: RoommateCard,
            },
            {
                path: '/roommateDetails/:id',
                loader: ({ params }) =>
                    fetch(`http://localhost:3000/roommates/${params.id}`),
                Component: RoommateDetails,
            },
            {
                path: 'updateRoommate/:id',
                loader: ({ params }) =>
                    fetch(`http://localhost:3000/roommates/${params.id}`),
                Component: UpdateRoommate,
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

import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);
    const location = useLocation();
    
    if (loading) {
        return (
            <div className="flex min-h-screen justify-center items-center dark:bg-gray-900 bg-white dark:text-white
            ">
                <span className="loading loading-dots loading-xl "></span>
            </div>
        );
    }
    if (!user) {
        return <Navigate state={location.pathname} to="/signIn"></Navigate>;
    }
    return children;
};

export default PrivateRoute;

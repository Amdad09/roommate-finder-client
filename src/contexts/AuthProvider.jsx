import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const signInUser = (email,password) => {
        return signInWithEmailAndPassword(auth, email,password)
    }

    const signOutUser = () => {
        return signOut(auth);
    }

    // onAuthStateChanged(auth, currentUser => {
    //     console.log('Has an user', currentUser);
    // })

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, currentUser => {
            console.log('current user inside useeffect', currentUser);
            setUser(currentUser);
        })
        return () => {
            unSubscribe();
        };
    },[])

    const userInfo = {
        createUser, signInUser, signOutUser, user
    };
    return (
        
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>    
        
    );
};

export default AuthProvider;
// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: 'AIzaSyCZIHIjpWBPQYASVXghbHSd91PLfdykWWI',
    authDomain: 'roommate-finder-651b2.firebaseapp.com',
    projectId: 'roommate-finder-651b2',
    storageBucket: 'roommate-finder-651b2.firebasestorage.app',
    messagingSenderId: '812223570207',
    appId: '1:812223570207:web:3495f3c1504146ad6a102a',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

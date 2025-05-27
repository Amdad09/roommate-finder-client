import React, { use, useState } from 'react';
import { AuthContext } from './contexts/AuthContext';
import Swal from 'sweetalert2';
import { FaEye } from 'react-icons/fa';
import { FaEyeSlash } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router';

const SignUp = () => {
    const { createUser, updateUser } = use(AuthContext);
    // console.log(user);
    const [success, setSuccess] = useState(false);
    // const [errorMessage, setErrorMessage] = useState('');
    const [isShow, setIsShow] = useState(false);
    // console.log(createUser)
    const navigate = useNavigate();
    const location = useLocation();

    const handleSignUp = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const formData = new FormData(form);
        const terms = e.target.terms.checked;
        const { email, password, ...restFormData } = Object.fromEntries(
            formData.entries(),
        );

        setSuccess(false);
        // setErrorMessage('');

        // password validation
        // const passwordValidEx = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
        // if (passwordValidEx.test(password) === false) {
        //     setErrorMessage('Password must have an uppercase, lowercase, a digit and at least 6 characters or longer')
        //     return;
        // }
        if (password.length === 0) {
            Swal.fire({
                icon: 'error',
                title: 'Password Required',
                text: 'Please enter a password to continue.',
            });
            return;
        }
        if (/[a-z]/.test(password) === false) {
            Swal.fire({
                icon: 'warning',
                title: 'Invalid Password',
                text: 'Password must contain at least one lowercase letter (a-z).',
            });
              
            return;
        }
        if (/[A-Z]/.test(password) === false) {
            Swal.fire({
                icon: 'warning',
                title: 'Invalid Password',
                text: 'Password must contain at least one uppercase letter (A-Z).',
            });
              
            return;
        }
        if (/[0-9]/.test(password) === false) {
            Swal.fire({
                icon: 'warning',
                title: 'Invalid Password',
                text: 'Password must contain at least one number (0-9).',
            });
              
            return;
        }
        if (password.length < 6) {
            Swal.fire({
                icon: 'warning',
                title: 'Password Too Short',
                text: 'Password must be at least 6 characters long.',
            });
            return;
        }

        if (!terms) {
            Swal.fire({
                icon: 'warning',
                title: 'Terms Not Accepted',
                text: 'You must accept the terms and conditions to register.',
            });
            return;
        }

        // console.log(password);
        // create user inthe firebase
        createUser(email, password)
            .then((result) => {
                const userProfile = {
                    email,
                    ...restFormData,
                    creationTime: result.user?.metadata?.creationTime,
                    lastSignInTime: result.user?.metadata?.lastSignInTime,
                };

                // update profile
                const profile = {
                    displayName: name,
                    photoURL : photo
                }
                
                updateUser(profile)
                    .then(() => {
                    console.log('profile updated')
                    })
                .catch(error=>console.log(error))

                // console.log(result);

                // save profile info in the db
                fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json',
                    },
                    body: JSON.stringify(userProfile),
                })
                    .then((res) => res.json())
                    .then((data) => {
                        if (data.insertedId) {
                            Swal.fire({
                                icon: 'success',
                                title: 'Registration Complete',
                                text: 'Your account has been created successfully!',
                            });
                              
                            setSuccess(true);
                            // form.reset();
                            navigate(location?.state || '/');
                        }
                    });
            })
            .catch((error) => {
                console.log(error);
                // setErrorMessage(error.message);
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: error.message,
                });
            });
    };

    return (
        <div className="flex py-12 lg:py-24 justify-center items-center text-gray-900 bg-white dark:bg-gray-900 dark:text-white">
            <div className="card bg-gray-50 dark:bg-gray-800 w-full max-w-sm shrink-0 shadow-2xl">
                <h1 className="text-5xl font-bold text-center mt-5">
                    Sign Up now!
                </h1>
                <div className="card-body">
                    <form onSubmit={handleSignUp} className="fieldset">
                        <label className="label">Name</label>
                        <input
                            type="text"
                            name="name"
                            className="input"
                            placeholder="Name"
                            required
                        />
                        <label className="label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="input"
                            placeholder="Email"
                            required
                        />
                        <label className="label">Photo</label>
                        <input
                            type="text"
                            name="photo"
                            className="input"
                            placeholder="Photo URL"
                            required
                        />
                        <label className="label">Password</label>
                        <div className="relative">
                            <input
                                type={isShow ? 'text' : 'password'}
                                name="password"
                                className="input"
                                placeholder="Password"
                                required
                            />
                            <button
                                onClick={() => setIsShow(!isShow)}
                                className="right-12 top-3 absolute cursor-pointer">
                                {isShow ? (
                                    <FaEyeSlash size={18} />
                                ) : (
                                    <FaEye size={18} />
                                )}
                            </button>
                        </div>

                        <label className="label mt-2">
                            <input
                                type="checkbox"
                                name="terms"
                                className="checkbox"
                            />
                            Accecpts terms & condition
                        </label>
                        <div>
                            <p className="">
                                Already have an account? Please{' '}
                                <Link
                                    className="text-blue-600 underline"
                                    to="/signIn">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                        <button className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-md font-semibold text-white transition w-full mt-6">
                            Sign Up
                        </button>
                    </form>
                    {/* {errorMessage && (
                        <p className="text-center text-red-600">
                            {errorMessage}
                        </p>
                    )} */}
                    {success && (
                        <p className="text-center text-green-600">
                            Account has created successfully
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SignUp;

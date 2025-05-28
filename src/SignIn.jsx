import React, { use, useState } from 'react';
import { AuthContext } from './contexts/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { FaEye } from 'react-icons/fa';
import { FaEyeSlash } from 'react-icons/fa';

const SignIn = () => {
    const { signInUser, googleSignIn, user } = use(AuthContext);
    const [success, setSuccess] = useState(false);
    const [isShow, setIsShow] = useState(false);
    // console.log(user.displayName);
    // const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    console.log(location);

    const handleSignIn = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password);

        // reset
        setSuccess(false);
        // setErrorMessage('');

        signInUser(email, password)
            .then((result) => {
                console.log(result.user);
                setSuccess(true);
                Swal.fire({
                    icon: 'success',
                    title: 'Welcome!',
                    text: `Hi ${user?.displayName}, you are logged in.`,
                });

                navigate(location?.state || '/');
            })
            .catch((error) => {
                console.log(error);
                // setErrorMessage(error.message);
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: error.message,
                });
            });
    };

    const handleGoogleLogin = () => {
        googleSignIn()
            .then(() => {
                console.log('Sign in Successfully');
                Swal.fire({
                    icon: 'success',
                    title: 'Welcome!',
                    text: 'You have successfully logged in with Google.',
                    showConfirmButton: false,
                    timer: 2000,
                });

                navigate(location?.state || '/');
            })
            .catch((error) => {
                console.log(error);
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
                    Sign In now!
                </h1>
                <div className="card-body">
                    <form onSubmit={handleSignIn} className="fieldset">
                        <label className="label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="input"
                            placeholder="Email"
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
                                className="right-12 top-3 absolute z-30 cursor-pointer">
                                {isShow ? (
                                    <FaEyeSlash size={18} />
                                ) : (
                                    <FaEye size={18} />
                                )}
                            </button>
                        </div>
                        <div>
                            <a className="link link-hover">Forgot password?</a>
                        </div>
                        <p className="">
                            New to oxYgen?{' '}
                            <Link
                                className="text-blue-600 underline"
                                to="/signUp">
                                Sign Up now
                            </Link>
                        </p>
                        <button className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-md font-semibold text-white transition w-full mt-6">
                            Sign In
                        </button>
                    </form>
                    <button
                        onClick={handleGoogleLogin}
                        className="btn bg-white text-black border-[#e5e5e5]">
                        <svg
                            aria-label="Google logo"
                            width="16"
                            height="16"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512">
                            <g>
                                <path d="m0 0H512V512H0" fill="#fff"></path>
                                <path
                                    fill="#34a853"
                                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path>
                                <path
                                    fill="#4285f4"
                                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path>
                                <path
                                    fill="#fbbc02"
                                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
                                <path
                                    fill="#ea4335"
                                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path>
                            </g>
                        </svg>
                        Login with Google
                    </button>
                </div>

                {success && (
                    <p className="text-green-600 text-center">
                        User logged in successfully!
                    </p>
                )}

                {/* {errorMessage && (
                    <p className="text-red-600 text-center">{errorMessage}</p>
                )} */}
            </div>
        </div>
    );
};

export default SignIn;

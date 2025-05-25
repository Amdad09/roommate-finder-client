import React, { use } from 'react';
import { AuthContext } from './contexts/AuthContext';
import Swal from 'sweetalert2';

const SignUp = () => {
    const { createUser } = use(AuthContext);
    console.log(createUser)

    const handleSignUp = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const { email, password, ...restFormData } = Object.fromEntries(formData.entries());

        // console.log(email,password,userProfile)
        // create user inthe firebase
        
        createUser(email, password)
            .then(result => {
                const userProfile = {
                    email,
                    ...restFormData,
                    creationTime: result.user?.metadata?.creationTime,
                    lastSignInTime: result.user?.metadata?.lastSignInTime,
                };
                console.log(result);

                // save profile info in the db
                fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'content-type':'application/json'
                    },
                    body:JSON.stringify(userProfile)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.insertedId) {
                            Swal.fire({
                                position: 'top-end',
                                icon: 'success',
                                title: 'Your user has been created',
                                showConfirmButton: false,
                                timer: 1500,
                            });
                        }
                        
                })
            })
            .catch(error => {
                console.log(error);
        })
    }
    return (
        <div className="flex mt-24 justify-center items-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h1 className="text-5xl font-bold text-center">Sign Up now!</h1>
                <div className="card-body">
                    <form onSubmit={handleSignUp} className="fieldset">
                        <label className="label">Name</label>
                        <input
                            type="text" name='name'
                            className="input"
                            placeholder="Name"
                        />
                        <label className="label">Email</label>
                        <input
                            type="email" name='email'
                            className="input"
                            placeholder="Email"
                        />
                        <label className="label">Photo</label>
                        <input
                            type="text" name='photo'
                            className="input"
                            placeholder="Photo URL"
                        />
                        <label className="label">Password</label>
                        <input
                            type="password" name='password'
                            className="input"
                            placeholder="Password"
                        />
                        <div>
                            <a className="link link-hover">Forgot password?</a>
                        </div>
                        <button className="btn btn-neutral mt-4">Sign Up</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignUp;

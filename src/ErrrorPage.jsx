import React from 'react';
import { Link } from 'react-router';

const ErrrorPage = () => {
    return (
        <div className="flex items-center h-full p-4 md:p-16 dark:bg-gray-50 dark:text-gray-800 min-h-screen">
            <div className="shadow border border-gray-100 p-10 flex flex-col items-center justify-center mx-auto">
                <div className="max-w-md text-center">
                    <h2 className="mb-8 font-extrabold text-9xl dark:text-gray-400">
                        <span className="sr-only">Error</span>404
                    </h2>
                    <p className="text-2xl font-semibold md:text-3xl">
                        Sorry, we couldn't find this page.
                    </p>
                    <p className="mt-4 mb-8 dark:text-gray-600">
                        But dont worry, you can find plenty of other things on
                        our homepage.
                    </p>
                    <button
                        rel="noopener noreferrer"
                        className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-md font-semibold text-white transition">
                        <Link to='/'>Back to homepage</Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ErrrorPage;
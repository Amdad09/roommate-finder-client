import React, { useState } from 'react';

const faqs = [
    {
        question: 'How does the Roommate Finder platform work?',
        answer: 'Roommate Finder connects people looking for roommates. Users can post their preferences, search others’ profiles, and communicate directly to find the perfect match.',
    },
    {
        question: 'Is it free to create a roommate profile?',
        answer: 'Yes! Creating a profile, browsing others, and chatting are all completely free. We believe everyone deserves a comfortable and compatible living experience.',
    },
    {
        question:
            'Can I filter roommates by location and lifestyle preferences?',
        answer: 'Absolutely. You can filter by city, budget, gender preference, cleanliness, habits (e.g., smoking, pets), and more to find your ideal roommate match.',
    },
    {
        question: 'Is my personal information safe on this platform?',
        answer: 'Yes, we take privacy seriously. Your contact info stays private unless you choose to share it. Profiles are moderated to ensure safety.',
    },
];
const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFaq = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <section className="bg-white dark:bg-gray-900 pt-8">
            <div className="max-w-screen-xl px-4 pb-8 mx-auto lg:py-24 py-4 lg:px-6">
                <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-center text-gray-900 dark:text-white">
                    Frequently asked questions
                </h2>
                <div className="max-w-screen-md mx-auto">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-gray-200 dark:border-gray-700">
                            <button
                                onClick={() => toggleFaq(index)}
                                className="flex justify-between w-full py-5 font-medium text-left text-gray-900 dark:text-white">
                                <span>{faq.question}</span>
                                <svg
                                    className={`w-6 h-6 transform transition-transform ${
                                        activeIndex === index
                                            ? 'rotate-180'
                                            : ''
                                    }`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20">
                                    <path
                                        fillRule="evenodd"
                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 
                      1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                            {activeIndex === index && (
                                <div className="pb-5 text-gray-500 dark:text-gray-400">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;

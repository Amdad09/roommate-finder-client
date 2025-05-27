// components/SliderWithArrows.jsx
import Slider from 'react-slick';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router';

const NextArrow = ({ onClick }) => (
    <div
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer text-violet-600 bg-black/50 p-2 rounded-full hover:bg-black"
        onClick={onClick}>
        <FaArrowRight size={20} />
    </div>
);

const PrevArrow = ({ onClick }) => (
    <div
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer text-violet-600 bg-black/50 p-2 rounded-full hover:bg-black"
        onClick={onClick}>
        <FaArrowLeft size={20} />
    </div>
);

const SliderWithArrows = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 700,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
    };

    const slides = [
        {
            id: 1,
            title: 'Find Your Perfect Roommate',
            description:
                'Easily match with compatible roommates based on your lifestyle.',
            image: 'https://i.ibb.co/1tCqpgGP/pexels-cottonbro-4778662.jpg',
        },
        {
            id: 2,
            title: 'Explore Listings Across Bangladesh',
            description:
                'From Dhaka to Chittagong, find rooms that match your budget and preferences.',
            image: 'https://i.ibb.co/tPph8qRB/photo-1529156069898-49953e39b3ac.jpg',
        },
        {
            id: 3,
            title: 'Safe & Trusted Platform',
            description:
                'Verified users and listings to make your roommate search stress-free.',
            image: 'https://i.ibb.co/ycF1d97f/pexels-cottonbro-4710932.jpg',
        },
    ];

    return (
        <div className="relative w-full  -mb-2 bg-white dark:bg-gray-900">
            <Slider {...settings}>
                {slides.map((slide) => (
                    <div key={slide.id} className="relative">
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-[400px] object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center text-center justify-center px-3">
                            <h2 className="text-white text-3xl md:text-5xl font-bold">
                                {slide.title}
                            </h2>
                            <p className="text-lg text-gray-100 md:text-xl mb-6 mt-3">
                                {slide.description}
                            </p>
                            <button className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-md font-semibold text-white transition">
                                <Link to='/browseListing'>Browse Listings</Link>
                                
                            </button>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default SliderWithArrows;

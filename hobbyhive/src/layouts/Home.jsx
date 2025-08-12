import React from 'react';
import { Link, useLoaderData } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import HobbyCard from '../pages/HobbyCard';
import { Fade } from "react-awesome-reveal";
import HobbyCategoriesWithTooltips from '../components/HobbyCategoriesWithTooltips';

const Home = () => {
    const allHobbies = useLoaderData()
    // Get only first 6 hobbies for featured section
    const featuredHobbies = allHobbies.slice(0, 6);

    const bannerSlides = [
      {
        title: "Find Your Tribe",
        description: "Connect with people who share your passions",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
        cta: "Browse Groups",
        link: "/groups"
      },
      {
        title: "Start Something New",
        description: "Create your own hobby group today",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
        cta: "Create Group",
        link: "/create-group"
      },
      {
        title: "Never Stop Exploring",
        description: "Discover hobbies you never knew you'd love",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
        cta: "Learn More",
        link: "/groups"
      }
    ];

    return (
        <div className="min-h-screen bg-gray-50">

            <Fade cascade damping={0.15} className="text-3xl font-light text-gray-700 text-center">
            <p>Remember when hobbies were fun?</p>
            <p>...we're bringing back that joy...</p>
            <p>...one passionate community at a time.</p>
            </Fade>

            {/* Banner/Slider Section */}
            <section className="relative h-96 bg-gray-200">
                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={0}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    className="h-full w-full"
                >
                    {bannerSlides.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div 
                                className="h-full w-full bg-cover bg-center"
                                style={{ backgroundImage: `url(${slide.image})` }}
                            >
                                <div className="absolute inset-0 bg-opacity-40 flex items-center justify-center">
                                    <div className="text-center px-4 text-white">
                                        <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                                        <p className="text-xl mb-6">{slide.description}</p>
                                        <Link 
                                            to={slide.link} 
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-medium"
                                        >
                                            {slide.cta}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

  {/* Featured Groups Section (limit to 6 as required) */}
  <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12">Featured Groups</h2>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredHobbies.map(hobby => <HobbyCard key={hobby._id} hobby={hobby}></HobbyCard>)
    }
     
    </div>
    
    <div className="text-center mt-10">
      <Link to="/groups" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium">
        View All Groups
      </Link>
    </div>
  </section>

  {/* Extra Static Section 1 - How It Works */}
  <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-12">How HobbyHive Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">1</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Find a Group</h3>
          <p className="text-gray-600">Browse hundreds of hobby groups in your area</p>
        </div>
        <div className="p-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">2</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Join the Community</h3>
          <p className="text-gray-600">Connect with like-minded enthusiasts</p>
        </div>
        <div className="p-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">3</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Start Enjoying</h3>
          <p className="text-gray-600">Attend events and grow your skills</p>
        </div>
      </div>
    </div>
  </section>
  <HobbyCategoriesWithTooltips></HobbyCategoriesWithTooltips>
</div>
    );
};

export default Home;
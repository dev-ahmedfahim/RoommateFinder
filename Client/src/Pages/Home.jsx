import FeaturedListings from "../Components/FeaturedListing";
import Hero from "../Components/Hero";
import RoommateCta from "../Components/RoommateCta";
import Slider from "../Components/Slider";
import Testimonials from "../Components/Testimonial";

const Home = () => {
  return (
    <>
      <Slider></Slider>
      <Hero></Hero>
      <FeaturedListings></FeaturedListings>
      <Testimonials></Testimonials>
      <RoommateCta></RoommateCta>
    </>
  );
};

export default Home;

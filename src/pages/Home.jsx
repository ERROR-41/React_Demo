import Features from "../components/Home/FeatureComponent/Features";
import CarouselSlide from "../components/Home/Carousel/CarouselSlide";
import Products from "../components/Home/Product/Products";
import Discount from "../components/Home/Discount/Discount";
import Category from "../components/Home/Category/Category";

const Home = () => {
  return (
    <div className="my-8  ">
      <CarouselSlide />
      <Features />
      <Products />
      <Discount />
      <Category/>
    </div>
  );
};

export default Home;

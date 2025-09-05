import { Carousel } from "react-bootstrap";
const HomeImageSlider = () => {
  const slides = [
    {
      id: 1,
      image: "./imgs/sl1.jpg",
      caption: "Welcome to My Shop",
      description: "Discover image slider",
    },
    {
      id: 2,
      image: "./imgs/sl2.jpg",
      caption: "Latest Deals",
      description: "heck out our newest discounts and offers",
    },
    {
      id: 3,
      image: "./imgs/sl3.jpg",
      caption: "Shop Now",
      description: "Browse our collection and find what you love",
    },
  ];
  return (
    <div className="container">
      <Carousel>
        {slides.map((slide) => (
          <Carousel.Item key={slide.id}>
            <img
              src={slide.image}
              className="d-block w-100"
              alt={slide.caption}
            />
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default HomeImageSlider;

// Home.jsx
import React, { useEffect, useState } from "react";
import HomeImageSlider from "./HomeImageSlider";
import ProductListPage from "./ProductListPage";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/items") // Update this URL if needed
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <div className="home-page">
      {/* Image Slider Section */}
      <section className="mb-5">
        <HomeImageSlider />
      </section>

      {/* Product List Section */}
      <section>
        <ProductListPage products={products} />
      </section>
    </div>
  );
};

export default Home;

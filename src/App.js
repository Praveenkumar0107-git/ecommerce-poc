// import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import HomeImageSlider from "./components/HomeImageSlider";
import ProductListPage from "./components/ProductListPage";
import ProductTable from "./components/ProductTable";
import Register from "./components/Register";
import Login from "./components/Login";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./Home";
import Footer from "./components/Footer";
import ProductManager from "./components/ProductManager";
import Crud from "./components/Crud";
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 999,
    image: "./imgs/2.jpeg",
  },
  {
    id: 2,
    name: "Phone",
    price: 10999,
    image: "./imgs/3.jpeg",
  },
  {
    id: 3,
    name: "HeadPhones",
    price: 599,
    image: "./imgs/4.jpeg",
  },
  {
    id: 4,
    name: "Laptop",
    price: 999,
    image: "./imgs/2.jpeg",
  },
  {
    id: 5,
    name: "Phone",
    price: 10999,
    image: "./imgs/3.jpeg",
  },
  {
    id: 6,
    name: "HeadPhones",
    price: 599,
    image: "./imgs/4.jpeg",
  },
];
function App() {
  return (
    <>
      <Router>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">
              🛍️ MyStore
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <Link className="nav-link" to="/">
                  Home
                </Link>
                <Link className="nav-link" to="/products">
                  Products
                </Link>
                <Link className="nav-link" to="/register">
                  Register
                </Link>
                <Link className="nav-link" to="/login">
                  Login
                </Link>
                <Link className="nav-link" to="">
                  Cart
                </Link>
              </ul>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<ProductManager />} />
          <Route path="/" element={<Home products={products} />} />
          <Route path="/" element={<ProductListPage products={products} />} />
          <Route path="/productTable" element={<ProductTable />} />
        </Routes>
        {/* <Header /> */}
        {/* <Register />
      <Login /> */}
        {/* <ProductListPage products={products} /> */}
        {/* <ProductTable /> */}
        {/* <Crud /> */}
        <Footer />
      </Router>
    </>
  );
}

export default App;

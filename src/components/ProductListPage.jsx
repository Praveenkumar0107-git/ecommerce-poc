import { useContext, useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { CartContext } from "./CartContext";

const ProductListPage = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { addToCart } = useContext(CartContext);

  const handleImageClick = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  const handleAddToCart = () => {
    if (selectedProduct) {
      addToCart(selectedProduct);
      handleClose();
    }
  };

  return (
    <div className="container">
      <h2> Product List Page </h2>
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card h-100">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                onClick={() => handleImageClick(product)}
                style={{ cursor: "pointer" }}
              />
              <div className="card-body d-flex flex-column ">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text"> ${product.price} </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header>
          <Modal.Title> {selectedProduct?.name} </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            src={selectedProduct?.image}
            alt={selectedProduct?.name}
            className="img-fluid mb-3"
          />
          <p>
            <strong> Price :</strong> ${selectedProduct?.price}
          </p>
          <p>
            <strong> Description :</strong> This is detailed description of the
            product
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="success" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ProductListPage;

import React, { useEffect, useState } from "react";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    price: "",
    image: "",
    category: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  // Fetch products from dummy JSON
  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };
  // Edit product
  const handleEdit = (product) => {
    setForm(product);
    setIsEditing(true);
  };
  // Update product
  const handleUpdate = (id) => {
    console.log("Updating with:", form);
    setProducts(products.map((p) => (p.id === form.id ? { ...form } : p)));
    setForm({ id: "", name: "", price: "", image: "", category: "" });
    setIsEditing(false);
  };

  // Delete product
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="container">
      <h2>Product Manager</h2>

      <div className="row">
        <div className="col-3">
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            className="form-control"
            onChange={handleChange}
          />
        </div>
        <div className="col-2">
          <input
            name="price"
            placeholder="Price"
            type="number"
            className="form-control"
            value={form.price}
            onChange={handleChange}
          />
        </div>
        <div className="col-3">
          <input
            type="file"
            name="image"
            accept="image/*"
            className="form-control"
            onChange={handleImageUpload}
          />
          {form.image && (
            <img src={form.image} alt="Preview" width="80" height="50" />
          )}
        </div>
        <div className="col-3">
          <input
            name="category"
            placeholder="Category"
            className="form-control"
            value={form.category}
            onChange={handleChange}
          />
        </div>
        <div className="col-1">
          {isEditing ? (
            <button onClick={handleUpdate}>Update</button>
          ) : (
            <button className="btn btn-primary" disabled>
              Add
            </button>
          )}
        </div>
      </div>
      <div className="table-resposnive col-10 mt-3">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price (₹)</th>
              <th> Image </th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.name}</td>
                <td>{prod.price}</td>
                <td>
                  {prod.image ? (
                    <img
                      src={prod.image}
                      alt={prod.name}
                      width="80"
                      height="50"
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>{prod.category}</td>
                <td>
                  <button
                    className="btn btn-primary me-2"
                    onClick={() => handleEdit(prod)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger "
                    onClick={() => handleDelete(prod.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManager;

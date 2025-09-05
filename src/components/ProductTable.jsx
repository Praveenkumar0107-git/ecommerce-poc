import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3001/products";

function ProductTable() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get(API_URL).then((res) => setProducts(res.data));
  }, []);

  const handleAddOrUpdate = async () => {
    if (!name || !price) return alert("Enter both name and price");

    const newProduct = { name, price };

    if (editId !== null) {
      await axios.put(`${API_URL}/${editId}`, newProduct);
      setEditId(null);
    } else {
      await axios.post(API_URL, newProduct);
    }

    const res = await axios.get(API_URL);
    setProducts(res.data);
    setName("");
    setPrice("");
  };

  const handleEdit = (product) => {
    setName(product.name);
    setPrice(product.price);
    setEditId(product.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    const res = await axios.get(API_URL);
    setProducts(res.data);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Product List</h2>
      <table
        style={{ margin: "auto", borderCollapse: "collapse", width: "60%" }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Price</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {product.name}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {product.price}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                <button onClick={() => handleEdit(product)}>Edit</button>
                <button onClick={() => handleDelete(product.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button onClick={handleAddOrUpdate}>
          {editId !== null ? "Update Product" : "Add Product"}
        </button>
      </div>
    </div>
  );
}

export default ProductTable;

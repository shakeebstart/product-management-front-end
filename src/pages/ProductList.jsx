import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import NavBar from "../component/NavBar";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  useEffect(() => {
    fetchProducts();
  }, []);
  const fetchProducts = async (page = 1) => {
    setLoading(true);
    try {
      const response = await api.get(`/api/products?page=${page}`);
      setProducts(response.data.data);
      setPagination({
        currentPage: response.data.current_page,
        lastPage: response.data.last_page,
        total: response.data.total,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/api/products/${id}`);
        fetchProducts(pagination.currentPage);
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };
  const goToPage = (page) => {
    if (page >= 1 && page <= pagination.lastPage && page !== pagination.currentPage) {
      fetchProducts(page);
    }
  };
  return (
    <div>
      <NavBar />
      <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Product List</h2>
          <Link to="/products/create" className="btn btn-success">
            Add New Product
          </Link>
        </div>
        <div className="table-responsive">
        <table className="table ">
        <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>{product.price}</td>
                  <td>{product.quantity}</td>
                  <td>{product.status}</td>
                  <td>
                    <Link
                      to={`/products/edit/${product.id}`}
                      className="btn btn-sm btn-primary me-2"
                    >
                      Edit
                    </Link>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pagination.lastPage > 1 && (
              <nav aria-label="Page navigation" className="mt-4">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${pagination.currentPage === 1 ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => goToPage(pagination.currentPage - 1)}
                      disabled={pagination.currentPage === 1}
                    >
                      Previous
                    </button>
                  </li>

                  {[...Array(pagination.lastPage)].map((_, index) => {
                    const pageNum = index + 1;
                    if (
                      pageNum === 1 ||
                      pageNum === pagination.lastPage ||
                      Math.abs(pageNum - pagination.currentPage) <= 2
                    ) {
                      return (
                        <li
                          key={pageNum}
                          className={`page-item ${pagination.currentPage === pageNum ? "active" : ""}`}
                        >
                          <button className="page-link" onClick={() => goToPage(pageNum)}>
                            {pageNum}
                          </button>
                        </li>
                      );
                    } else if (
                      pageNum === pagination.currentPage - 3 ||
                      pageNum === pagination.currentPage + 3
                    ) {
                      return (
                        <li key={pageNum} className="page-item disabled">
                          <span className="page-link">...</span>
                        </li>
                      );
                    }
                    return null;
                  })}

                  <li
                    className={`page-item ${
                      pagination.currentPage === pagination.lastPage ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => goToPage(pagination.currentPage + 1)}
                      disabled={pagination.currentPage === pagination.lastPage}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            )}
              <div className="text-center text-muted mt-3">
              Showing page {pagination.currentPage} of {pagination.lastPage} ({pagination.total} products)
            </div>
      </div>
    </div>
  );
};
export default ProductList;

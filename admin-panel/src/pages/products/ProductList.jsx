import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination";
import ConfirmModal from "../../components/ConfirmModal";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {
  setLoading(true);

  const res = await API.get(
    `/products?limit=10&skip=${(page - 1) * 10}`
  );

  /* Get locally added or edited products */
  const localProducts =
    JSON.parse(localStorage.getItem("localProducts")) || [];

  /* Override API products with edited versions */
  const apiProducts = res.data.products.map((apiProd) => {
    const edited = localProducts.find(
      (lp) => Number(lp.id) === Number(apiProd.id)
    );

    return edited || apiProd;
  });

  /* Products added locally but not in API */
  const newLocalProducts = localProducts.filter(
    (lp) => !apiProducts.some((ap) => ap.id === lp.id)
  );

  const combined = [...newLocalProducts, ...apiProducts];

  setAllProducts(combined);
  setProducts(combined);
  setTotal(res.data.total + newLocalProducts.length);

  setLoading(false);
};

  /* ---------- Search ---------- */
  useEffect(() => {
    const filtered = allProducts.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );

    setProducts(filtered);
  }, [search, allProducts]);

  /* ---------- Delete ---------- */
  const handleDelete = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    setProducts(products.filter((p) => p.id !== selectedId));

    const local =
      JSON.parse(localStorage.getItem("localProducts")) || [];

    localStorage.setItem(
      "localProducts",
      JSON.stringify(local.filter(p => p.id !== selectedId))
    );

    setShowModal(false);
  };

  return (
    <AdminLayout>
      <div className="products-header d-flex justify-content-between mb-3">
  <h3>Products</h3>

  <Link to="/products/add" className="btn btn-primary">
    Add Product
  </Link>
</div>


      {/* Search Bar */}
      <div className="mb-3">
        <input
          placeholder="Search product..."
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <Loader />
      ) : (
       <table className="table table-hover bg-white product-table">

          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>
                  <img
                    src={p.thumbnail || p.images?.[0]}
                    width="50"
                  />
                </td>

                <td>{p.title}</td>
                <td>${p.price}</td>
                <td>{p.stock || 0}</td>

                <td>
                  <Link
                    to={`/products/${p.id}`}
                    className="btn btn-sm btn-info me-2"
                  >
                    View
                  </Link>

                  <Link
                    to={`/products/edit/${p.id}`}
                    className="btn btn-sm btn-warning me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Pagination page={page} setPage={setPage} total={total} />

      <ConfirmModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmDelete}
      />
    </AdminLayout>
  );
}

export default ProductList;

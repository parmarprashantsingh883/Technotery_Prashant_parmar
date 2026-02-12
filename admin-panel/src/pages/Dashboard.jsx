import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import API from "../api/axios";
import { Link } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState({});
  const [recentProducts, setRecentProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await API.get("/products?limit=100");

    const apiProducts = res.data.products;
    const localProducts =
      JSON.parse(localStorage.getItem("localProducts")) || [];

    const allProducts = [...localProducts, ...apiProducts];

    /* Stats */
    const categorySet = new Set(
      allProducts.map((p) => p.category)
    );

    const lowStock = allProducts.filter(
      (p) => (p.stock || 0) < 20
    );

    const avgPrice =
      allProducts.reduce((sum, p) => sum + (p.price || 0), 0) /
      allProducts.length;

    setStats({
      totalProducts: allProducts.length,
      categories: categorySet.size,
      lowStock: lowStock.length,
      avgPrice: avgPrice.toFixed(2)
    });

    /* Recent Products */
    setRecentProducts(allProducts.slice(0, 5));

    /* Category count */
    const catCount = {};
    allProducts.forEach((p) => {
      catCount[p.category] =
        (catCount[p.category] || 0) + 1;
    });

    setCategories(
      Object.entries(catCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
    );
  };

  return (
    <AdminLayout>
      <h3 className="mb-4">Dashboard</h3>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <StatCard title="Total Products" value={stats.totalProducts} />
        <StatCard title="Categories" value={stats.categories} />
        <StatCard title="Low Stock" value={stats.lowStock} />
        <StatCard title="Avg Price" value={`$${stats.avgPrice}`} />
      </div>

      {/* Quick actions */}
      <div className="mb-4">
        <Link to="/products/add" className="btn btn-primary me-2   " id="dash-btn">
          Add Product
        </Link>
        <Link to="/products" className="btn btn-outline-primary">
          Manage Products
        </Link>
      </div>

      <div className="row">
        {/* Recent Products */}
        <div className="col-md-8 mb-4">
          <div className="card shadow-sm p-3">
            <h5>Recent Products</h5>

            <table className="table mt-3">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.title}</td>
                    <td>${p.price}</td>
                    <td>{p.stock || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Categories */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm p-3">
            <h5>Top Categories</h5>

            <ul className="list-group mt-3">
              {categories.map(([name, count]) => (
                <li
                  key={name}
                  className="list-group-item d-flex justify-content-between"
                >
                  {name}
                  <span className="badge bg-primary">
                    {count}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

/* Stat Card Component */
function StatCard({ title, value }) {
  return (
    <div className="col-md-3 col-sm-6">
      <div className="dash-card">
        <h5>{title}</h5>
        <h2>{value || 0}</h2>
      </div>
    </div>
  );
}

export default Dashboard;

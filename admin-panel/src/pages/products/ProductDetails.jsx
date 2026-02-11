import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";
import Loader from "../../components/Loader";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) =>
      setProduct(res.data)
    );
  }, [id]);

  if (!product) return <Loader />;

  return (
    <AdminLayout>
      <div className="product-view-card">

        {/* Header */}
        <div className="product-view-header">
          <h3>{product.title}</h3>

          <div>
            <Link
              to="/products"
              className="btn btn-secondary me-2"
            >
              Back
            </Link>

            <Link
              to={`/products/edit/${product.id}`}
              className="btn btn-warning"
            >
              Edit
            </Link>
          </div>
        </div>

        <div className="row mt-4">
          {/* Image */}
          <div className="col-md-5 text-center">
            <div className="product-img-box">
              <img
                src={product.thumbnail}
                alt={product.title}
              />
            </div>
          </div>

          {/* Details */}
          <div className="col-md-7">
            <div className="product-info">

              <p className="product-description">
                {product.description}
              </p>

              <div className="product-price">
                ${product.price}
              </div>

              <div className="product-stock">
                Stock:
                <span
                  className={
                    product.stock > 20
                      ? "stock-good"
                      : "stock-low"
                  }
                >
                  {product.stock}
                </span>
              </div>

              <div className="product-meta mt-3">
                <p><strong>Brand:</strong> {product.brand}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Rating:</strong> {product.rating}</p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}

export default ProductDetails;

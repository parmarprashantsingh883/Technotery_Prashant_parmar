import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";
import API from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    title: "",
    price: "",
    shortDescription: "",
    description: "",
    image: ""
  });

  /* ---------- Specifications ---------- */
  const [specs, setSpecs] = useState([
    { key: "", value: "" }
  ]);

  /* ---------- Load product ---------- */
  useEffect(() => {
    if (!isEdit) return;

    const localProducts =
      JSON.parse(localStorage.getItem("localProducts")) || [];

    const localProduct = localProducts.find(
      (p) => String(p.id) === id
    );

    if (localProduct) {
      setForm({
        name: localProduct.brand || "",
        title: localProduct.title || "",
        price: localProduct.price || "",
        shortDescription: localProduct.category || "",
        description: localProduct.description || "",
        image: localProduct.images?.[0] || ""
      });

      setSpecs(
        localProduct.specifications || [
          { key: "", value: "" }
        ]
      );
    } else {
      API.get(`/products/${id}`).then((res) => {
        const p = res.data;

        setForm({
          name: p.brand || "",
          title: p.title || "",
          price: p.price || "",
          shortDescription: p.category || "",
          description: p.description || "",
          image: p.thumbnail || ""
        });
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ---------- Specifications Functions ---------- */
  const addSpec = () => {
    setSpecs([...specs, { key: "", value: "" }]);
  };

  const removeSpec = (index) => {
    const updated = specs.filter((_, i) => i !== index);
    setSpecs(updated);
    
  };

  const handleSpecChange = (index, field, value) => {
    const updated = [...specs];
    updated[index][field] = value;
    setSpecs(updated);
  };

  /* ---------- Submit ---------- */
const submit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const localProducts =
      JSON.parse(localStorage.getItem("localProducts")) || [];

    if (isEdit) {
      const updatedProduct = {
        id: Number(id),
        title: form.title,
        price: Number(form.price),
        description: form.description,
        brand: form.name,
        category: form.shortDescription,
        images: [form.image],
        specifications: specs
      };

      const index = localProducts.findIndex(
        (p) => Number(p.id) === Number(id)
      );

      if (index > -1) {
        localProducts[index] = updatedProduct;
      } else {
        localProducts.push(updatedProduct);
      }

      localStorage.setItem(
        "localProducts",
        JSON.stringify(localProducts)
      );

      toast.success("Product updated successfully");
    } else {
      const res = await API.post("/products/add", {
        title: form.title,
        price: Number(form.price),
        description: form.description,
        brand: form.name,
        category: form.shortDescription,
        images: [form.image]
      });

      const newProduct = {
        ...res.data,
        id: Date.now(),
        specifications: specs
      };

      localStorage.setItem(
        "localProducts",
        JSON.stringify([newProduct, ...localProducts])
      );

      toast.success("Product added successfully");
    }

    navigate("/products");
  } catch (error) {
    toast.error("Operation failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <AdminLayout>
      <div className="product-form-wrapper">

        <div className="form-header">
          <h3>{isEdit ? "Edit Product" : "Add Product"}</h3>
        </div>

        <div className="form-card">
          <form onSubmit={submit} className="row g-3">

            <div className="col-md-6">
              <label>Name</label>
              <input
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label>Title</label>
              <input
                name="title"
                className="form-control"
                value={form.title}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label>Price</label>
              <input
                type="number"
                name="price"
                className="form-control"
                value={form.price}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-8">
              <label>Short Description</label>
              <input
                name="shortDescription"
                className="form-control"
                value={form.shortDescription}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label>Image URL</label>
              <input
                name="image"
                className="form-control"
                value={form.image}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              {form.image && (
                <img
                  src={form.image}
                  style={{ maxHeight: "120px" }}
                />
              )}
            </div>

            <div className="col-12">
              <label>Description</label>
              <textarea
                name="description"
                rows="4"
                className="form-control"
                value={form.description}
                onChange={handleChange}
              />
            </div>

            {/* ---------- Specifications ---------- */}
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center">
                <label>Specifications</label>

                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={addSpec}
                >
                  Add Spec
                </button>
              </div>

              {specs.map((spec, index) => (
                <div className="row mt-2" key={index}>
                  <div className="col-md-5">
                    <input
                      placeholder="Key (e.g. RAM)"
                      className="form-control"
                      value={spec.key}
                      onChange={(e) =>
                        handleSpecChange(
                          index,
                          "key",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="col-md-5">
                    <input
                      placeholder="Value (e.g. 16GB)"
                      className="form-control"
                      value={spec.value}
                      onChange={(e) =>
                        handleSpecChange(
                          index,
                          "value",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="col-md-2">
                    <button
                      type="button"
                      className="btn btn-danger w-100"
                      onClick={() => removeSpec(index)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-12 text-end">
              <button className="btn btn-primary">
                {loading
                  ? "Saving..."
                  : isEdit
                  ? "Update Product"
                  : "Add Product"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </AdminLayout>
  );
}

export default ProductForm;

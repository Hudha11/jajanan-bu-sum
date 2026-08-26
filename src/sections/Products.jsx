import React from "react";
import { ArrowRight } from "lucide-react";

function Products({ products, onWhatsapp }) {
  return (
    <section className="products section" id="produk">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-label">Jajanan kami</span>

            <h2>
              Favorit yang dibuat
              <br />
              <em>setiap hari.</em>
            </h2>
          </div>

          <p>
            Menu dapat berubah mengikuti ketersediaan dan produksi hari itu.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-photo"
                  loading="lazy"
                />

                <small>{product.tag}</small>
              </div>

              <div className="product-body">
                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <button onClick={onWhatsapp}>
                  Tanyakan ketersediaan
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;

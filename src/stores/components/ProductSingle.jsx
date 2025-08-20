import React from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { useUser } from "../context/UserContext";

const ProductSingle = ({ data, idKey = "id", brandKey = "brand", modelKey = "model" }) => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { placeOrder } = useOrders();
  const { user } = useUser();

  const product = data.find((item) => String(item[idKey]) === id);

  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "2rem" }}>Product Not Found</h2>;
  }

  const handleAddToCart = () => {
    addToCart(product)
    alert('Item successfully added to cart.')
  }

  const handlePlaceOrder = () => {
    if (!user) {
      alert("Please sign in to place an order.");
      return;
    }

    const orderItem = {
      name: product[modelKey],
      quantity: 1,
      price: product.price,
    };

    placeOrder([orderItem]); // wrap in array
    alert("Order placed successfully!");
  };
  return (
    <div className="ind-section">
      <div className="ind-image">
        <img src={product.image} alt={product[modelKey]} />
      </div>
      <div className="ind-details space">
        <div className="ind-company">
          <h2>{product[brandKey]}</h2>
        </div>
        <div className="ind-model space">
          <h3>{product[modelKey]}</h3>
        </div>
        <div className="ind-price space">
          <h2>₹{product.price}</h2>
        </div>
        {product.description && (
          <div className="ind-desc space">
            <p>{product.description}</p>
          </div>
        )}
        <div className="space">
          <button onClick={handleAddToCart} style={{ marginRight: "10px" }}>
            Add to Cart
          </button>
          <button onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductSingle;

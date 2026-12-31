
import { Link } from "react-router-dom";
import QuantityControls from "../components/QuantityControls";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    cartTotal,
    clearCart
  } = useCart();

  const delivery =
    cartTotal === 0 || cartTotal >= 999 ? 0 : 99;

  const total = cartTotal + delivery;

  return (
    <main className="container">
      <h1 className="page-title">Your shopping cart</h1>

      {cart.length === 0 ? (
        <div className="empty">
          <h2>Your cart is empty</h2>

          <p style={{ margin: "12px 0 22px" }}>
            Looks like you haven't added anything yet.
          </p>

          <Link to="/products" className="primary-btn">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section>
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div style={{ flex: 1 }}>
                  <h3>{item.name}</h3>

                  <p className="muted">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>

                  <QuantityControls item={item} quantity={item.quantity} />
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <button className="secondary-btn" onClick={clearCart}>
              Clear cart
            </button>
          </section>

          <aside className="summary">
            <h2>Order summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <strong>
                {delivery === 0 ? "Free" : `₹${delivery}`}
              </strong>
            </div>

            <hr />

            <div className="summary-row">
              <strong>Total</strong>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <button
              className="primary-btn"
              onClick={() =>
                alert("Checkout is a demo feature. No payment was collected.")
              }
            >
              Proceed to checkout
            </button>

            <p className="muted" style={{ fontSize: 11, marginTop: 12 }}>
              Free delivery on orders of ₹999 or more.
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}

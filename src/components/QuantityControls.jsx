import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function QuantityControls({ item, quantity }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="quantity" aria-label={`Cart controls for ${item.name}`}>
      <button type="button" onClick={() => updateQuantity(item.id, quantity - 1)} aria-label={`Decrease ${item.name} quantity`}>
        <Minus size={15} />
      </button>
      <span aria-live="polite">{quantity}</span>
      <button type="button" onClick={() => updateQuantity(item.id, quantity + 1)} aria-label={`Increase ${item.name} quantity`}>
        <Plus size={15} />
      </button>
      <button type="button" className="quantity-remove" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name} from cart`}>
        <Trash2 size={15} />
      </button>
    </div>
  );
}

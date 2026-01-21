import "./CartItem.css";

interface CartItemProps {
  food_id: number;
  name: string;
  price: number;
  qty: number;
  onRemove: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  handleChange: (value: string) => void;
}

export default function CartItem({
  food_id,
  name,
  price,
  qty,
  onRemove,
  onIncrease,
  onDecrease,
  handleChange,
}: CartItemProps) {
  return (
    <li className="cart-item">
      <div className="cart-det">
        <span>
          {name} - ₹{price}{" "}
        </span>
        <div className="cart-action">
          <button onClick={onDecrease}>-</button>
          <span>{qty}</span>
          <button onClick={onIncrease}>+</button>
          <span>= ₹{price * qty}</span>
          <button onClick={onRemove}>Remove</button>
        </div>
      </div>
      <input
        type="text"
        name="description"
        placeholder="description"
        onChange={(e) => handleChange(e.target.value)}
      />
    </li>
  );
}

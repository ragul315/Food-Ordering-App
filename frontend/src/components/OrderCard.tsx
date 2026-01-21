import { updateOrderStatus } from "../api/client";
import "./OrderCard.css";

interface OrderItem {
  food_id: number;
  food_name: string;
  qty: number;
  unit_price: number;
  description?:string;
}

interface OrderCardProps {
  id: number;
  status: string;
  total_price: number;
  created_at: Date;
  user_name:string;
  items: OrderItem[];
  onReload: () => void;
}

export default function OrderCard({
  id,
  status,
  total_price,
  created_at,
  items,
  user_name,
  onReload,
}: OrderCardProps) {
  const role = localStorage.getItem("role");
  async function handleStatusChange(newStatus: string) {
    try {
      await updateOrderStatus(id, newStatus);
      alert(`Order #${id} status updated to ${newStatus}`);
      onReload();
    } catch (err: any) {
      alert("Failed to update order status.");
    }
  }

  return (
    <div className="order-card">
      <div className="odr-rib">
        <h3>Order: #{id}</h3>
        <p className="odr-dt">
          Ordered at: {new Date(created_at).toLocaleString()}
        </p>
      </div>
      {role == "ADMIN" &&(<h3>Customer: {user_name}</h3>)}
      <p>Status: {status}</p>
      <p>Total: ₹{total_price}</p>
      <details className="food-items">
        <summary>View Items</summary>
        <ul className="food-items">
          {items.map((item, idx) => (
            <li key={idx}>
              {item.food_name} (x{item.qty}) - ₹{item.unit_price}
              {item.description && <p className="item-description">{item.description}</p>}
            </li>
          ))}
        </ul>
      </details>

      {role == "ADMIN" && (
        <div className="admin-controls">
          <label>Change Status: </label>
          <select
            onChange={(e) => handleStatusChange(e.target.value)}
            defaultValue={status}
          >
            <option value="" disabled>
              Select status
            </option>
            <option value="PLACED">Placed</option>
            <option value="PREPARING">Preparing</option>
            <option value="DELIVERED">Delivered</option>
          </select>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import {
  addFoodItems,
  updateFoodItem,
  updateFoodAvailabl,
  deleteFoodItem,
} from "../api/client";
import "./AdminFoodCard.css";

interface FoodItem {
  id: number;
  name: string;
  price: number;
  category: string;
  is_available: string;
  img_url:string;
}

interface AdminFoodCardProps {
  food: FoodItem;
  onRefresh: () => void;
}

export default function AdminFoodCard({ food, onRefresh }: AdminFoodCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedFood, setEditedFood] = useState(food);
  const [error, setError] = useState("");

  async function handleAvailabilityChange(newStatus: string) {
    try {
      await updateFoodAvailabl(food.id, newStatus);
      onRefresh();
    } catch (e) {
      setError("Failed to update is_available");
    }
  }

  async function handleSave() {
    try {
      await updateFoodItem(food.id, editedFood);
      setIsEditing(false);
      onRefresh();
    } catch (e) {
      setError("Failed to save changes");
    }
  }

  async function handleDelete() {
    try {
      await deleteFoodItem(food.id);
      onRefresh();
    } catch (e) {
      setError("Food Item cannot be deleted");
    }
  }
  async function handleDuplicateFood() {
    try {
      await addFoodItems({
        name: food.name,
        price: food.price,
        category: food.category,
        is_available: food.is_available,
        img_url:food.img_url
      });
      onRefresh();
    } catch (e) {
      setError("Food Item cannot be duplicated");
    }
  }

  return (
    <div className="admin-food-card">
      {!isEditing ? (
        <>
          <img className="food-img" src={food.img_url} alt="" />
          <h3>{food.name}</h3>
          <p>₹{food.price}</p>
          <p>Category: {food.category}</p>
          <label>
            Availability:
            <select
              value={food.is_available}
              onChange={(e) => handleAvailabilityChange(e.target.value)}
              defaultValue={food.is_available}
            >
              <option value="AVAILABLE">Available</option>
              <option value="UNAVAILABLE">Unavailable</option>
            </select>
          </label>
          <div className="card-actions">
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="dup-btn" onClick={handleDuplicateFood}>
              ⧉
            </button>
            <button className="del-btn" onClick={handleDelete}>
              Delete
            </button>
          </div>
          {error && <p className="error">{error}</p>}
        </>
      ) : (
        <>
          <input
            type="text"
            value={editedFood.img_url}
            onChange={(e) =>
              setEditedFood({ ...editedFood, img_url: e.target.value })
            }
          />
          <input
            type="text"
            value={editedFood.name}
            onChange={(e) =>
              setEditedFood({ ...editedFood, name: e.target.value })
            }
          />
          <input
            type="number"
            value={editedFood.price}
            onChange={(e) =>
              setEditedFood({ ...editedFood, price: Number(e.target.value) })
            }
          />
          <select
            value={editedFood.category}
            onChange={(e) =>
              setEditedFood({ ...editedFood, category: e.target.value })
            }
          >
            <option value="STARTER">Starter</option>
            <option value="MAIN_COURSE">Main Course</option>
            <option value="DESSERT">Dessert</option>
            <option value="DRINK">Drink</option>
          </select>
          <div className="edit-actions">
            <button className="edit-btn" onClick={handleSave}>
              Save
            </button>
            <button className="del-btn" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
          {error && <p className="error">{error}</p>}
        </>
      )}
    </div>
  );
}

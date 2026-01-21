import { useEffect, useState } from "react";
import { getFoodItems, addFoodItems } from "../api/client";
import AdminFoodCard from "../components/AdminFoodCard";
import "./AdminDashboard.css";
import FilterForm from "../components/FilterForm";
import Pagination from "../components/Pagination";

interface FoodItem {
  id: number;
  name: string;
  price: number;
  category: string;
  is_available: string;
  img_url:string;
}

export default function AdminDashboard() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [newFood, setNewFood] = useState({ name: "", price: 0, category: "", is_available: "AVAILABLE" ,img_url:""});
  const [error,setError]=useState("");
  const [filter, setFilter] = useState({
    category: "",
    is_available: "",
    min_price: 0,
    max_price: 0,
    search:""
  });
  const [page , setPage]=useState(1);
  const [limit,setLimit]=useState(5);
  async function fetchFoods(
    category?: string,
    is_available?: string,
    min_price?: number,
    max_price?: number,
    search?:string,
  ) {
    try {
      const data = await getFoodItems(
        category,
        is_available,
        min_price,
        max_price,
        page,
        limit
      );
      let filtered = data;
      if (search) {
        filtered = filtered.filter((f:FoodItem) =>
          f.name.toLowerCase().includes(search.toLowerCase()),
        );
        
      }
      setFoods(filtered);
    } catch (err: any) {
      setError("Failed to load fooditems");
    } 
  }

  useEffect(() => {
    fetchFoods();
  }, [page,limit]);

  async function handleAddFood() {
    await addFoodItems(newFood);
    setNewFood({ name: "", price: 0, category: "", is_available: "AVAILABLE" ,img_url:""});
    fetchFoods();
  }
  function handleFilterChange(newFilters: {
    category: string;
    is_available: string;
    min_price: number;
    max_price: number;
    search: string;
  }) {
    setFilter(newFilters);
    fetchFoods(
      newFilters.category || undefined,
      newFilters.is_available || undefined,
      newFilters.min_price || undefined,
      newFilters.max_price || undefined,
      newFilters.search||undefined,
    );
    
  }

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="add-food-form">
        <h3>Add New Food</h3>
        <div className="food-form">

        <div className="form-group src-style">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newFood.name}
          onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
        />
          <label htmlFor="name">Name</label>
        </div>
        <div className="form-group src-style">
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={newFood.price}
          onChange={(e) => setNewFood({ ...newFood, price: Number(e.target.value) })}
        />
          <label htmlFor="price">Price</label>
        </div>
        <select
          value={newFood.category}
          onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}
          >
          <option value="">Select Category</option>
          <option value="STARTER">Starter</option>
          <option value="MAIN_COURSE">Main Course</option>
          <option value="DESSERT">Dessert</option>
          <option value="DRINK">Drink</option>
        </select>
        <div className="form-group src-style">
         <input
          type="text"
          name="img_url"
          placeholder="img_url"
          value={newFood.img_url}
          onChange={(e) => setNewFood({ ...newFood, img_url: e.target.value })}
          />
          <label htmlFor="img_url">Image URL</label>
        </div>
        <button onClick={handleAddFood}>Add Food</button>
          </div>
        <p className="error">{error}</p>
      </div>

      <h3>Food Items</h3>
      <FilterForm
        category={filter.category}
        is_available={filter.is_available}
        min_price={filter.min_price}
        max_price={filter.max_price}
        search={filter.search}
        onFilterChange={handleFilterChange}
      />
      <div className="food-card-grid">
        {foods.map((food) => (
          <AdminFoodCard key={food.id} food={food} onRefresh={fetchFoods} />
        ))}
      </div>
      <Pagination limit={limit} page={page} setLimit={setLimit} setPage={setPage}/>
    </div>

  );
}

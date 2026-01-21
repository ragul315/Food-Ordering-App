import { useState, useEffect } from "react";
import { getFoodItems } from "../api/client";
import FoodCard from "../components/FoodCard";
import FilterForm from "../components/FilterForm";
import "./Home.css";
import { useCart } from "../context/CartContext";
import Pagination from "../components/Pagination"
import { useDebounce } from "../hooks/useDebounce";


interface FoodItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  category: string;
  is_available: string;
  img_url:string;
}
function Home() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState({
    category: "",
    is_available: "",
    min_price: 0,
    max_price: 0,
    search:""
  });
  const [page , setPage]=useState(1);
  const [limit,setLimit]=useState(10);
  const { cart, setCart } = useCart();
  const debouncedFilter = useDebounce(filter,500);
  async function fetchFoods(
 
  ) {
    try {
      const data = await getFoodItems(
        debouncedFilter.category||undefined,
        debouncedFilter.is_available||undefined,
        debouncedFilter.min_price||undefined,
        debouncedFilter.max_price||undefined,
        page,
        limit
      );
      let filtered = data;
      if (debouncedFilter.search) {
        filtered = filtered.filter((f:FoodItem) =>
          f.name.toLowerCase().includes(debouncedFilter.search.toLowerCase()),
        );
      }
      setFoods(filtered);
    } catch (err: any) {
      setError("Failed to load fooditems");
    } finally {
      setLoading(false);
    }
    
  }

  useEffect(() => {
    fetchFoods();
  }, [debouncedFilter,page,limit]);
  function handleFilterChange(newFilters: {
    category: string;
    is_available: string;
    min_price: number;
    max_price: number;
    search: string;
  }) {
    setFilter(newFilters);
    // fetchFoods(
    //   newFilters.category || undefined,
    //   newFilters.is_available || undefined,
    //   newFilters.min_price || undefined,
    //   newFilters.max_price || undefined,
    //   newFilters.search||undefined,
    // );
    setPage(1)
  }

  function addToCart(item: FoodItem) {
    const curIndex = cart.findIndex((c) => c.id === item.id);
    let newCart = [...cart];
    if (curIndex !== -1) {
      newCart[curIndex].qty += 1;
    } else {
      newCart.push({ ...item, qty: 1 });
    }
    setCart(newCart);
  }

  if (loading) return <p>Loading food items...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="home-container">
      <h2>Food Menu</h2>
      <FilterForm
        category={filter.category}
        is_available={filter.is_available}
        min_price={filter.min_price}
        max_price={filter.max_price}
        search={filter.search}
        onFilterChange={handleFilterChange}
      />
      <div className="food-grid">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            id={food.id}
            name={food.name}
            price={food.price}
            category={food.category}
            is_available={food.is_available}
            img_url={food.img_url}
            onAddToCart={() => addToCart(food)}
          />
        ))}
      </div>
      <Pagination limit={limit} page={page} setLimit={setLimit} setPage={setPage}/>
    </div>
  );
}
export default Home;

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
  const { cart, addToCart,increaseQty,decreaseQty } = useCart();
  const [totalPage,setTotalPage] = useState(1);
  const debouncedFilter = useDebounce(filter,500);
  async function fetchFoods() {
  try {
    const response = await getFoodItems(
      debouncedFilter.category || undefined,
      debouncedFilter.is_available || undefined,
      debouncedFilter.min_price || undefined,
      debouncedFilter.max_price || undefined,
      page,
      limit,
      debouncedFilter.search || ""
    );

    setFoods(response.data.items);
    setTotalPage(response.data.total_pages);
  } catch {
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
    setPage(1)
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
            qty={cart.find((f)=> f.id === food.id)?.qty||0}
            onAddToCart={() => addToCart(food)}
            onIncrease={()=> increaseQty(food.id)}
            onDecrease={()=> decreaseQty(food.id)}
          />
        ))}
      </div>
      <Pagination limit={limit} page={page} setLimit={setLimit} setPage={setPage} totalPage={totalPage}/>
    </div>
  );
}
export default Home;

import React from "react";
import "./FilterForm.css";
interface FilterFormProps {
  category: string;
  is_available: string;
  min_price: number;
  max_price: number;
  search: string;
  onFilterChange: (filters: {
    category: string;
    is_available: string;
    min_price: number;
    max_price: number;
    search: string;
  }) => void;
}

function FilterForm({
  category,
  is_available,
  min_price,
  max_price,
  search,
  onFilterChange,
}: FilterFormProps) {
  function handleChange(
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>,
  ) {
    const { name, value } = e.target;
    onFilterChange({
      category,
      is_available,
      min_price,
      max_price,
      search,
      [name]: value,
    });
  }
  return (
    <div className="filter-form">
      <div className="form-group src-style">
        <input
          type="text"
          name="search"
          value={search}
          placeholder="Search Foods"
          onChange={handleChange}
        />
        <label htmlFor="search">Search Food</label>
      </div>
      <select name="category" value={category} onChange={handleChange}>
        <option value="">All Category</option>
        <option value="STARTER">Sarter</option>
        <option value="MAIN_COURSE">Main Course</option>
        <option value="DESSERT">Desert</option>
        <option value="DRINK">Drink</option>
      </select>
      <select name="is_available" value={is_available} onChange={handleChange}>
        <option value="">All</option>
        <option value="AVAILABLE">Available</option>
        <option value="UNAVAILABLE">Unavailable</option>
      </select>
      <div className="form-group src-style">
        <input
          type="number"
          name="min_price"
          value={min_price}
          onChange={handleChange}
          min={0}
          max={5000}
        />
        <label htmlFor="min_price">Min Price</label>
      </div>
      <div className="form-group src-style">
        <input
          type="number"
          name="max_price"
          value={max_price}
          onChange={handleChange}
          min={0}
          max={5000}
        />
        <label htmlFor="max_price">Max Price</label>
      </div>
    </div>
  );
}
export default FilterForm;

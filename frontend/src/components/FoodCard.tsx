import "./FoodCard.css";

interface FoodCardProps{
    id:number;
    name:string;
    price:number;
    category:string;
    is_available:string;
    img_url:string;
    onAddToCart:()=>void;
}

function FoodCard( {name,price,category,is_available,img_url,onAddToCart}:FoodCardProps){
    const isUnavailable = is_available === "UNAVAILABLE";
    return(
        
        <div className={`food-card ${isUnavailable ? "disabled" : ""}`}>
            <img className="food-img" src={img_url} alt="" />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>Category:{category}</p>
            <button onClick={onAddToCart} disabled={isUnavailable}>{isUnavailable ? "Out of Stock" : "Add to Cart"}</button>
        </div>
    );

}
export default FoodCard
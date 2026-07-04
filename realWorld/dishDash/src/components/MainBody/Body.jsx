import FoodCard from '../../layouts/FoodCard/FoodCard';
import './Body.css';
import resData from '../../layouts/data/restaurents.json';

const restaurants = resData.map((item) => item.info);



function Body() {
  return (
    <div className="body-container">
      <h2>Popular Restaurants</h2>
      <div className="food-grid">
        {restaurants.map((restaurant) => (
          <FoodCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}

export default Body;
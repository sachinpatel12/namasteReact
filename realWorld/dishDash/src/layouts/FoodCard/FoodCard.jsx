import './FoodCard.css';

const SWIGGY_IMAGE_BASE =
  'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/';

function FoodCard({ restaurant }) {
  const {
    name,
    locality,
    areaName,
    costForTwo,
    cuisines,
    avgRatingString,
    totalRatingsString,
    sla,
    aggregatedDiscountInfoV3,
    cloudinaryImageId,
    cta,
  } = restaurant;

  const imageUrl = cloudinaryImageId
    ? `${SWIGGY_IMAGE_BASE}${cloudinaryImageId}`
    : 'https://via.placeholder.com/660x440?text=No+Image';

  return (
    <article className="food-card">
      {aggregatedDiscountInfoV3?.header && (
        <div className="card-badge">
          <span>{aggregatedDiscountInfoV3.header}</span>
          <strong>{aggregatedDiscountInfoV3.subHeader}</strong>
        </div>
      )}
      <a href={cta?.link || '#'} target="_blank" rel="noreferrer" className="card-image-link">
        <img src={imageUrl} alt={name} className="food-img" />
      </a>
      <div className="food-info">
        <div className="card-title-row">
          <h3>{name}</h3>
          <span className="card-rating">{avgRatingString || '--'}</span>
        </div>
        <p className="card-meta">{cuisines?.slice(0, 3).join(', ')}</p>
        <p className="card-location">{locality}, {areaName}</p>
        <div className="card-footer">
          <span className="card-cost">{costForTwo}</span>
          <a href={cta?.link || '#'} target="_blank" rel="noreferrer" className="order-link">
            View menu
          </a>
        </div>
        <p className="card-subtext">{totalRatingsString} • {sla?.slaString}</p>
      </div>
    </article>
  );
}

export default FoodCard;
import "./Card.css";
import StarIcon from "../icons/StarIcon";
import { useNavigate } from "react-router-dom";
import { API } from "../../config/api";

function Card({currentData}) {
  const navigate = useNavigate();

  function navigateToCard(){
    navigate(`/drama/${currentData.showID}`)
  }

  return (
    <article className="card" onClick={navigateToCard}>
      <div className="card__top">
        <img src={`${API.SERIES.IMAGE_BASE}${currentData.showImage}`} alt={currentData.showName} loading="lazy"></img>
        <span className="card__country">{currentData.country}</span>
        <span className="card__show-type">{currentData.showType}</span>
        <span className="card__status">Completed</span>
      </div>
      <div className="card__middle">
        <h4 className="card__show-name">
          {currentData.showName}
        </h4>
      </div>
      <div className="card__bottom">
        <div className="card__star-rating">
          <span className="card__star-icon">
            <StarIcon />
          </span>
          <span className="card__rating">{currentData.ratings}</span>
        </div>
        <div className="card__released-year">{currentData.releasedYear}</div>
      </div>
    </article>
  );
}

export default Card;

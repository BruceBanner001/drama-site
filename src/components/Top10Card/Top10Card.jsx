import StarIcon from "../icons/StarIcon";
import "./Top10Card.css";
function Top10Card({ rank, currentData }) {
  const genres = currentData.genres.join(", ");
  return (
    <>
      <div className="top10-wrapper">
        <li className="top10-item">
          <div className="top10-left">
            <div className="top10-left__rank">{rank}</div>
            <div className="top10-left__poster">
              <img
                src={`https://brucebanner001.github.io/my-movie-database/show-images/${currentData.showImage}`}
                alt={currentData.showName}
              ></img>
            </div>
          </div>
          <div className="top10-right">
            <span className="top10-title">
              <strong>{currentData.showName}</strong>
            </span>
            <span className="top10-genre">{genres}</span>
            <div className="top10-star-rating">
              <span>
                <StarIcon />
              </span>
              <span>{currentData.ratings}</span>
            </div>
          </div>
        </li>
      </div>
    </>
  );
}
export default Top10Card;

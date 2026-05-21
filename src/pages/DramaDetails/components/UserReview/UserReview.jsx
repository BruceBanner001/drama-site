import "./UserReview.css";
import HeartIcon from "../../../../components/icons/HeartIcon";

function UserReview({currentData}) {
  return (
    <div className="user-review drama-details-section">
      <h2><HeartIcon /> <span>My Review</span></h2>
      <p>{currentData.comments}</p>
    </div>
  );
}

export default UserReview;

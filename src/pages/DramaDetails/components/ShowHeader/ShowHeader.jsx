import "./ShowHeader.css";
import ReleasedYearIcon from "../../../../components/icons/ReleasedYearIcon";
import DurationIcon from "../../../../components/icons/DurationIcon";
import GlobeIcon from "../../../../components/icons/GlobeIcon";
import TelevisonIcon from "../../../../components/icons/TelevisonIcon";
import { API } from "../../../../config/api";

function ShowHeader({ currentData }) {
  const {
    showName,
    showImage,
    showType,
    releasedYear,
    Duration,
    country,
    network,
    genres,
  } = currentData;
  const net = network.join(", ");
  return (
    <section className="show-header drama-details-section">
      <div className="show-header__left">
        <div className="poster">
          <img src={`${API.SERIES.IMAGE_BASE}${showImage}`} alt={showName} />
        </div>
      </div>
      <div className="show-header__right">
        <ul className=" btn">
          <li>{showType}</li>
        </ul>
        <div className="basic-info">
          <ReleasedYearIcon /> <span>{releasedYear}</span>
        </div>
        <div className="basic-info">
          <DurationIcon /> <span>{Duration}</span>
        </div>
        <div className="basic-info">
          <GlobeIcon /> <span>{country}</span>
        </div>
        <div className="basic-info">
          <TelevisonIcon /> <span>{net}</span>
        </div>
        <ul className="genres btn">
          {genres.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ShowHeader;

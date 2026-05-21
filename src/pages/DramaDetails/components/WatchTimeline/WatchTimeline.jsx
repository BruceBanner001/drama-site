import "./WatchTimeline.css";
import RewatchIcon from "../../../../components/icons/RewatchIcon";

function WatchTimeline({ currentData }) {
  const { againWatchedDates, watchStartedOn, watchEndedOn } = currentData;
  const notAvailable = "Not Available"
  return (
    <section className="watch-timeline drama-details-section">
      <div className="watch-timeline__top">
        <h2 className="drama-details-heading">Rewatch Timeline</h2>
        <div className="rewatch-count">
          <RewatchIcon />
          <span className="drama-details-heading rat">{againWatchedDates?.length ?? 0}</span>
          <span>Rewatches</span>
        </div>
      </div>
      <div className="watch-timeline__middle">
        <div>
          First Watch Started:{" "}
          <span className="highlight">{watchStartedOn ?? notAvailable}</span>
        </div>
        <div>
          First Watch Ended: <span className="highlight">{watchEndedOn ?? notAvailable}</span>
        </div>
      </div>
      <div className="watch-timeline__bottom">
        {againWatchedDates.map((item, index) => (
          <div className="rewatch-item" key={index}>
            <div className="rewatch-heading">Rewatch-{index + 1}</div>
            <div className="rewatch-date">{item}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WatchTimeline;

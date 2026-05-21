import ProgressBar from "./ProgressBar";
import CastIcon from "../../../../components/icons/CastIcon";
import "./CastBreakdown.css";

function CastBreakdown({currentData}) {
  const {cast} = currentData;
  const limits = {
    "Main Role": 5,
    "Support Role": 30,
    "Guest Role": 50,
    Director: 3,
  };

  const totalCast = Object.values(cast).reduce((acc, curr) => acc + curr, 0);
  return (
    <div className="cast-breakdown-container drama-details-section cast-breakdown">
      <div className="cast-breakdown-header">
        <h2 className="drama-details-heading">Cast Breakdown</h2>
        <div>
          <CastIcon />
          <span>{totalCast}</span>
        </div>
      </div>
      {Object.entries(cast).map(([label, value]) => {
        const max = limits[label] || 5;
        return <ProgressBar key={label} role={label} count={value} max={max} />;
      })}
    </div>
  );
}

export default CastBreakdown;

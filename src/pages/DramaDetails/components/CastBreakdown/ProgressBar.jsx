import "./ProgressBar.css";

function ProgressBar({ role, count, max }) {
  const percentage = Math.round((count / max) * 100);
  const safePercent = Math.min(percentage, 100);
  const color =
    safePercent > 90 ? "red" : safePercent > 70 ? "orange" : "green";
    
  return (
    <div className="progress-bar-container">
      <div className="progress-bar-header">
        <p>{role}</p>
        <p>
          {count}/{max}
        </p>
      </div>
      <div className="progress-bar">
        <div
          className="bar"
          style={{ width: `${safePercent}%`, background: color }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;

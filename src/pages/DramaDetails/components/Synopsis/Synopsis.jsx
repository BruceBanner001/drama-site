import "./Synopsis.css";
function Synopsis({ currentData }) {
  return (
    <article className="synposis drama-details-section">
      <h2 className="drama-details-heading">Synopsis</h2>
      <p>{currentData.synopsis}</p>
    </article>
  );
}

export default Synopsis;

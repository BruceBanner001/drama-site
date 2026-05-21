import "./TagList.css";

function TagList({ title, className, currentData }) {
  const data = className === "alt-titles" ? currentData.otherNames : currentData.tags;
  return (
    <section className={`drama-details-section ${className}`}>
      <h2 className="drama-details-heading">{title}</h2>
      <ul className="tags">
        {data.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default TagList;

import "./MainCard.css";
import Card from "../../../components/Card/Card";
import TrophyIcon from "../../../components/icons/TrophyIcon";
import Top10Card from "../../../components/Top10Card/Top10Card";

import { useState } from "react";

function MainCards({ data, shuffledCards }) {
  //storing current Page Number by Default 1.
  const [currentPage, setCurrentPage] = useState(1);

  //Defining how many cards Needs to Display in Home Page
  const cardsPerPage = 25;

  //Calculating Total Pages
  const totalPages = Math.ceil(shuffledCards.length / cardsPerPage);

  const start = (currentPage - 1) * cardsPerPage;
  const end = start + cardsPerPage;

  //Contains the ID's of the Cards That needs to display in current page
  const cardsToDisplay = shuffledCards.slice(start, end);
  // console.log("Cards", shuffledCards);
  console.log("Current", cardsToDisplay);

  function nextPage() {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  }

  function previousPage() {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  }
  return (
    <>
      <p className="current-drama-count">Showing {cardsPerPage} Dramas</p>
      <main className="main-section">
        <div>
          <section className="drama-cards">
            {cardsToDisplay.map((item) => {
              //Stores current Data Values
              const currentData = data.find((dat) => dat.showID === item);
              console.log(currentData);
              return (
                <Card key={currentData.showID} currentData={currentData} />
              );
            })}
            <div>Current Page - {currentPage}</div>
          </section>
          <div className="navigation">
            <button onClick={previousPage}>Prev</button>
            <button onClick={nextPage}>Next</button>
          </div>
        </div>
        <section className="top10-favourite">
          <header className="top10-favourite__header">
            <TrophyIcon /> &nbsp;
            <span className="top10-favourite__title">Top 10 Favourites</span>
          </header>
          <br />
          <div className="top10">
            <ul className="top10-section">
              {data.map((item, index) => {
                return;
                // <Top10Card key={index} rank={index + 1} currentData={item} />
              })}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
export default MainCards;

import { useMemo, useState } from "react";
import { shuffleItems } from "../utils/shuffleItems";

export function useFilterCards(arrayOfIDs) {
  //   Storing Current Page
  const [currentPage, setCurrentPage] = useState(1);

  //   Defining How Many Cards Should show per Page
  const cardsPerPage = 2;


  //Shuffled IDs Stored Here
  const shuffledIDs = useMemo(() => {
    if (!arrayOfIDs || arrayOfIDs.length === 0) return [];
    return shuffleItems(arrayOfIDs);
  }, [arrayOfIDs]);

  
  const totalPages = Math.ceil(shuffledIDs.length / cardsPerPage);

  const start = (currentPage - 1) * cardsPerPage;
  const end = start + cardsPerPage;
  const currentCards = shuffledIDs.slice(start, end)
  function nextPage(){
        if(currentPage < totalPages){
            setCurrentPage((prev)=> prev + 1);
        }
  }
  function previousPage(){
    if(currentPage > 1){
        setCurrentPage((prev)=> prev - 1)
    }
  }
  return{
    currentCards,
    nextPage,
    previousPage,
    currentPage
  }
}

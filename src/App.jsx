import Home from "./pages/Home/Home";
import DramaDetails from "./pages/DramaDetails/DramaDetails";
import { API } from "./config/api";
import { useFetch } from "./hooks/useFetch";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { shuffleItems } from "./utils/shuffleItems";

function App() {
  //Storing All Fetched Data
  const { data: seriesData, loading } = useFetch(API.SERIES.LIST);

  //Storing all show IDs
  const showIDs = seriesData ? seriesData.map((item) => item.showID) : [];

  //Shuffling IDs
  const shuffled = shuffleItems(showIDs);
  // console.log("Home", shuffled)

  if (loading) return <p>Loading...</p>;
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Home data={seriesData} shuffledCards={shuffled} />}
          />
          <Route
            path="/drama/:showID"
            element={<DramaDetails data={seriesData} />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;

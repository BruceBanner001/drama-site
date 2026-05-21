import Toolbar from "../../components/Toolbar/Toolbar";
import StarIcon from "../../components/icons/StarIcon";
import ShowHeader from "./components/ShowHeader/ShowHeader";
import Synopsis from "./components/Synopsis/Synopsis";
import WatchTimeline from "./components/WatchTimeline/WatchTimeline";
import TagList from "./components/TagList/TagList";
import ShowDetails from "./components/ShowDetails/ShowDetails";
import UserReview from "./components/UserReview/UserReview";
import CastBreakdown from "./components/CastBreakdown/CastBreakdown";
import Footer from "../../components/Footer/Footer";
import Cast from "../Cast/Cast";
import "./DramaDetails.css";
import { useParams } from "react-router-dom";
import { API } from "../../config/api";
import { useFetch } from "../../hooks/useFetch";
import { useState, useEffect } from "react";

function DramaDetails({ data }) {
  const { showID: id } = useParams();

  //Navigating to the top of the page when the user click the Card.
  useEffect(()=>{
    window.scrollTo(0,0)
  }, [])

  const [activeTab, setActiveTab] = useState("details");

  //checking whether the data is already available or not
  const shouldFetchAgain = data.length === 0;

  //Storing All Fetched Data
  const { data: seriesData, loading } = useFetch(
    shouldFetchAgain ? API.TEST.LIST : null,
  );

  const finalData = shouldFetchAgain ? seriesData : data;

  if (loading && shouldFetchAgain) return <p className="loading">Loading...</p>;

  // console.log(id);
  // console.log(finalData);
  const currentData = finalData.find((item) => item.showID === Number(id));
  if (!currentData) return <p>No Data Found.</p>;
  // console.log("current Data", currentData);

  return (
    <>
      <Toolbar />
      <div className="drama-details content">
        <div className="drama-details__header">
          <p className="title">{`${currentData.showName} (${currentData.releasedYear})`}</p>
          <div className="my-rating">
            <StarIcon /> <span className="rt">{currentData.ratings}</span>/10
          </div>
        </div>
        <nav>
          <ul className="drama-details__navigation">
            <li
              className={activeTab === "details" ? "current-tab" : ""}
              onClick={() => setActiveTab("details")}
            >
              Details
            </li>
            <li
              className={activeTab === "cast" ? "current-tab" : ""}
              onClick={() => setActiveTab("cast")}
            >
              Cast
            </li>
          </ul>
        </nav>
        <article className="drama-content content">
          <div className="drama-content__left">
            {activeTab === "details" && (
              <div>
                <ShowHeader currentData={currentData} />
                <TagList
                  title="Also Known As"
                  className="alt-titles"
                  currentData={currentData}
                />
                <Synopsis currentData={currentData} />
                <WatchTimeline currentData={currentData} />
              </div>
            )}
            {activeTab === "cast" && (
              <div>
                <Cast currentData={currentData} />
              </div>
            )}
          </div>
          <div className="drama-content__right">
            <ShowDetails currentData={currentData} />
            <TagList
              title="Tags & Tropes"
              className="tag-list"
              currentData={currentData}
            />
            <UserReview currentData={currentData} />
            <CastBreakdown currentData={currentData} />
          </div>
        </article>
      </div>
      <Footer />
    </>
  );
}

export default DramaDetails;

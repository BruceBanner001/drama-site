import { useState, useEffect } from "react";
import "./Cast.css";
import { useParams } from "react-router-dom";
import { API } from "../../config/api";

function Cast() {
  const { showID } = useParams();

  //Storing all Data
  const [data, setData] = useState({ castData: null, artistsData: null });

  //Destructuring Data
  const { castData, artistsData } = data;

  //Order of Display Cast
  const orderOfDisplay = [
    "crew",
    "otherCrewMembers",
    "mainRoles",
    "supportRoles",
    "guestRoles",
  ];

  useEffect(() => {
    async function fetchData(id) {
      console.log(showID);
      const [castFetch, artistsFetch] = await Promise.all([
        fetch(API.CAST.LIST).then((result) => result.json()),
        fetch(API.ARTISTS.LIST).then((result) => result.json()),
      ]);
      setData({
        castData: castFetch[id],
        artistsData: artistsFetch,
      });
    }

    fetchData(showID);
  }, [showID]);

  if (!castData || !artistsData) {
    return <p>Loading....</p>;
  }
  return (
    <section className="cast-container">
      {orderOfDisplay.map((order) => {
        const currentCrew = castData[order];
        if (!currentCrew) {
          return null;
        }
        return (
          <div className="casting-catagory" key={order}>
            <h1>{order}</h1>
            <div className="casting-catagory-content">
              {Object.values(currentCrew).map((item) => {
                const artistID = item.artistID;
                const characterName = item.characterName;
                const role = item.role;
                const artistName = artistsData[artistID].artistName;
                const artistImage = artistsData[artistID].artistImage;
                return (
                  <div className="artist-details" key={artistID}>
                    <div className="artist-details__left">
                      <img
                        src={`https://brucebanner001.github.io/my-movie-database/artist-images/${artistImage}`}
                        alt={artistName}
                      />
                    </div>
                    <div className="artist-details__right">
                      <p>{artistName}</p>
                      <p>{characterName}</p>
                      <p>{role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default Cast;

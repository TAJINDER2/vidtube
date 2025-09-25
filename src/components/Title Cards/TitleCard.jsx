import React, { useEffect, useState } from "react";
import "./TitleCard.css";
import cards_data from "../../assets/Card_data";
import { Link } from "react-router-dom";

const TitleCard = ({ heading, category }) => {
  const [apiData, setApiData] = useState([]);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZGIwYjI5OTRhNjhmNzg4MjJkMjVmMzA1NDQ1YTdhOSIsIm5iZiI6MTc1ODI5MjUyMC4wNDYwMDAyLCJzdWIiOiI2OGNkNmEyODUwMDRjMTE4M2NiZDExNTMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.zfFNCTz4qDmZK1lKepqUqdkC0PKwDbHrnrkvflBDSj0",
    },
  };

  useEffect(() => {
    fetch(
      `  https://api.themoviedb.org/3/movie/${
        category ? category : "now-playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));
  });
  return (
    <div className="title-card">
      <h2>{heading}</h2>
      <div className="card-list">
        {apiData.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/original` + card.poster_path}
                alt=""
              />
              <p className="card-para">{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCard;

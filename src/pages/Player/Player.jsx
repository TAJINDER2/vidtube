import React, { useEffect, useState } from "react";
import "./Player.css";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";

const Player = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  });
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
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results[0]))
      .catch((err) => console.error(err));
  });
  return (
    <div className="player-main">
      <div className="player">
        <IoArrowBackCircleOutline
          className="player-icon"
          onClick={() => navigate("/")}
        />
        <iframe
          src={`https://www.youtube.com/embed/${apiData.key}`}
          title="trailer allowFullScreen"
          height="620px"
          width="85%"
        ></iframe>
      </div>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.typeof}</p>
      </div>
    </div>
  );
};

export default Player;

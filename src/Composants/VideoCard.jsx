import React from "react";
import { useDispatch } from "react-redux";
import { like, dislike } from "../redux/videoSlice";
import "./VideoCard.css";

function VideoCard({ video }) {
  const dispatch = useDispatch();

  return (
    <div className="video-card">
      <video src={video.url} autoPlay loop muted />


      <div className="video-overlay"></div>

     
      <div className="video-info">
        <h2>@{video.author}</h2>
        <p>{video.title}</p>
      </div>

      
      <div className="video-actions">
        <button onClick={() => dispatch(like(video.id))}>👍</button>
        <span>{video.likes}</span>

        <button onClick={() => dispatch(dislike(video.id))}>👎</button>
        <span>{video.dislikes}</span>

        <button>🔗</button>
        <span>Share</span>
      </div>
    </div>
  );
}

export default VideoCard;

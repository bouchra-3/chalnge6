import React from "react";
import { useSelector } from "react-redux";
import "./feed.css";

function Feed() {
  const videos = useSelector((state) => state.videos);

  return (
    <div className="feed-container">
      {videos.map((video) => (
        <div key={video.id} className="feed-video">
          <video src={video.url} controls autoPlay loop muted />

          {/* Infos vidéo */}
          <div className="video-info">
            <h3>@{video.author}</h3>
            <p>{video.description}</p>
          </div>

          {/* Boutons actions */}
          <div className="video-actions">
            <button>❤️</button>
            <button>💬</button>
            <button>🔗</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Feed;

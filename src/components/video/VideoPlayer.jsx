import React from "react";

const VideoPlayer = ({ videoId }) => {
  const token = localStorage.getItem("token");

  const streamUrl = `https://puls-backend-1.onrender.com/${videoId}/stream?token=${token}`;

  return (
    <div className="bg-black rounded-lg overflow-hidden">
      <video
        controls
        className="w-full"
        controlsList="nodownload"
      >
        <source src={streamUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;

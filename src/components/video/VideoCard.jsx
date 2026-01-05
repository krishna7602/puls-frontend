import { Play, Calendar, User, HardDrive } from "lucide-react";
import {
  formatFileSize,
  formatDate,
  getStatusColor,
  getSensitivityColor,
} from "../../utils/helpers";
import ProgressBar from "../common/ProgressBar";
import { useVideoProgress } from "../../hooks/useVideoProgress";
import { useNavigate } from "react-router-dom";
import React from "react";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();
  const { progress, status, sensitivity } = useVideoProgress(video._id);

  const currentStatus = status || video.status;
  const currentSensitivity = sensitivity || video.sensitivity;
  const currentProgress =
    video.status === "processing" ? progress : video.processingProgress;

  const handleClick = () => {
    if (currentStatus === "completed") {
      navigate(`/video/${video._id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`group bg-white/90 backdrop-blur
        rounded-2xl border border-gray-200
        overflow-hidden transition-all duration-300
        hover:shadow-xl hover:-translate-y-1
        ${currentStatus === "completed" ? "cursor-pointer" : "cursor-default"}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">

        {/* Completed Overlay */}
        {currentStatus === "completed" && (
          <div
            className="absolute inset-0 flex items-center justify-center
              bg-black/40 opacity-0 group-hover:opacity-100 transition"
          >
            <div className="bg-white/90 p-4 rounded-full shadow-lg">
              <Play className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        )}

        {/* Non-completed Status */}
        {currentStatus !== "completed" && (
          <div className="px-4 py-2 text-center text-white">
            <p className="text-sm font-medium capitalize tracking-wide">
              {currentStatus}
            </p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">

        {/* Title */}
        <h3 className="font-semibold text-gray-800 truncate">
          {video.originalName}
        </h3>

        {/* Meta Info */}
        <div className="space-y-2.5 text-sm text-gray-600">
          <Meta icon={Calendar} value={formatDate(video.createdAt)} />
          <Meta icon={User} value={video.uploadedBy?.name || "Unknown"} />
          <Meta icon={HardDrive} value={formatFileSize(video.size)} />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-medium ${getStatusColor(
              currentStatus
            )}`}
          >
            {currentStatus}
          </span>
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-medium ${getSensitivityColor(
              currentSensitivity
            )}`}
          >
            {currentSensitivity}
          </span>
        </div>

        {/* Processing */}
        {currentStatus === "processing" && (
          <div className="pt-3 space-y-1.5">
            <ProgressBar progress={currentProgress} color="yellow" />
            <p className="text-xs text-gray-500">
              Processing video…
            </p>
          </div>
        )}

        {/* Error */}
        {currentStatus === "failed" && video.errorMessage && (
          <div className="text-xs text-red-600 bg-red-50 border border-red-200 p-4 rounded-xl">
            {video.errorMessage}
          </div>
        )}
      </div>
    </div>
  );
};

/* Meta Row */
const Meta = ({ icon: Icon, value }) => (
  <div className="flex items-center gap-2.5">
    <Icon className="w-4 h-4 text-gray-400" />
    <span className="truncate">{value}</span>
  </div>
);

export default VideoCard;

import { useState, useEffect } from "react";
import { videoService } from "../../services/video.service";
import VideoCard from "./VideoCard";
import Loader from "../common/Loader";
import { Filter, RefreshCw } from "lucide-react";
import React from "react";

const VideoList = ({ refreshTrigger }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    sensitivity: "",
  });

  const fetchVideos = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await videoService.listVideos(filters);
      setVideos(result.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load videos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [filters, refreshTrigger]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader size="lg" text="Loading videos..." />
      </div>
    );
  }

  return (
    <div className="space-y-6 ">

      {/* Filters */}
      <div className="bg-white/90 backdrop-blur border border-gray-200 rounded-2xl my- p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center gap-2 text-gray-700">
            <Filter className="w-5 h-5" />
            <span className="font-medium">Filters</span>
          </div>

          <button
            onClick={fetchVideos}
            className="flex items-center gap-2 text-sm font-medium text-blue-600
              hover:text-blue-700 px-3 py-2 rounded-lg
              hover:bg-blue-50 transition"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
          <FilterSelect
            label="Status"
            value={filters.status}
            onChange={(e) =>
              handleFilterChange("status", e.target.value)
            }
            options={[
              ["", "All"],
              ["uploaded", "Uploaded"],
              ["processing", "Processing"],
              ["completed", "Completed"],
              ["failed", "Failed"],
            ]}
          />

          <FilterSelect
            label="Sensitivity"
            value={filters.sensitivity}
            onChange={(e) =>
              handleFilterChange("sensitivity", e.target.value)
            }
            options={[
              ["", "All"],
              ["safe", "Safe"],
              ["flagged", "Flagged"],
              ["unknown", "Unknown"],
            ]}
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Empty State */}
      {videos.length === 0 ? (
        <div className="bg-white/90 border border-gray-200 rounded-2xl p-12 text-center">
          <p className="text-gray-600 font-medium">No videos found</p>
          <p className="text-sm text-gray-500 mt-1">
            Try adjusting your filters or upload a new video.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {videos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
};

/* Reusable Filter Select */
const FilterSelect = ({ label, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <select
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    >
      {options.map(([val, text]) => (
        <option key={val} value={val}>
          {text}
        </option>
      ))}
    </select>
  </div>
);

export default VideoList;

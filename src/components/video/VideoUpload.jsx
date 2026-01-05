import { useState, useRef } from "react";
import { Upload, X, CheckCircle, AlertCircle } from "lucide-react";
import { videoService } from "../../services/video.service";
import ProgressBar from "../common/ProgressBar";
import { formatFileSize } from "../../utils/helpers";
import { MAX_FILE_SIZE } from "../../utils/constants";
import React from "react";

const VideoUpload = ({ onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError("");
    setSuccess(false);

    const allowedTypes = [
      "video/mp4",
      "video/mkv",
      "video/avi",
      "video/mov",
      "video/webm",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Invalid file type. Only video files are allowed.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError(`File size exceeds ${formatFileSize(MAX_FILE_SIZE)}`);
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setError("");
    setUploadProgress(0);

    try {
      const result = await videoService.uploadVideo(
        selectedFile,
        setUploadProgress
      );
      setSuccess(true);
      setSelectedFile(null);
      setUploadProgress(0);

      onUploadSuccess?.(result.data);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setError("");
    setSuccess(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="bg-white/90 backdrop-blur border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Upload Video
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Supported formats: MP4, MKV, AVI, MOV, WEBM
        </p>
      </div>

      {/* Upload Area */}
      {!selectedFile ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="group border-2 border-dashed border-gray-300 rounded-2xl
            p-12 text-center cursor-pointer
            hover:border-blue-400 hover:bg-blue-50/40 transition"
        >
          <Upload className="w-12 h-12 mx-auto text-gray-400 group-hover:text-blue-600 transition mb-4" />
          <p className="text-gray-700 font-medium">
            Click to upload a video
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Max size {formatFileSize(MAX_FILE_SIZE)}
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        <div className="border border-gray-200 rounded-xl p-4 space-y-3">
          
          {/* File Info */}
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-medium text-gray-800 truncate">
                {selectedFile.name}
              </p>
              <p className="text-sm text-gray-500">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>

            {!uploading && (
              <button
                onClick={handleRemoveFile}
                className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Progress */}
          {uploading && (
            <div className="pt-2 space-y-1">
              <ProgressBar progress={uploadProgress} />
              <p className="text-xs text-gray-500">
                Uploading… {uploadProgress}%
              </p>
            </div>
          )}
        </div>
      )}

      {/* Alerts */}
      {error && (
        <div className="flex items-start gap-2 text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl text-sm">
          <AlertCircle className="w-5 h-5 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-2 text-green-600 bg-green-50 border border-green-200 p-3 rounded-xl text-sm">
          <CheckCircle className="w-5 h-5 mt-0.5" />
          <span>
            Video uploaded successfully. Processing will begin shortly.
          </span>
        </div>
      )}

      {/* Action */}
      {selectedFile && !uploading && !success && (
        <button
          onClick={handleUpload}
          className="w-full bg-blue-600 hover:bg-blue-700
            text-white py-3.5 rounded-xl font-medium
            transition active:scale-[0.99]"
        >
          Upload Video
        </button>
      )}
    </div>
  );
};

export default VideoUpload;

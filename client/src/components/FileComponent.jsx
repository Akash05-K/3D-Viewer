import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function FileComponent() {
  const [file, setFile] = useState();
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    
    if (!file) {
      setError("Please select a file first");
      return;
    }

    let file_name = file.name;
    let file_ext = file_name.slice(file_name.lastIndexOf(".") + 1);
    let mimeType = "model/" + file_ext + "+json";

    const fileData = {
      name: file_name,
      mimeType: mimeType,
      file: file,
    };
    saveFile(fileData);
  };

  const saveFile = async (fileData) => {
    setLoading(true);
    setError("");
    setSuccess(false);
    
    try {
      let data = new FormData();
      data.append("name", fileData.name);
      data.append("description", description || "No description provided");
      data.append("mimetype", fileData.mimeType);
      data.append("file", fileData.file);

      const result = await axios.post(
        "http://localhost:8000/api/saveModel",
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      
      if (result) {
        console.log("✅ Successfully sent the model to db");
        setSuccess(true);
        setFile(null);
        setDescription("");

        setTimeout(() => {
          navigate("/show-case");
        }, 2000);
      }
    } catch (error) {
      console.error("❌ Upload error:", error);
      setError(error.response?.data?.message || error.message || "Failed to upload file");
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setError("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-4 leading-tight">
            3D Model Viewer
          </h1>
          <p className="text-xl text-gray-300 font-light mb-2">
            Upload and visualize your 3D models in stunning quality
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mb-6 animate-slide-down bg-red-950 border border-red-400/30 backdrop-blur-sm text-red-300 px-6 py-4 rounded-xl shadow-lg">
            <p className="font-bold text-lg mb-1">❌ Upload Error</p>
            <p className="text-red-200">{error}</p>
          </div>
        )}
        
        {success && (
          <div className="mb-6 animate-slide-down bg-green-950 border border-green-400/30 backdrop-blur-sm text-green-300 px-6 py-4 rounded-xl shadow-lg">
            <p className="font-bold text-lg mb-1">✅ Success!</p>
            <p className="text-green-200">File uploaded successfully. Redirecting to viewer...</p>
          </div>
        )}

        {/* Upload Form */}
        <div className="bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl shadow-2xl overflow-hidden hover:border-purple-400/40 transition-all duration-300">
          <form onSubmit={submit}>
            {/* File Upload Area */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`relative px-8 py-12 text-center transition-all duration-300 ${
                dragActive
                  ? "bg-purple-900/50 border-b-2 border-purple-400"
                  : "border-b border-slate-700/50"
              }`}
            >
              <input
                disabled={loading}
                onChange={(e) => {
                  setFile(e.target.files[0]);
                  setError("");
                }}
                type="file"
                accept=".gltf,.glb,.ftx"
                className="hidden"
                id="file-input"
              />
              
              <label
                htmlFor="file-input"
                className="cursor-pointer block"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className={`text-6xl transition-transform duration-300 ${dragActive ? "scale-125" : "scale-100"}`}>
                    📦
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white mb-2">
                      {file ? file.name : "Drag and drop your 3D model"}
                    </p>
                    <p className="text-gray-400 mb-4">
                      or click to browse your files
                    </p>
                  </div>
                  <div className="flex gap-2 flex-wrap justify-center">
                    <span className="px-3 py-1 bg-purple-500/30 border border-purple-400/50 text-purple-200 rounded-full text-sm font-medium">
                      .glb
                    </span>
                    <span className="px-3 py-1 bg-blue-500/30 border border-blue-400/50 text-blue-200 rounded-full text-sm font-medium">
                      .gltf
                    </span>
                    <span className="px-3 py-1 bg-pink-500/30 border border-pink-400/50 text-pink-200 rounded-full text-sm font-medium">
                      .ftx
                    </span>
                  </div>
                </div>
              </label>
            </div>

            {/* Description */}
            <div className="px-8 py-8 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3">
                  Model Description
                </label>
                <textarea
                  disabled={loading}
                  id="description"
                  name="description"
                  rows="4"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 placeholder-gray-500 disabled:opacity-50"
                  placeholder="Describe your 3D model..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 px-6 py-4 font-bold text-lg text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-2xl relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Uploading...
                    </>
                  ) : (
                    <>
                      <span>🚀</span>
                      Upload Model
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Secure. Fast. Powerful 3D visualization</p>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-slide-down {
          animation: slide-down 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}

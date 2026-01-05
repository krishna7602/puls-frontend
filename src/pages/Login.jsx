import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Video, AlertCircle } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import Loader from "../components/common/Loader";

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "viewer",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        await login({
          email: formData.email,
          password: formData.password,
        });
      } else {
        await register(formData);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-sky-100 px-4 sm:px-6">
      
      {/* Card */}
      <div className="w-full max-w-sm sm:max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200">

        {/* Header */}
        <div className="px-6 sm:px-10 pt-8 pb-6 text-center border-b">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-2xl shadow-sm">
              <Video className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
            Video Processing Platform
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Secure video upload, analysis & streaming
          </p>
        </div>

        {/* Tabs */}
        <div className="px-6 sm:px-10 pt-5">
          <div className="grid grid-cols-2 bg-gray-100 rounded-2xl p-1">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                isLogin
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                !isLogin
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              Register
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 sm:px-10 py-6 space-y-4">

          {!isLogin && (
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
          )}

          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            minLength={6}
          />

          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="viewer">Viewer</option>
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          {error && (
            <div className="flex gap-2 bg-red-50 text-red-600 p-3 rounded-xl text-sm">
              <AlertCircle className="w-5 h-5 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center
              bg-blue-600 hover:bg-blue-700 active:scale-[0.99]
              text-white py-3.5 rounded-xl font-medium
              transition disabled:opacity-60"
          >
            {loading ? <Loader size="sm" /> : isLogin ? "Login" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
};

/* Reusable Input Component */
const Input = ({ label, ...props }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <input
      {...props}
      required
      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
  </div>
);

export default Login;

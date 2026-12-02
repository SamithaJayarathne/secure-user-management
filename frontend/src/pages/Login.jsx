
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email: formData.email.trim(),
        password: formData.password
      });

      // Login success
      // Backend sets the HTTP-only authentication cookie.
      console.log("Login successful:", response.data);

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">

      <div className="card bg-base-100 shadow-xl w-full max-w-md">

        <div className="card-body">

          {/* Heading */}
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold text-primary">
              Welcome Back
            </h1>

            <p className="text-base-content/60 mt-2">
              Login to your account
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="alert alert-error mb-3">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Email Address
              </legend>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className="input input-bordered w-full"
                autoComplete="email"
              />
            </fieldset>

            {/* Password */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Password
              </legend>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="input input-bordered w-full"
                autoComplete="current-password"
              />
            </fieldset>

            {/* Show Password */}
            <label className="label cursor-pointer justify-start gap-3">
              <input
                type="checkbox"
                className="checkbox checkbox-primary checkbox-sm"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />

              <span className="label-text">
                Show password
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </button>

          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm text-base-content/60">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-primary font-semibold hover:underline"
            >
              Register
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;

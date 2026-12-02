import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // Frontend validation
        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setError("Please fill in all fields.");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/auth/register", {
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password
            });

            setSuccess(response.data.message || "Registration successful!");

            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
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
                            Create Account
                        </h1>

                        <p className="text-base-content/60 mt-2">
                            Join us by creating your account
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="alert alert-error mb-3">
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div className="alert alert-success mb-3">
                            <span>{success}</span>
                        </div>
                    )}

                    {/* Registration Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Name */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Full Name</legend>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className="input input-bordered w-full"
                                autoComplete="name"
                            />
                        </fieldset>

                        {/* Email */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Email Address</legend>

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
                            <legend className="fieldset-legend">Password</legend>

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="input input-bordered w-full"
                                autoComplete="new-password"
                            />
                        </fieldset>

                        {/* Confirm Password */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">
                                Confirm Password
                            </legend>

                            <input
                                type={showPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                className="input input-bordered w-full"
                                autoComplete="new-password"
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

                            <span className="label-text">Show password</span>
                        </label>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Creating Account...
                                </>
                            ) : (
                                "Create Account"
                            )}
                        </button>

                    </form>

                    <div className="divider">OR</div>

                    <p className="text-center text-sm text-base-content/60">
                        Already have an account?{" "}
                        <button
                            type="button"
                            onClick={() => navigate("/login")}
                            className="text-primary font-semibold hover:underline"
                        >
                            Login
                        </button>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Register;
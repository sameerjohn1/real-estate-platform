import { useState } from "react";
import { forgotPasswordStyles as s } from "../../assets/dummyStyles";
import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../../config";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(`${API_URL}/api/auth/forgot-password`, {
        email,
      });

      if (res.data.success) {
        setSuccess(
          "Password reset link sent to your email. Please check your inbox.",
        );
        setEmail("");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to send reset email. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={s.container}>
      <Navbar />

      <div className={s.centerWrapper}>
        <div className={s.formCard}>
          <h2 className={s.title}>Forgot Password</h2>
          <p className={s.subtitle}>
            Enter your email address and we&apos;ll send you a link to reset your
            password
          </p>

          {error && <div className={s.errorMessage}>{error}</div>}
          {success && <div className={s.successMessage}>{success}</div>}

          <form onSubmit={handleSubmit} className={s.form}>
            <div>
              <label className={s.label}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
                className={s.input}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={s.submitButton}
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <p className={s.footerText}>
            Remember your password?{" "}
            <Link to="/login" className={s.link}>
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

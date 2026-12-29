import { useState } from "react";
import { loginStyles as s } from "../../assets/dummyStyles";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { HiEye, HiEyeOff } from "react-icons/hi";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const result = await login(formData.email, formData.password);

    if (result.success) {
      const storedUser = JSON.parse(
        localStorage.getItem("user") || sessionStorage.getItem("user"),
      );
      if (storedUser?.role === "admin") {
        navigate("/admin-dashboard");
      } else if (storedUser?.role === "seller") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } else {
      setError(result.message);
    }
    setIsLoading(false);
  };

  return (
    <div className={s.pageContainer}>
      <Navbar />

      <div className={s.containerCenter}>
        <div className={s.card}>
          <h2 className={s.title}>Welcome Back</h2>
          <p className={s.subtitle}>Sign in to your account</p>

          {error && <div className={s.errorAlert}>{error}</div>}

          <form onSubmit={handleSubmit} className={s.form}>
            <div>
              <label className={s.label}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={s.input}
              />
            </div>

            <div>
              <div className={s.passwordHeader}>
                <label className={`${s.label} !mb-0`}>Password</label>
                <Link to="/forgot-password" className={s.forgotLink}>
                  Forgot password?
                </Link>
              </div>
              <div className={s.passwordWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="*****"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className={s.passwordInput}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={s.passwordToggle}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <HiEyeOff size={20} /> : <HiEye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={s.submitButton}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className={s.footerText}>
            Don&apos;t have an account?{" "}
            <Link to="/register" className={s.registerLink}>
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

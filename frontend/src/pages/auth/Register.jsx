import React, { useState } from "react";
import { registerStyles as s } from "../../assets/dummyStyles";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    const result = await register(formData);

    if (result.success) {
      setSuccess("Registration successfull Redirecting to verification...");
      setTimeout(
        () => navigate("/verify-email", { state: { email: formData.email } }),
        1500,
      );
    } else {
      setError(result.message);
    }
    setIsLoading(false);
  };

  return (
    <div className={s.pageWrapper}>
      <Navbar />

      <div className={s.container}>
        <div className={s.formCard}>
          <h2 className={s.heading}>Create Account</h2>
          <p className={s.subheading}>
            Join our community to find or list properties
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

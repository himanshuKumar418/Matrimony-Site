import { useState } from "react";
import "../components/register.css";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    mobile: "",
    password: "",
    lookingFor: ""
  });

  const [errors, setErrors] = useState({});

  // ✅ Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Validation Function
  const validateForm = () => {
    let newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Age validation
    if (!formData.age || formData.age < 18) {
      newErrors.age = "Age must be 18 or above";
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    // Mobile validation (10 digit)
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(formData.mobile)) {
      newErrors.mobile = "Mobile must be 10 digits";
    }

    // Strong password validation
    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}$/;

    if (!passwordPattern.test(formData.password)) {
      newErrors.password =
        "Password must contain uppercase, number & special character";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Submit Function
  const handleRegister = () => {

    if (validateForm()) {
      alert("Registration Successful!");
      console.log(formData);
    }

  };

  return (
    <div className="register-page">
      <div className="register-container">

        <div className="register-left">
          <h1>Begin Your Journey to Love</h1>
          <p>
            Join thousands of verified members and find your perfect life
            partner with Silicon Matrimony.
          </p>
        </div>

        <div className="register-card">
          <h2>Create Free Account</h2>

          {/* NAME */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />
          <span className="error">{errors.name}</span>

          {/* AGE */}
          <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
          />
          <span className="error">{errors.age}</span>

          {/* GENDER */}
          <select name="gender" onChange={handleChange}>
            <option>Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
          />
          <span className="error">{errors.email}</span>

          {/* MOBILE */}
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
          />
          <span className="error">{errors.mobile}</span>

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <span className="error">{errors.password}</span>

          {/* LOOKING FOR */}
          <select name="lookingFor" onChange={handleChange}>
            <option>Looking For</option>
            <option>Bride</option>
            <option>Groom</option>
          </select>

          <button onClick={handleRegister}>Create Account</button>

        </div>
      </div>
    </div>
  );
}

export default Register;




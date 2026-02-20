import React, { useState } from "react";

function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    gender: "",
    bulletin: false,
    role: "",
    description: ""
  });


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch("http://localhost:8080/api/student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Failed to save data");
      }

      alert("Form submitted successfully!");

      setFormData({
        name: "",
        rollNumber: "",
        gender: "",
        bulletin: false,
        role: "",
        description: ""
      });
      

    } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div style={{ width: "400px", margin: "auto" }}>
      <h2>Student Form</h2>

      <form onSubmit={handleSubmit}>

        {/* Name */}
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        {/* Roll Number */}
        <label>Roll Number:</label>
        <input
          type="text"
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleChange}
          required
        />

        <br /><br />

        {/* Gender */}
        <label>Gender:</label><br />
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={formData.gender === "Male"}   // ✅ FIX
          onChange={handleChange}
        /> Male

        <input
          type="radio"
          name="gender"
          value="Female"
          checked={formData.gender === "Female"} // ✅ FIX
          onChange={handleChange}
        /> Female

        <br /><br />

        {/* Bulletin */}
        <label>
          <input
            type="checkbox"
            name="bulletin"
            checked={formData.bulletin}
            onChange={handleChange}
          />
          Subscribe to Bulletin
        </label>

        <br /><br />

        {/* Role */}
        <label>Role:</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
        >
          <option value="">Select Role</option>
          <option value="Student">Student</option>
          <option value="Admin">Admin</option>
          <option value="Teacher">Teacher</option>
        </select>

        <br /><br />

        {/* Description */}
        <label>Description:</label><br />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default StudentForm;
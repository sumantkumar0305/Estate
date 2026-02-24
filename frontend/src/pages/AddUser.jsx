import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const AddUser = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/users", form);
      alert("User Added Successfully");
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        /><br /><br />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        /><br /><br />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
        /><br /><br />

        <button type="submit">Submit</button>

      </form>
    </div>
  );
};

export default AddUser;

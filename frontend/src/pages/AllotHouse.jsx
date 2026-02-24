import React, { useEffect, useState } from "react";
import {
  TextField, Button, Paper, Typography, MenuItem
} from "@mui/material";
import Layout from "../components/Layout";
import API from "../api/api";

const AllotHouse = () => {

  const [users, setUsers] = useState([]);
  const [houses, setHouses] = useState([]);

  const [form, setForm] = useState({
    user_id: "",
    house_id: "",
    allotment_letter_no: "",
    allotment_date: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const usersRes = await API.get("/users");
    const housesRes = await API.get("/houses");

    setUsers(usersRes.data);
    setHouses(housesRes.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await API.post("/allotments", form);
    alert("House Assigned Successfully");
  };

  return (
    <Layout role="admin">

      <Paper sx={{ p: 4, maxWidth: 500, margin: "auto" }}>

        <Typography variant="h5" mb={3}>
          Assign House
        </Typography>

        <TextField
          select fullWidth label="Select Faculty"
          name="user_id"
          onChange={handleChange}
          sx={{ mb: 2 }}
        >
          {users.map(user => (
            <MenuItem key={user.id} value={user.id}>
              {user.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select fullWidth label="Select House"
          name="house_id"
          onChange={handleChange}
          sx={{ mb: 2 }}
        >
          {houses.map(house => (
            <MenuItem key={house.id} value={house.id}>
              {house.house_no}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth label="Allotment Letter No"
          name="allotment_letter_no"
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth type="date"
          name="allotment_date"
          onChange={handleChange}
          sx={{ mb: 3 }}
        />

        <Button variant="contained" onClick={handleSubmit}>
          Assign
        </Button>

      </Paper>

    </Layout>
  );
};

export default AllotHouse;

import React, { useEffect, useState } from "react";
import {
  Typography, Paper, Box
} from "@mui/material";
import Layout from "../components/Layout";
import API from "../api/api";

const FacultyHouse = () => {

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await API.get("/allotments/my");
    setData(res.data);
  };

  if (!data) return <p>No house allotted</p>;

  return (
    <Layout role="faculty">

      <Paper sx={{ p: 4, maxWidth: 500, margin: "auto" }}>

        <Typography variant="h5" mb={2}>
          My House Details
        </Typography>

        <Typography>House No: {data.House.house_no}</Typography>
        <Typography>Type: {data.House.type}</Typography>
        <Typography>Location: {data.House.location}</Typography>
        <Typography>Status: {data.status}</Typography>

      </Paper>

    </Layout>
  );
};

export default FacultyHouse;

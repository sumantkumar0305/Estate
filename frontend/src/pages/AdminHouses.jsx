import React, { useEffect, useState } from "react";
import {
  Typography, Paper, Button, Table, TableHead,
  TableRow, TableCell, TableBody, Box
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Layout from "../components/Layout";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const AdminHouses = () => {

  const [houses, setHouses] = useState([]);
  const navigate = useNavigate();

  const fetchHouses = async () => {
    const res = await API.get("/houses");
    setHouses(res.data);
  };

  useEffect(() => {
    fetchHouses();
  }, []);

  return (
    <Layout role="admin">

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Houses Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/admin/add-house")}
        >
          Add House
        </Button>
      </Box>

      <Paper>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>House No</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {houses.map((house) => (
              <TableRow key={house.id}>
                <TableCell>{house.house_no}</TableCell>
                <TableCell>{house.type}</TableCell>
                <TableCell>{house.location}</TableCell>
                <TableCell>{house.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>

        </Table>

      </Paper>

    </Layout>
  );
};

export default AdminHouses;

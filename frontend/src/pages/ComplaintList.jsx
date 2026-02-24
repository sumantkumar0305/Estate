import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
} from "@mui/material";
import api from "../api/api";

const getColor = (status) => {
  if (status === "resolved") return "success";
  if (status === "in_progress") return "warning";
  return "default";
};

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    api.get(`/complaints/user/${userId}`).then((res) => {
      setComplaints(res.data);
    });
  }, []);

  return (
    <Container>
      <Typography variant="h4" mt={3} mb={2}>
        My Complaints
      </Typography>

      {complaints.map((c) => (
        <Card key={c.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{c.title}</Typography>
            <Typography>{c.description}</Typography>

            <Stack direction="row" spacing={2} mt={2}>
              <Chip label={c.status} color={getColor(c.status)} />
              <Chip label={c.priority} />
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default ComplaintList;

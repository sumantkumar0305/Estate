import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import api from "../api/api";

const AdminComplaintPanel = () => {
  const [complaints, setComplaints] = useState([]);

  const fetchData = async () => {
    const res = await api.get("/complaints");
    setComplaints(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/complaints/${id}/status`, { status });
    fetchData();
  };

  return (
    <Container>
      <Typography variant="h4" mt={3}>
        Admin Complaint Panel
      </Typography>

      {complaints.map((c) => (
        <Card key={c.id} sx={{ mt: 2 }}>
          <CardContent>
            <Typography variant="h6">{c.title}</Typography>
            <Typography>{c.description}</Typography>

            <Stack direction="row" spacing={2} mt={2}>
              <Select
                value={c.status}
                onChange={(e) =>
                  updateStatus(c.id, e.target.value)
                }
              >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in_progress">
                  In Progress
                </MenuItem>
                <MenuItem value="resolved">
                  Resolved
                </MenuItem>
              </Select>

              <Typography>Priority: {c.priority}</Typography>
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default AdminComplaintPanel;

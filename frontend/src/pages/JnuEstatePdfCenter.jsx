import React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import GavelIcon from "@mui/icons-material/Gavel";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

const JnuEstatePdfCenter = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "PDF Hostel Acceptance",
      subtitle: "For project/ PDF fellows (MHN / SRU)",
      icon: <AssignmentTurnedInIcon sx={{ fontSize: 32 }} />,
      route: "/admin/pdf/hostel-acceptance",
      tag: "PDF Hostel",
    },
    {
      title: "Offer of Allotment Letter",
      subtitle: "Letter to PDF fellow with house details",
      icon: <HomeWorkIcon sx={{ fontSize: 32 }} />,
      route: "/admin/pdf/offer-allotment",
      tag: "Offer Letter",
    },
    {
      title: "Estate Undertakings",
      subtitle: "Use-of-venue / accommodation rules",
      icon: <GavelIcon sx={{ fontSize: 32 }} />,
      route: "/admin/pdf/undertakings",
      tag: "Undertaking",
    },
    {
      title: "Surety Bond",
      subtitle: "Post‑retirement rent & charges",
      icon: <DescriptionIcon sx={{ fontSize: 32 }} />,
      route: "/admin/pdf/surety-bond",
      tag: "Surety",
    },
  ];

  return (
    <Layout role="admin">
      <Box
        sx={{
          mb: 4,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <Typography variant="h4" color="primary.main">
          JNU Estate – PDF Forms
        </Typography>
        <Typography color="text.secondary">
          Digital versions of JNU Estate Branch formats for PDF hostels, offers, undertakings and surety bonds.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} md={6} key={card.title}>
            <Paper
              sx={{
                p: 3,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                border: "1px solid #e2e8f0",
                boxShadow: "0 18px 40px rgba(15,23,42,0.12)",
                background:
                  "radial-gradient(circle at top left, #eff6ff 0, #ffffff 55%, #f9fafb 100%)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box
                  sx={{
                    width: 54,
                    height: 54,
                    borderRadius: 3,
                    bgcolor: "rgba(56,189,248,0.1)",
                    color: "secondary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {card.icon}
                </Box>

                <Box>
                  <Typography fontWeight={700}>{card.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {card.subtitle}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Chip
                  label={card.tag}
                  size="small"
                  sx={{
                    bgcolor: "rgba(15,23,42,0.04)",
                    fontWeight: 600,
                  }}
                />
                <Button
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate(card.route)}
                  variant="contained"
                  size="small"
                  color="secondary"
                >
                  Open form
                </Button>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
};

export default JnuEstatePdfCenter;


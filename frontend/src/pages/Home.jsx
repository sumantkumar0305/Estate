import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const Home = () => {
  const cardStyle = (gradient) => ({
    height: "100%",
    borderRadius: 4,
    boxShadow:
      "0 20px 25px -5px rgba(0,0,0,0.2), 0 10px 10px -5px rgba(0,0,0,0.1)",
    background: gradient,
    color: "#ffffff",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    "&:hover": {
      transform: "translateY(-8px)",
      boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
    },
  });

  return (
    <Box sx={{ py: { xs: 4, md: 10 }, minHeight: "90vh" }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Grid container spacing={6} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={7}>
            <Typography
              variant="overline"
              sx={{ color: "#38bdf8", fontWeight: 700, letterSpacing: 2 }}
            >
              Official University Portal
            </Typography>

            <Typography
              variant="h2"
              fontWeight={900}
              sx={{
                mb: 2,
                color: "#ffffff",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Jawaharlal Nehru <br />
              <span style={{ color: "#38bdf8" }}>University</span>
            </Typography>

            <Typography
              variant="h5"
              sx={{ mb: 3, color: "#e2e8f0", fontWeight: 500 }}
            >
              Estate & Housing Management System
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mb: 5,
                color: "#f1f5f9",
                maxWidth: 580,
                lineHeight: 1.7,
              }}
            >
              A centralized digital interface for managing campus accommodation,
              hostel allotments (MHN / SRU), faculty housing, and real-time
              maintenance workflows.
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: "#38bdf8",
                  color: "#0f172a",
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  "&:hover": { bgcolor: "#7dd3fc" },
                }}
              >
                Enter Portal
              </Button>
            </Box>
          </Grid>

          {/* Right Image Section */}
          <Grid
            item
            xs={12}
            md={5}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: 420,
                display: "flex",
                flexDirection: "column",
                gap: 3, // space between images
              }}
            >
              {/* Main Image */}
              <Card
                sx={{
                  borderRadius: 5,
                  boxShadow: "0 30px 60px -12px rgba(0,0,0,0.7)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  overflow: "hidden",
                }}
              >
                <CardMedia
                  component="img"
                  height="260"
                  image="https://pbs.twimg.com/media/FuUt0f_aUAAoIZd?format=jpg&name=large"
                  alt="JNU Main Campus"
                />
              </Card>

              {/* Second Image */}
              <Card
                sx={{
                  borderRadius: 5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  overflow: "hidden",
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image="https://pbs.twimg.com/media/FMCUrB9VgAALlVU?format=jpg&name=medium"
                  alt="Admin Block"
                />
              </Card>
            </Box>
          </Grid>
        </Grid>

        {/* Feature Grid */}
        <Box sx={{ mt: 15 }}>
          <Grid container spacing={4}>
            {/* Card 1 */}
            <Grid item xs={12} md={4}>
              <Card
                sx={cardStyle(
                  "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)"
                )}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h6"
                    fontWeight={800}
                    gutterBottom
                    sx={{ color: "#38bdf8" }}
                  >
                    Campus Allotment
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "#e5e7eb", lineHeight: 1.6 }}
                  >
                    Full lifecycle management of University residences, guest
                    houses, and project fellow accommodations with real-time
                    tracking.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Card 2 */}
            <Grid item xs={12} md={4}>
              <Card
                sx={cardStyle(
                  "linear-gradient(135deg, #064e3b 0%, #022c22 100%)"
                )}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h6"
                    fontWeight={800}
                    gutterBottom
                    sx={{ color: "#34d399" }}
                  >
                    Digital Workflows
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "#e5e7eb", lineHeight: 1.6 }}
                  >
                    Automated generation of allotment letters, surety bonds, and
                    undertakings mirroring official administrative formats.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Card 3 */}
            <Grid item xs={12} md={4}>
              <Card
                sx={cardStyle(
                  "linear-gradient(135deg, #4c1d95 0%, #2e1065 100%)"
                )}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h6"
                    fontWeight={800}
                    gutterBottom
                    sx={{ color: "#c084fc" }}
                  >
                    Secure Portal
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "#e5e7eb", lineHeight: 1.6 }}
                  >
                    Dedicated dashboard for faculty and fellows to lodge
                    maintenance complaints and monitor official estate
                    communications.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
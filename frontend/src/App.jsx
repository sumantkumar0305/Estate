import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, Box } from "@mui/material";

import Home from "./pages/Home";
import Users from "./pages/User";
import ComplaintList from "./pages/ComplaintCreate";
import AddUser from "./pages/AddUser";
import AddComplaint from "./pages/AddComplaint";
import Layout from "./components/Layout";
// import AdminDashboard from "./dashboard/AdminDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import FacultyDashboard from "./dashboard/FacultyDashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import FacultyProfile from "./pages/FacultyProfile";
import ComplaintCreate from "./pages/ComplaintCreate";
import AdminComplaintPanel from "./pages/AdminComplaintPanel";
import Header from "./components/Header";
import AddHouse from "./pages/AddHouse";
import AdminHouses from "./pages/AdminHouses";
import AllotHouse from "./pages/AllotHouse";
import FacultyHouse from "./pages/FacultyHouse";
import JnuEstatePdfCenter from "./pages/JnuEstatePdfCenter";
import PdfHostelAcceptanceForm from "./pages/PdfHostelAcceptanceForm";
import PdfOfferAllotmentForm from "./pages/PdfOfferAllotmentForm";
import PdfUndertakingsForm from "./pages/PdfUndertakingsForm";
import PdfSuretyBondForm from "./pages/PdfSuretyBondForm";
import { ColorModeContext, getTheme } from "./colorTheme";
import ProtectedRoute from "./components/ProtectedRoute";
import FacultyResidenceRequest from "./pages/FacultyResidenceRequest";
import ComplaintTrack from "./pages/ComplaintTrack";

function App() {
  const [mode, setMode] = React.useState("light");

  const colorMode = React.useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
      },
    }),
    []
  );

  const theme = React.useMemo(() => getTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: "100vh",
            bgcolor: "background.default",
            backgroundImage:
              "radial-gradient(circle at 0 0, #1d293b 0, transparent 55%), radial-gradient(circle at 100% 0, #0f766e 0, transparent 45%)",
          }}
        >
          <BrowserRouter>
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Public auth routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Admin-only routes */}
              <Route
                path="/users"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <Users />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-user"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <AddUser />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/houses"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <AdminHouses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/add-house"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <AddHouse />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/allot-house"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <AllotHouse />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/complaints"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <AdminComplaintPanel />
                  </ProtectedRoute>
                }
              />
              {/* Estate PDF workflows based on JNU formats (admin only) */}
              <Route
                path="/admin/pdf"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <JnuEstatePdfCenter />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pdf/hostel-acceptance"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <PdfHostelAcceptanceForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pdf/offer-allotment"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <PdfOfferAllotmentForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pdf/undertakings"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <PdfUndertakingsForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pdf/surety-bond"
                element={
                  <ProtectedRoute allowRoles={["admin"]}>
                    <PdfSuretyBondForm />
                  </ProtectedRoute>
                }
              />

              {/* Faculty (and optionally admin) routes */}
              <Route
                path="/faculty"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <FacultyDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/faculty/profile"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <FacultyProfile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/faculty/house"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <FacultyHouse />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-complaint"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <AddComplaint />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/complaints/create"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <ComplaintCreate />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/complaints"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <ComplaintList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/faculty/residence-request"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <FacultyResidenceRequest />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/faculty/complaints/track"
                element={
                  <ProtectedRoute allowRoles={["faculty", "admin"]}>
                    <ComplaintTrack />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </BrowserRouter>
        </Box>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;

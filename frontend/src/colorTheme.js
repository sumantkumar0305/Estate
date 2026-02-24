import React from "react";
import { createTheme } from "@mui/material/styles";

export const ColorModeContext = React.createContext({
  toggleColorMode: () => {},
});

export const getTheme = (mode = "light") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#0f172a",
      },
      secondary: {
        main: "#38bdf8",
      },
      background: {
        default: mode === "light" ? "#f1f5f9" : "#020617",
        paper: mode === "light" ? "#ffffff" : "#020617",
      },
    },
    typography: {
      fontFamily:
        "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      h4: {
        fontWeight: 800,
        letterSpacing: "-0.03em",
      },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 18,
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 999,
            textTransform: "none",
            fontWeight: 600,
          },
        },
      },
    },
  });


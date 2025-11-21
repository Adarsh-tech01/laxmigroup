import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7C3AED"
    },
    secondary: {
      main: "#06B6D4"
    },
    background: {
      default: "#07112a",
      paper: "#071827"
    }
  },
  typography: {
    fontFamily: "'Inter', system-ui, Arial"
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 10
        }
      }
    }
  }
});

export default theme;

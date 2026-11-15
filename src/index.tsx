import React from "react";
import ReactDOM, { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./app/App";
import reportWebVitals from "./reportWebVitals";
import "./css/index.css";
import { BrowserRouter as Router } from "react-router-dom";
//Material UI import
import { ThemeProvider } from "@mui/material/styles";
import theme from "./MaterialTheme"; // @ts- ignore
import { CssBaseline } from "@mui/material";
//Real dom
const container = document.getElementById("root")!;
const root = createRoot(container);
//Global integration > Redux | Router Mui | Socket  | Context | ReactQuery | Appolo
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <App />
        </Router>
      </ThemeProvider>
    </Provider>
  </React.StrictMode>,
);

reportWebVitals();

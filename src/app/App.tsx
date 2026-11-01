import React from "react";

import {
  Box,
  Button,
  Container,
  Stack,
  Switch as MuiSwitch,
  Typography,
} from "@mui/material";

import { Link, Route, Switch, useLocation } from "react-router-dom";
import { ProductsPage } from "./screens/productPage";
import { UserPage } from "./screens/usersPage";
import { HomePage } from "./screens/homePage";
import { OrdersPage } from "./screens/ordersPage";
import { OtherNavbar } from "./components/headers/OtherNavber";
import { HomeNavbar } from "./components/headers/HomeNavber";
import { Footer } from "./components/footer";
import "../css/app.css";
import "../css/navbar.css";
import { HelpPage } from "./screens/helpPage";

function App() {
  const location = useLocation();
  console.log("location:", location);

  return (
    <>
      {location.pathname === "/" ? <HomeNavbar /> : <OtherNavbar />}
      <Switch>
        <Route path="/products">
          <ProductsPage />
        </Route>
        <Route path="/orders">
          <OrdersPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
        </Route>
        <Route path="/help">
          <HelpPage />
        </Route>

        <Route path="/">
          <HomePage />
        </Route>
      </Switch>
      <Footer />
    </>
  );
}
function Home() {
  return <Container>Home</Container>;
}

export default App;

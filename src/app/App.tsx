import React from "react";
import { useLocation, Route, Switch } from "react-router-dom";

// Screens (Pages)
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productPage";
import OrdersPage from "./screens/ordersPage";
import UserPage from "./screens/usersPage";
import HelpPage from "./screens/helpPage";

// Components
import HomeNavbar from "./components/headers/HomeNavber";
import OtherNavbar from "./components/headers/OtherNavber";
import Footer from "./components/footer";

// Styles

import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";
import { Container } from "@mui/material";
import Test from "./Test";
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
          <Test />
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

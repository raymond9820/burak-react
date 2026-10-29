import React from "react";
import "../css/app.css";
import {
  Box,
  Button,
  Container,
  Stack,
  Switch as MuiSwitch,
  Typography,
} from "@mui/material";

import { Link, Route, Switch } from "react-router-dom";
import { ProductsPage } from "./screens/productPage";
import { UserPage } from "./screens/usersPage";
import { HomePage } from "./screens/homePage";
import { OrdersPage } from "./screens/ordersPage";

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">HomePage</Link>
          </li>
          <li>
            <Link to="/Products">ProductsPage</Link>
          </li>
          <li>
            <Link to="/orders">OrdersPage</Link>
          </li>
          <li>
            <Link to="/member-page">UserPage</Link>
          </li>
        </ul>
      </nav>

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

        <Route path="/">
          <HomePage />
        </Route>
      </Switch>
    </div>
  );
}
function Home() {
  return <Container>Home</Container>;
}

export default App;

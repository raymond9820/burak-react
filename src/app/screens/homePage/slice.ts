import { createSlice } from "@reduxjs/toolkit";
import { HomepageState } from "../../../lib/types/screen";
import { sliderClasses } from "@mui/material";

const initialState: HomepageState = {
  popularDishes: [],
  newDishes: [],
  topUsers: [],
};

const homePageSilce = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setPopularDishes: (state, action) => {
      state.popularDishes = action.payload;
    },
    setNewDishes: (state, action) => {
      state.popularDishes = action.payload;
    },
    setTopUsers: (state, action) => {
      state.popularDishes = action.payload;
    },
  },
});

export const { setNewDishes, setPopularDishes, setTopUsers } =
  homePageSilce.actions;
const HomePageReducer = homePageSilce.reducer;
export default HomePageReducer;

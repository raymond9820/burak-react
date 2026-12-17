import { Member } from "./member";
import { Product } from "./product";

// REACT APP state types
export interface AppRootState {
  homePage: HomepageState;
}

//HOME PAGE
export interface HomepageState {
  popularDishes: Product[];
  newDishes: Product[];
  topUsers: Member[];
}

//PRODUCT PAGE
//ORDER PAGE

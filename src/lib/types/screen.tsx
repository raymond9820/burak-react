import { Member } from "./member";
import { Product } from "./product";

// REACT APP state types
export interface AppRootState {
  homePage: HomepageState;
  productPage: ProductsPageState;
}

//HOME PAGE
export interface HomepageState {
  popularDishes: Product[];
  newDishes: Product[];
  topUsers: Member[];
}

//PRODUCT PAGE
export interface ProductsPageState {
  restaurant: Member | null;
  chosenProduct: Product | null;
  products: Product[];
}

//ORDER PAGE

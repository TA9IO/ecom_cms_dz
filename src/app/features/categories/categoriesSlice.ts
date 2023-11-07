import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Category = {
    name: string;
    store: string;
    id: string;
    createdAt: string;
    updatedAt: string;
};

// Define the state type
interface CategoriesState{
  storesData: Category[]; // Use the Store interface here as an array
}


// Initial state (an empty array)
const initialState: CategoriesState = {
  storesData: [],
};

const storeSlice = createSlice({
  name: "store",
  initialState,
  reducers: {
    // Define your reducers here
    // For example:
    setCategoriesData: (state, action: PayloadAction<Category[]>) => {
      // Update the store data in a way that makes sense for your application
      console.log(action.payload)
      state.storesData = action.payload;

      // state.selectedStore = state.storesData[0];
    },

  },
});

export const { setCategoriesData} = storeSlice.actions;


export default storeSlice.reducer;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define the state type
interface StoreState {
  storeData: any; // Replace 'any' with the appropriate type
}

// Initial state
const initialState: StoreState = {
  storeData: null, // Initialize with an appropriate initial value
};

const storeSLICE = createSlice({
  name: "store",
  initialState,
  reducers: {
    // Define your reducers here
    // For example:

    setStoreData: (state, action: PayloadAction<any>) => {
      // Update the store data in a way that makes sense for your application
      state.storeData = action.payload;
    },
    // Add more reducers as needed for your store
  },
});

export const { setStoreData } = storeSLICE.actions;

export const selectStoreData = (state: { store: StoreState }) => state.store.storeData;

export default storeSLICE.reducer;

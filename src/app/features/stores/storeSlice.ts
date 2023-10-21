import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../auth/authSlice";

export interface Store {
  id: string;
  name: string;
  description: string;
  location: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  user: User;
}

// Define the state type
interface StoreState {
  storesData: Store[]; // Use the Store interface here as an array
  selectedStore: Store
}


// Initial state (an empty array)
const initialState: StoreState = {
  storesData: [],
  selectedStore: null
};

const storeSlice = createSlice({
  name: "store",
  initialState,
  reducers: {
    // Define your reducers here
    // For example:
    setStoreData: (state, action: PayloadAction<Store[]>) => {
      // Update the store data in a way that makes sense for your application
      console.log(action.payload)
      state.storesData = action.payload;
      if (action.payload) {
        state.selectedStore = action.payload[0]

      }
      // state.selectedStore = state.storesData[0];
    },
    setSelectedStoreData: (state, action: PayloadAction<Store>) => {
      // Update the store data in a way that makes sense for your application
      state.selectedStore = action.payload;
    },
    // Add more reducers as needed for your store
  },
});

export const { setStoreData, setSelectedStoreData } = storeSlice.actions;

export const selectStoreData = (state: { store: StoreState }) => state.store.storesData;
export const getSelectedStore = (state: { store: StoreState }) => state.store.selectedStore;

export default storeSlice.reducer;

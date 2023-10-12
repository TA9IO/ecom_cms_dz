import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../auth/authSlice";


interface Store {
  id: number;
  name: string;
  description: string;
  location: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  user: User; // Assuming you have a User interface or type
}
// Define the state type
interface StoreState {
  storeData: Store | null; // Use the Store interface here
}

// Initial state
const initialState: StoreState = {
  storeData: null, // Initialize with an appropriate initial value
};

const storeSlice = createSlice({
  name: "store",
  initialState,
  reducers: {
    // Define your reducers here
    // For example:
    setStoreData: (state, action: PayloadAction<Store | null>) => {
      // Update the store data in a way that makes sense for your application
      state.storeData = action.payload;
    },
    // Add more reducers as needed for your store
  },
});

export const { setStoreData } = storeSlice.actions;

export const selectStoreData = (state: { store: StoreState }) => state.store.storeData;

export default storeSlice.reducer;

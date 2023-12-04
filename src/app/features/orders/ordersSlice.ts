import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    filterValues:[]  
}

const ordersSlice = createSlice({
  name: "store",
  initialState,
  reducers: {
    // Define your reducers here
    // For example:
    setStatusFliter: (state, action) => {
      // Update the store data in a way that makes sense for your application
      console.log(action.payload)
      state.filterValues = action.payload;

      // state.selectedStore = state.storesData[0];
    },

  },
});

export const { setStatusFliter} = ordersSlice.actions;


export default ordersSlice.reducer;

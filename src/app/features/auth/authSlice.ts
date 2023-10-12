import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//  type for the state
export interface User {
  username: string;
  id: number;
  email: string;
  authState: boolean
}

interface AuthState {
  user: User | null;
  access_token: string | null;
  refresh_token: string | null;
  authState: boolean
  
}

// Initial state
const initialState: AuthState = {
  user: null,
  access_token: null,
  refresh_token: null,
  authState: false
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {


    setCredentials: (state, action: PayloadAction<{ user: User; access_token: string, refresh_token: string }>) => {
      const { user, access_token, refresh_token } = action.payload;
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      state.user = user;
      state.access_token = access_token;
      state.refresh_token = refresh_token;
    },
    authIsReady: (state, action) => {
      const { user, access_token, refresh_token } = action.payload;
      state.user = user; // Set the user
      state.access_token = access_token; // Set the access_token
      state.refresh_token = refresh_token; // Set the refresh_token
      state.authState = true;
      console.log(state);
    },
    logOut: (state) => {
      localStorage.removeItem('user');
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      state.user = null;
      state.access_token = null;
      state.refresh_token = null;
      
    },
  },
});

export const { logOut, setCredentials,authIsReady } = authSlice.actions;
// export const retrieveUserData = () => (dispatch: any) => {
//   const storedUserData = localStorage.getItem('user');
//   if (storedUserData) {
//     const user = JSON.parse(storedUserData);
//     const access_token = localStorage.getItem('access_token');
//     const refresh_token = localStorage.getItem('refresh_token');
//     dispatch(setCredentials({ user, access_token, refresh_token }));
//   }
// };
export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user;
export const selectCurrentToken = (state: { auth: AuthState }) => state.auth.access_token;
export default authSlice.reducer;

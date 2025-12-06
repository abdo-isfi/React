import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuth: false,
  email: '',
  userRole: 'guest' // 'guest', 'admin', or 'editor'
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuth = true;
      state.email = action.payload.email;
      state.userRole = action.payload.role || 'admin';
    },
    logout: (state) => {
      state.isAuth = false;
      state.email = '';
      state.userRole = 'guest';
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;


import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  id: string | null;
  displayName: string | null;
  email: string | null;
  streamRef: string | null;
  idToken: string | null;
}

const initialState: UserState = {
  id: null,
  displayName: null,
  email: null,
  streamRef: null,
  idToken: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserState>) {
      return { ...state, ...action.payload };
    },
    clearUser() {
      return initialState;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;

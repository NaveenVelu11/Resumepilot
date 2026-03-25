import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import resumeReducer from './slices/resumeSlice';
import styleReducer from './slices/styleSlice';

export const store = configureStore({
  reducer: { auth: authReducer, resume: resumeReducer, style: styleReducer },
});

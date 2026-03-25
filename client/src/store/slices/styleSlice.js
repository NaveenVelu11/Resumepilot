import { createSlice } from '@reduxjs/toolkit';
import { defaultStyleConfig } from '../../utils/styleConfig';

const styleSlice = createSlice({
  name: 'style',
  initialState: defaultStyleConfig,
  reducers: {
    updateStyle: (state, action) => ({ ...state, ...action.payload }),
    resetStyle: () => defaultStyleConfig,
  },
});

export const { updateStyle, resetStyle } = styleSlice.actions;
export default styleSlice.reducer;

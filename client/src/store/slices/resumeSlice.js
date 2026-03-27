import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchResumes = createAsyncThunk('resume/fetchAll', async (_, { rejectWithValue }) => {
  try { return (await api.get('/resumes')).data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const createResume = createAsyncThunk('resume/create', async (data, { rejectWithValue }) => {
  try { return (await api.post('/resumes', data)).data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const updateResume = createAsyncThunk('resume/update', async ({ id, data }, { rejectWithValue }) => {
  try { return (await api.put(`/resumes/${id}`, data)).data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const deleteResume = createAsyncThunk('resume/delete', async (id, { rejectWithValue }) => {
  try { await api.delete(`/resumes/${id}`); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchResume = createAsyncThunk('resume/fetchOne', async (id, { rejectWithValue }) => {
  try { return (await api.get(`/resumes/${id}`)).data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const resumeSlice = createSlice({
  name: 'resume',
  initialState: {
    resumes: [], current: null, loading: false, saving: false, error: null, lastSaved: null,
    // selectedTemplate is the source of truth — never overwritten by server responses
    selectedTemplate: null,
  },
  reducers: {
    setCurrentResume: (state, action) => {
      state.current = action.payload;
      state.selectedTemplate = action.payload?.template || null;
    },
    updateCurrentField: (state, action) => {
      if (state.current) {
        state.current = { ...state.current, ...action.payload };
        // If template is being updated, also update selectedTemplate
        if (action.payload.template) state.selectedTemplate = action.payload.template;
      }
    },
    setSelectedTemplate: (state, action) => {
      state.selectedTemplate = action.payload;
      if (state.current) state.current = { ...state.current, template: action.payload };
    },
    clearCurrent: (state) => { state.current = null; state.selectedTemplate = null; },
    mergeParsedData: (state, action) => {
      if (!state.current) return;
      const data = action.payload;
      
      // Personal Info: Merge only if target is empty
      if (data.personalInfo) {
        Object.keys(data.personalInfo).forEach(key => {
          if (!state.current.personalInfo[key]) {
            state.current.personalInfo[key] = data.personalInfo[key];
          }
        });
      }

      // Arrays: Append new items
      if (data.experience) state.current.experience.push(...data.experience);
      if (data.education) state.current.education.push(...data.education);
      if (data.projects) state.current.projects.push(...data.projects);
      if (data.skills) {
        data.skills.forEach(newSkill => {
          const existing = state.current.skills.find(s => s.category.toLowerCase() === newSkill.category.toLowerCase());
          if (existing) {
            existing.items = [...new Set([...existing.items, ...newSkill.items])];
          } else {
            state.current.skills.push(newSkill);
          }
        });
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchResumes.pending, (state) => { state.loading = true; })
      .addCase(fetchResumes.fulfilled, (state, action) => { state.loading = false; state.resumes = action.payload; })
      .addCase(fetchResumes.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createResume.fulfilled, (state, action) => {
        state.resumes.unshift(action.payload);
        state.current = action.payload;
        state.selectedTemplate = action.payload.template || null;
      })
      .addCase(updateResume.pending, (state) => { state.saving = true; })
      .addCase(updateResume.fulfilled, (state, action) => {
        state.saving = false;
        state.lastSaved = new Date().toISOString();
        // Only update resumes list, never overwrite current (user may have edited since save started)
        const preserved = state.selectedTemplate;
        state.selectedTemplate = preserved || action.payload.template;
        const idx = state.resumes.findIndex(r => r._id === action.payload._id);
        if (idx !== -1) state.resumes[idx] = action.payload;
      })
      .addCase(updateResume.rejected, (state) => { state.saving = false; })
      .addCase(deleteResume.fulfilled, (state, action) => {
        state.resumes = state.resumes.filter(r => r._id !== action.payload);
      })
      .addCase(fetchResume.fulfilled, (state, action) => {
        // On initial load, set both. On re-fetch, preserve selectedTemplate if already set for this resume
        const alreadyLoaded = state.current?._id === action.payload._id && state.selectedTemplate;
        state.current = {
          ...action.payload,
          template: alreadyLoaded ? state.selectedTemplate : action.payload.template,
        };
        state.selectedTemplate = alreadyLoaded ? state.selectedTemplate : (action.payload.template || 'modernPro');
      });
  },
});

export const { setCurrentResume, updateCurrentField, setSelectedTemplate, clearCurrent, mergeParsedData } = resumeSlice.actions;
export default resumeSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  programs: [],
  modules: [],
  subjects: [], // chapters
  sessions: [],
  currentProgram: null,
  loading: false,
  error: null
};

const programSlice = createSlice({
  name: 'programs',
  initialState,
  reducers: {
    setPrograms: (state, action) => {
      state.programs = action.payload;
    },
    addProgram: (state, action) => {
      state.programs.push(action.payload);
    },
    updateProgram: (state, action) => {
      const index = state.programs.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.programs[index] = action.payload;
      }
    },
    deleteProgram: (state, action) => {
      state.programs = state.programs.filter(p => p.id !== action.payload);
    },
    setCurrentProgram: (state, action) => {
      state.currentProgram = action.payload;
    },
    
    // Modules
    setModules: (state, action) => {
      state.modules = action.payload;
    },
    addModule: (state, action) => {
      state.modules.push(action.payload);
    },
    updateModule: (state, action) => {
      const index = state.modules.findIndex(m => m.id === action.payload.id);
      if (index !== -1) {
        state.modules[index] = action.payload;
      }
    },
    deleteModule: (state, action) => {
      state.modules = state.modules.filter(m => m.id !== action.payload);
    },
    
    // Subjects (Chapters)
    setSubjects: (state, action) => {
      state.subjects = action.payload;
    },
    addSubject: (state, action) => {
      state.subjects.push(action.payload);
    },
    updateSubject: (state, action) => {
      const index = state.subjects.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.subjects[index] = action.payload;
      }
    },
    deleteSubject: (state, action) => {
      state.subjects = state.subjects.filter(s => s.id !== action.payload);
    },
    
    // Sessions
    setSessions: (state, action) => {
      state.sessions = action.payload;
    },
    addSession: (state, action) => {
      state.sessions.push(action.payload);
    },
    updateSession: (state, action) => {
      const index = state.sessions.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.sessions[index] = action.payload;
      }
    },
    deleteSession: (state, action) => {
      state.sessions = state.sessions.filter(s => s.id !== action.payload);
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const {
  setPrograms,
  addProgram,
  updateProgram,
  deleteProgram,
  setCurrentProgram,
  setModules,
  addModule,
  updateModule,
  deleteModule,
  setSubjects,
  addSubject,
  updateSubject,
  deleteSubject,
  setSessions,
  addSession,
  updateSession,
  deleteSession,
  setLoading,
  setError
} = programSlice.actions;

export default programSlice.reducer;
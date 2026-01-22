import { createSlice } from '@reduxjs/toolkit';

const ROLES = {
  PRODUCT_MANAGER: 'product_manager',
  SUPER_ADMIN: 'super_admin',
  COURSE_FP: 'course_fp',
  ACCOUNT_FP: 'account_fp',
  MARKETING_FP: 'marketing_fp',
  MENTOR_FP: 'mentor_fp',
  TECH_FP: 'tech_fp'
};

const SESSIONS = {
  PEPTALK: 'peptalk',
  CORE_PIE: 'core_pie',
  STANDARD_PRACTICE: 'standard_practice',
  LESSON_LEARNT: 'lesson_learnt',
  DRILL: 'drill',
  SCI_MATH: 'sci_math',
  CURIOSITY_SEEKER: 'curiosity_seeker',
  TECH_DIARY: 'tech_diary'
};

const PERMISSIONS = {
  CREATE: 'create',
  READ: 'read',
  UPDATE: 'update',
  DELETE: 'delete',
  VIEW: 'view'
};

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  role: null,
  permissions: {},
  assignedProducts: [],
  assignedPrograms: []
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.role = user.role;
      state.assignedProducts = user.assignedProducts || [];
      state.assignedPrograms = user.assignedPrograms || [];
      state.permissions = generatePermissions(user.role, user.assignedProducts, user.assignedPrograms);
    },
    logout: (state) => {
      return initialState;
    },
    updatePermissions: (state, action) => {
      state.permissions = action.payload;
    }
  }
});

const generatePermissions = (role, assignedProducts = [], assignedPrograms = []) => {
  let permissions = {};

  switch (role) {
    case ROLES.PRODUCT_MANAGER:
      // Full access to everything
      permissions.products = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.programs = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.modules = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.chapters = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.sessions = Object.values(SESSIONS).reduce((acc, session) => {
        acc[session] = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
        return acc;
      }, {});
      permissions.admins = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      break;

    case ROLES.SUPER_ADMIN:
      // Full access to assigned products and their programs
      permissions.products = { [PERMISSIONS.READ]: true };
      permissions.programs = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.modules = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.chapters = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.sessions = Object.values(SESSIONS).reduce((acc, session) => {
        acc[session] = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
        return acc;
      }, {});
      permissions.admins = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.assignedProducts = assignedProducts;
      break;

    case ROLES.COURSE_FP:
      // View products and programs, full access to modules/chapters/sessions in assigned programs
      permissions.products = { [PERMISSIONS.READ]: true };
      permissions.programs = { [PERMISSIONS.READ]: true };
      permissions.modules = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.chapters = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
      permissions.sessions = Object.values(SESSIONS).reduce((acc, session) => {
        if (session !== SESSIONS.TECH_DIARY) {
          acc[session] = { [PERMISSIONS.CREATE]: true, [PERMISSIONS.READ]: true, [PERMISSIONS.UPDATE]: true, [PERMISSIONS.DELETE]: true };
        }
        return acc;
      }, {});
      permissions.assignedPrograms = assignedPrograms;
      break;

    case ROLES.ACCOUNT_FP:
    case ROLES.MARKETING_FP:
    case ROLES.MENTOR_FP:
      // View products, view programs, view only access to sessions except tech_diary
      permissions.products = { [PERMISSIONS.READ]: true };
      permissions.programs = { [PERMISSIONS.READ]: true };
      permissions.sessions = Object.values(SESSIONS).reduce((acc, session) => {
        if (session !== SESSIONS.TECH_DIARY) {
          acc[session] = { [PERMISSIONS.READ]: true };
        }
        return acc;
      }, {});
      permissions.assignedPrograms = assignedPrograms;
      break;

    case ROLES.TECH_FP:
      // View products and programs, no access to sessions
      permissions.products = { [PERMISSIONS.READ]: true };
      permissions.programs = { [PERMISSIONS.READ]: true };
      permissions.sessions = {};
      break;

    default:
      permissions = {};
  }

  return permissions;
};

export const { loginSuccess, logout, updatePermissions } = authSlice.actions;
export { ROLES, SESSIONS, PERMISSIONS };
export default authSlice.reducer;
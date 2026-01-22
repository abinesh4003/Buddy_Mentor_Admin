import { ROLES, SESSIONS, PERMISSIONS } from '../store/slices/authSlice';

export const checkPermission = (permissions, resource, action) => {
  return permissions[resource]?.[action] === true;
};

export const checkSessionPermission = (permissions, sessionType, action) => {
  return permissions.sessions?.[sessionType]?.[action] === true;
};

export const hasAnySessionAccess = (permissions) => {
  return permissions.sessions && Object.keys(permissions.sessions).length > 0;
};

export const getAccessibleSessions = (permissions) => {
  if (!permissions.sessions) return [];
  return Object.keys(permissions.sessions);
};

export const getRoleDisplayName = (role) => {
  const roleNames = {
    [ROLES.PRODUCT_MANAGER]: 'Product Manager',
    [ROLES.SUPER_ADMIN]: 'Super Admin',
    [ROLES.COURSE_FP]: 'Course FP Admin',
    [ROLES.ACCOUNT_FP]: 'Account FP Admin',
    [ROLES.MARKETING_FP]: 'Marketing FP Admin',
    [ROLES.MENTOR_FP]: 'Mentor FP Admin',
    [ROLES.TECH_FP]: 'Tech FP Admin'
  };
  return roleNames[role] || role;
};

export const getSessionDisplayName = (sessionKey) => {
  const sessionNames = {
    [SESSIONS.PEPTALK]: 'Pep Talk',
    [SESSIONS.CORE_PIE]: 'Core Pie',
    [SESSIONS.STANDARD_PRACTICE]: 'Standard Practice',
    [SESSIONS.LESSON_LEARNT]: 'Lesson Learnt',
    [SESSIONS.DRILL]: 'Drill',
    [SESSIONS.SCI_MATH]: 'Science & Math',
    [SESSIONS.CURIOSITY_SEEKER]: 'Curiosity Seeker',
    [SESSIONS.TECH_DIARY]: 'Tech Diary'
  };
  return sessionNames[sessionKey] || sessionKey;
};

export const canAccessProduct = (permissions, productId) => {
  if (permissions.products?.create) return true; // Product Manager
  return permissions.assignedProducts?.includes(productId);
};

export const canAccessProgram = (permissions, programId) => {
  if (permissions.programs?.create) return true; // Product Manager or Super Admin
  return permissions.assignedPrograms?.includes(programId);
};

export const getPermissionLevel = (permissions, resource, sessionType = null) => {
  let perms;
  
  if (sessionType) {
    perms = permissions.sessions?.[sessionType] || {};
  } else {
    perms = permissions[resource] || {};
  }
  
  const actions = Object.keys(perms).filter(key => perms[key]);
  
  if (actions.includes(PERMISSIONS.CREATE)) return 'full';
  if (actions.includes(PERMISSIONS.UPDATE)) return 'edit';
  if (actions.includes(PERMISSIONS.READ)) return 'view';
  return 'none';
};
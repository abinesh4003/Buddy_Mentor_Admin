// Demo data for testing the RBAC system

export const demoProducts = [
  {
    id: 1,
    name: 'Mathematics Learning Program',
    description: 'Comprehensive mathematics curriculum for grades 6-12',
    superAdminId: 'sa1',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 2,
    name: 'Science Discovery Program',
    description: 'Interactive science learning with hands-on experiments',
    superAdminId: 'sa2',
    createdAt: '2024-01-20T14:30:00Z'
  }
];

export const demoPrograms = [
  {
    id: 1,
    name: 'Algebra Fundamentals',
    description: 'Basic algebra concepts and problem solving',
    productId: 1,
    numberOfModules: 3,
    createdAt: '2024-01-16T09:00:00Z'
  },
  {
    id: 2,
    name: 'Geometry Basics',
    description: 'Introduction to geometric shapes and calculations',
    productId: 1,
    numberOfModules: 2,
    createdAt: '2024-01-18T11:00:00Z'
  },
  {
    id: 3,
    name: 'Physics Fundamentals',
    description: 'Basic physics concepts and experiments',
    productId: 2,
    numberOfModules: 4,
    createdAt: '2024-01-22T13:00:00Z'
  }
];

export const demoModules = [
  {
    id: 1,
    name: 'Linear Equations',
    programId: 1,
    subjects: [
      { id: 1, name: 'Single Variable Equations' },
      { id: 2, name: 'Two Variable Systems' }
    ]
  },
  {
    id: 2,
    name: 'Quadratic Functions',
    programId: 1,
    subjects: [
      { id: 3, name: 'Parabolas and Graphs' },
      { id: 4, name: 'Factoring Methods' }
    ]
  },
  {
    id: 3,
    name: 'Basic Shapes',
    programId: 2,
    subjects: [
      { id: 5, name: 'Triangles' },
      { id: 6, name: 'Circles' }
    ]
  }
];

export const demoSessions = [
  {
    id: 1,
    title: 'Introduction to Linear Equations',
    content: 'Learn the basics of solving linear equations with one variable',
    type: 'peptalk',
    moduleId: 'mod1',
    subjectId: 'sub1',
    createdAt: '2024-01-17T10:00:00Z'
  },
  {
    id: 2,
    title: 'Practice Problems - Linear Equations',
    content: 'Solve various linear equation problems to reinforce learning',
    type: 'drill',
    moduleId: 'mod1',
    subjectId: 'sub1',
    createdAt: '2024-01-17T11:00:00Z'
  },
  {
    id: 3,
    title: 'Graphing Linear Functions',
    content: 'Visual representation of linear equations on coordinate plane',
    type: 'core_pie',
    moduleId: 'mod1',
    subjectId: 'sub1',
    createdAt: '2024-01-17T14:00:00Z'
  }
];

export const demoUsers = {
  'pm@admin.com': {
    id: 1,
    name: 'Product Manager',
    email: 'pm@admin.com',
    role: 'product_manager',
    assignedProducts: [],
    assignedPrograms: []
  },
  'sa@admin.com': {
    id: 2,
    name: 'Super Admin',
    email: 'sa@admin.com',
    role: 'super_admin',
    assignedProducts: [1, 2],
    assignedPrograms: [1, 2, 3]
  },
  'course@admin.com': {
    id: 3,
    name: 'Course FP Admin',
    email: 'course@admin.com',
    role: 'course_fp',
    assignedProducts: [],
    assignedPrograms: [1, 2]
  },
  'account@admin.com': {
    id: 4,
    name: 'Account FP Admin',
    email: 'account@admin.com',
    role: 'account_fp',
    assignedProducts: [],
    assignedPrograms: [1]
  },
  'marketing@admin.com': {
    id: 5,
    name: 'Marketing FP Admin',
    email: 'marketing@admin.com',
    role: 'marketing_fp',
    assignedProducts: [],
    assignedPrograms: [2]
  },
  'mentor@admin.com': {
    id: 6,
    name: 'Mentor FP Admin',
    email: 'mentor@admin.com',
    role: 'mentor_fp',
    assignedProducts: [],
    assignedPrograms: [1, 3]
  },
  'tech@admin.com': {
    id: 7,
    name: 'Tech FP Admin',
    email: 'tech@admin.com',
    role: 'tech_fp',
    assignedProducts: [],
    assignedPrograms: []
  }
};
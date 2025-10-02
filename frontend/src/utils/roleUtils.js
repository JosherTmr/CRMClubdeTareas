export const ROLES = {
  ADMIN: 'Admin',
  COLLABORATOR: 'Colaborador',
  VIEWER: 'Viewer',
};

const viewerPaths = ['/dashboard', '/reportes'];
const collaboratorPaths = [...viewerPaths, '/alumnos', '/evaluaciones'];

export const hasAccess = (role, path) => {
  switch (role) {
    case ROLES.ADMIN:
      return true; // Admin has access to all routes
    case ROLES.COLLABORATOR:
      return collaboratorPaths.includes(path);
    case ROLES.VIEWER:
      return viewerPaths.includes(path);
    default:
      return false;
  }
};
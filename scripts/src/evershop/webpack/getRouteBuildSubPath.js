export const getRouteBuildSubPath = function getRouteBuildSubPath(route) {
  const { id, isAdmin } = route;
  return isAdmin === true ? `admin/${id}` : `frontStore/${id}`;
};

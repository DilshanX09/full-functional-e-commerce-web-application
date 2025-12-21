export const isAuthorize = (): boolean => {
  const isUser = localStorage.getItem("userId");
  if (!isUser) return false;
  else return true;
};

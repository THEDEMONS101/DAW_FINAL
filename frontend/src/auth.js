export const guardarSesion = ({ token, username, rol }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("username", username);
  localStorage.setItem("rol", rol);
};
export const cerrarSesion = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("rol");
};
export const getUsername = () => localStorage.getItem("username") || "";
export const getRol = () => localStorage.getItem("rol") || "ESTUDIANTE";
export const esAdmin = () => getRol() === "ADMIN";
export const hayToken = () => !!localStorage.getItem("token");

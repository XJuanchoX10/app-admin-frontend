export const loginWithEmailPassword = async (username, password) => {
  try {
    const response = await fetch(import.meta.env.VITE_AUTH_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    switch (response.status) {
      case 200:
        const data  = await response.json();
        if (!data) {
          throw new Error("No se recibió un token de autenticación.");
        }
        if(data.role== "ADMINISTRADOR"){
          localStorage.setItem("userRole", 1);
        }else if(data.role== "RESIDENTE"){
          localStorage.setItem("userRole", 2);
        } else if(data.role== "VIGILANTE"){
          localStorage.setItem("userRole", 3);
        }
        localStorage.setItem("token", data.token);
        return data;
      case 401:
        throw new Error("Credenciales incorrectas. Intente nuevamente.");
      case 500:
        throw new Error("Hubo un problema al conectarse con el servidor.");
      default:
        throw new Error("Ocurrió un error.");
    }
  } catch (error) {
    if (error.message === "Failed to fetch") {
      throw new Error("No se pudo conectar con el servidor.");
    }
    throw error;
  }
};
  
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userData");
  window.location.reload();
};
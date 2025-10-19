import axios from "axios";
import Swal from "sweetalert2";

const api = axios.create({
  baseURL: "http://localhost:4000/graphql",
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error.response.data.message || 'Ha ocurrido un error en la solicitud.',
        });
    } else {
      Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo conectar con el servidor.',
      });
    }
    return Promise.reject(error);
  }
);

export default api;

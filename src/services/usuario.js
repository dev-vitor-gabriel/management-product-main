
import api from "./api";


const getUsuario = async () => {
    try {
        const { data } = await api.get("/user");
        return data;
    } catch (error) {
        console.error("Erro ao buscar:", error);
    }
};

const deleteUsuario = async (id) => {
    try {
        await api.delete(`/user/${id}`)
        return true
    } catch (error) {
        console.error("Erro ao buscar:", error);
    }
};
const saveUsuario = async (obj) => {
    try {
        let response;
        if (obj.id) {
            response = await api.put(`/auth/${obj.id}`, obj, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        } else {
            response = await api.post("/auth/register", obj, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
        }
        return { success: true, data: response.data };
    } catch (error) {
        if (error.response) {
            if (error.response.status === 422) {
                return { success: false, errors: error.response.data.errors };
            }
        }
        return { success: false, errors: { general: ["Erro ao conectar ao servidor."] } };
    }
};

export async function getUsers() {
    const response = await api.get('/user');
    return response.data;
}

let cachedPageNumber = 1;
let cachedPerPage = 10;
let cachedFilter = '';

export async function getCompanyUsers(filter, perPage, pageNumber) {
    cachedFilter = filter ?? cachedFilter
    cachedPageNumber = pageNumber ?? cachedPageNumber;
    cachedPerPage = perPage ?? cachedPerPage;

    const response = await api.get('/empresa/usuarios');
    return response.data;
}

export { deleteUsuario, getUsuario, saveUsuario };


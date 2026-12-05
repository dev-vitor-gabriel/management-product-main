
import api from "./api";


const getCliente = async (id_centro_custo = null) => {
    try {
        const params = {};
        if (id_centro_custo) {
            params.id_centro_custo_cli = id_centro_custo;
        }
        const response = await api.get("/cliente", { params });

        return response.data;
    } catch (error) {
        console.error("Erro ao buscar:", error);
    }
};

const deleteCliente = async (id) => {
    try {
        await api.delete(`/cliente/${id}`)
        return true
    } catch (error) {
        console.error("Erro ao buscar:", error);
    }
};
const saveCliente = async (obj) => {
    
    try {
        if(obj.id_cliente_cli){
            return await api.put(`/cliente/${obj.id_cliente_cli}`, obj, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        }else{
            return await api.post("/cliente", obj, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        }
    } catch (error) {
        console.error("Erro ao buscar:", error);
        const errors = error.response?.data?.errors;
        const message = errors
            ? Object.values(errors).flat().join(" ")
            : "Houve um erro ao salvar o registro!";
        return { ok: false, message };
    }
};


export { deleteCliente, getCliente, saveCliente };


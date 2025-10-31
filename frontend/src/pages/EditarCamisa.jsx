import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import FormularioCamisa from "../components/FormularioCamisa";

function EditarCamisa() {
    const { id } = useParams();
    const [camisa, setCamisa] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/camisas/${id}`).then(res => setCamisa(res.data));
    }, [id]);

    const handleSubmit = async (dados) => {
        await api.put(`/camisas/${id}`, dados);
        alert("Camisa atualizada!");
        navigate("/");
    };

    return camisa ? <FormularioCamisa onSubmit={handleSubmit} initialData={camisa} /> : null;
}

export default EditarCamisa;

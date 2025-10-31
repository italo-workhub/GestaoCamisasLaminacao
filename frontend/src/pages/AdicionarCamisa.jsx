import FormularioCamisa from "../components/FormularioCamisa";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdicionarCamisa() {
    const navigate = useNavigate();

    const handleSubmit = async (dados) => {
        await api.post("/camisas", dados);
        alert("Camisa adicionada!");
        navigate("/");
    };

    return <FormularioCamisa onSubmit={handleSubmit} />;
}

export default AdicionarCamisa;

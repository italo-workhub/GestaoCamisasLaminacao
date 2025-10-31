import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ListaCamisa() {
    const [camisas, setCamisas] = useState([]);

    useEffect(() => {
        api.get("/camisas")
            .then(res => setCamisas(res.data))
            .catch(err => console.error("Erro ao listar camisas:", err));
    }, []);

    const deletarCamisa = async (id) => {
        if (confirm("Tem certeza que deseja excluir esta camisa?")) {
            await api.delete(`/camisas/${id}`);
            alert("Camisa deletada!");
            setCamisas(camisas.filter(c => c.id !== id));
        }
    };

    return (
        <div className="page-content">
            <h1>Lista de Camisas</h1>

            <Link to="/nova">
                <button className="btn-add">➕ Nova Camisa</button>
            </Link>

            <table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Largura</th>
                    <th>Diâmetro</th>
                    <th>Endereço</th>
                    <th>Estado</th>
                    <th>Ações</th>
                </tr>
                </thead>
                <tbody>
                {camisas.map(camisa => (
                    <tr key={camisa.id}>
                        <td>{camisa.id}</td>
                        <td>{camisa.largura}</td>
                        <td>{camisa.diametro}</td>
                        <td>{camisa.endereco}</td>
                        <td>{camisa.estado}</td>
                        <td>
                            <Link to={`/editar/${camisa.id}`}>
                                <button className="btn-edit">Editar</button>
                            </Link>
                            <button
                                onClick={() => deletarCamisa(camisa.id)}
                                className="btn-delete"
                            >
                                Deletar
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListaCamisa;

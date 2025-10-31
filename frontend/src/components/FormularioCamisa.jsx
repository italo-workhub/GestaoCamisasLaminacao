import { useState, useEffect } from "react";

function FormularioCamisa({ onSubmit, initialData }) {
    const [form, setForm] = useState({
        largura: "",
        diametro: "",
        endereco: "",
        estado: "",
    });

    useEffect(() => {
        if (initialData) setForm(initialData);
    }, [initialData]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <div className="page-content">
            <form onSubmit={handleSubmit} className="modern-form">
                <h2>{initialData ? "Editar Camisa" : "Cadastrar Nova Camisa"}</h2>

                <div className="form-group">
                    <label>Largura</label>
                    <input
                        name="largura"
                        type="number"
                        step="0.01"
                        placeholder="Digite a largura"
                        value={form.largura}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Diâmetro</label>
                    <input
                        name="diametro"
                        type="number"
                        step="0.01"
                        placeholder="Digite o diâmetro"
                        value={form.diametro}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Endereço</label>
                    <input
                        name="endereco"
                        placeholder="Digite o endereço"
                        value={form.endereco}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Estado</label>
                    <input
                        name="estado"
                        placeholder="Digite o estado"
                        value={form.estado}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit">
                    {initialData ? "Salvar Alterações" : "Cadastrar Camisa"}
                </button>
            </form>
        </div>
    );
}

export default FormularioCamisa;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListaCamisa from "../components/ListaCamisa";
import AdicionarCamisa from "../pages/AdicionarCamisa";
import EditarCamisa from "../pages/EditarCamisa";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ListaCamisa />} />
                <Route path="/nova" element={<AdicionarCamisa />} />
                <Route path="/editar/:id" element={<EditarCamisa />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;


import { Routes, Route } from "react-router-dom";
import Pokemon from "../components/pokemon/pokemon";
import Pokedetails from "../components/pokedetails/pokedetails";

function CustomRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Pokemon />} />
            <Route path="/pokedisplay/:id" element={<Pokedetails/>} />
        </Routes>
    );
}

export default CustomRoutes;
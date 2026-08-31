import { use, useState } from "react";
import "./ItemListContainer.css";

const ItemListContainer = ({ greeting}) => {
    const [items, setItems] = useState([]);   
    return (
        <main className="contenedor-principal">
            <h1>{greeting}</h1>
        </main>
    );
}

export default ItemListContainer;
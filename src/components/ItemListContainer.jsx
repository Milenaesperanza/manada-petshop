import { useState, useEffect } from "react";
import { getProducts } from "../data/products";
import ItemList from "./ItemList";
import "./ItemListContainer.css";

const ItemListContainer = ({ greeting}) => {
    const [items, setItems] = useState([]);

    useEffect (() => {
        const fetchProducts = async () => {
           const productsFromApi =  await getProducts();
           setItems(productsFromApi);
        };

        fetchProducts();
    }, []);

    return (
        <main className="contenedor-principal">
            <h1>{greeting}</h1>
            <ItemList items={items} />
        </main>
    );
}

export default ItemListContainer;
import "./ItemListContainer.css";

function ItemListContainer ({ greeting}) {
    return (
        <main className="contenedor-principal">
            <h1>{greeting}</h1>
        </main>
    );
}

export default ItemListContainer;
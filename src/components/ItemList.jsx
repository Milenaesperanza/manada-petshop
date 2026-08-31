import Item from "./Item.jsx";
import "./ItemList.css";

const ItemList = ({ items}) => {
    return (
        <div className="lista-productos">
         {items.map((item) => (
            <Item key={item.id} item={item} />
         ))}
        </div> 
    );
};

export default ItemList;
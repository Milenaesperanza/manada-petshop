function CartWidget() {
    const cantidad = 1;

    return (
        <span className="widget-carrito">
           🛒 <b>{cantidad}</b> 
        </span>
    );
}

export default CartWidget;
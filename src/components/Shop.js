import Products from "./Products";
import CartView from "./CartView";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";



export default function Shop() {
    const [view, setView] = useState("products");
    const { cart } = useCart();

    return (
        <div>
            <button onClick={() => setView("products")}  style={{ backgroundColor: 'green', color: 'white' }}   >Products</button>
            <button onClick={() => setView("cart")}   style={{ backgroundColor: 'gray', color: 'white' }} >Cart ({cart.length})</button>

            {view === "products" ? <Products /> : <CartView />}
        </div>
    );
}

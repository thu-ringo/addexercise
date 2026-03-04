import { useEffect, useMemo } from "react";
import CartItem from "./CartItem";
import "./Cart.css";

function Cart({ cart, onRemove }) {

    // useEffect: mỗi khi cart thay đổi -> lưu lại vào localStorage
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    // useMemo: tính tổng tiền giỏ hàng
    const total = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.price, 0);
    }, [cart]);

    return (
        <div className="cart">
            <h3>Cart - Total: {total}</h3>
            {cart.map(item => (
                <CartItem key={item.cartId} item={item} onRemove={onRemove} />
            ))}

        </div>
    );
}

export default Cart;

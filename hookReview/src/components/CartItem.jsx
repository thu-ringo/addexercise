import { memo } from "react";
import "./CartItem.css";

// memo: CartItem chỉ render lại khi props thay đổi
function CartItem({ item, onRemove }) {
    return (
        <div className="cart-item">
            {item.name}
            <button onClick={() => onRemove(item.cartId)}>X</button>
        </div>
    );
}

export default memo(CartItem);

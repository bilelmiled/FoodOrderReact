import React, { useContext } from 'react'
import currencyFormatter from "../util/formatting";
import { CartContext } from '../store/CartContext';

const CartItem = ({item}) => {
  const cartCtx = useContext(CartContext);
  return (
    <li className='cart-item'>
        <p>
            {item.name} - {item.quantity} X {currencyFormatter(item.price)}
        </p>
        <p className='cart-item-actions'>
          <button onClick={()=>cartCtx.removeItem(item.id)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={()=>cartCtx.addItem(item)}>+</button>
        </p>

    </li>
  )
}

export default CartItem
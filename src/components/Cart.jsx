import React, { useContext } from "react";
import Modal from "./Modal";
//import {currencyFormatter} from "../util/formatting";
import Button from "./UI/Button";
import { UserProgressContext } from "../store/UserProgressContext";
import { CartContext } from "../store/CartContext";
import CartItem from "./CartItem";

const Cart = () => {
  const userCtx = useContext(UserProgressContext);
  const cartCtx = useContext(CartContext);
  // const cartTotal = cartCtx.items.reduce((acc, item) => {
  //   return acc + item.quantity * item.price;
  // }, 0);

  function handleCloseCart() {
    userCtx.hideCartOrCheckout();
  }
  function handleGoToCheckout() {
    userCtx.showChekout();
  }
  return (
    <Modal
      onClose={userCtx.progress === "checkout" ? null: handleCloseCart}
      className="cart"
      open={userCtx.progress === "cart"}
    >
      <h2>Your Cart</h2>
      <ul>
        {cartCtx.items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>
      <p className="cart-total">{cartCtx.cartTotal}</p>
      <p className="modal-actions">
        <Button textOnly onClick={handleCloseCart}>
          Close
        </Button>
        {cartCtx.items.length > 0 ? (
          <Button onClick={handleGoToCheckout}>Go To Checkout</Button>
        ) : null}
      </p>
    </Modal>
  );
};

export default Cart;

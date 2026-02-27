import React, { useContext } from "react";
import logo from "../assets/logo.jpg";
import Button from "./UI/Button";
import { CartContext } from "../store/CartContext";
import {UserProgressContext} from "../store/UserProgressContext";

const Header = () => {
  const cartCtx = useContext(CartContext);
  const userCtx = useContext(UserProgressContext);

  function handleShowCart(){
    userCtx.showCart();
  }

  const totalCartItems = cartCtx.items.reduce((acc, item) => {
    return acc + item.quantity;
  }, 0);
  return (
    <header id="main-header">
      <div id="title">
        <img src={logo} alt="logo" />
        <h1>ReactFood</h1>
      </div>
      <nav>
        <Button textOnly onClick={handleShowCart}  > Cart({totalCartItems})</Button>
      </nav>
    </header>
  );
};

export default Header;

import React, { useContext } from "react";
import Modal from "./Modal";
import { CartContext } from "../store/CartContext";
import { UserProgressContext } from "../store/UserProgressContext";
import Input from "./UI/Input";
import Button from "./UI/Button";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const requestConfig = {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
};

const Checkout = () => {
  const cartCtx = useContext(CartContext);
  const userCtx = useContext(UserProgressContext);
  //      const cartTotal = cartCtx.items.reduce((acc, item) => {
  //     return acc + item.quantity * item.price;
  //   }, 0);
  const { data, isLoading, errorState, sendRequest,clearData } = useHttp(
    "http://localhost:3000/orders",
    requestConfig,
  );
  function handleClose() {
    userCtx.hideCartOrCheckout();
  }
  function handleFinish(){
    cartCtx.clearCart()
        userCtx.hideCartOrCheckout();
        clearData();

  }

  function handleSubmitForm(event) {
    event.preventDefault();

    const fd = new FormData(event.target);
    const customerData = Object.fromEntries(fd.entries());
    sendRequest(JSON.stringify({
        order: {
          items: cartCtx.items,
          customer: customerData,
        },
      }));
    
  }
  let actions =(
<>
 <Button onClick={handleClose} type="button" textOnly>
            Close
          </Button>
          <Button>Submit Order</Button></>
  )
  if(isLoading)
  {
    actions = <span> is sending ...</span>
  }
  if(data && !errorState)
  {
    return <Modal open={userCtx.progress === 'checkout'} onClose={handleClose}>
        <h2>Success !!</h2>
        <p className="modal-actions">
            <Button onClick={handleFinish} >Okay</Button>

        </p>
    </Modal>
  }

  return (
    <Modal
      onClose={() => {
        userCtx.hideCartOrCheckout();
      }}
      open={userCtx.progress === "checkout"}
    >
      <form onSubmit={handleSubmitForm}>
        <h2>Checkout</h2>
        <p>Total Amount: {cartCtx.cartTotal} </p>
        <Input label="Full Name" type="text" id="name" />
        <Input label="E-Mail Adress" type="email" id="email" />
        <Input label="street" type="text" id="street" />
        <div className="control-row">
          <Input label="Postal Code" type="text" id="postal-code" />
          <Input label="City" type="text" id="city" />
        </div>
        {errorState && <Error title="faileeed" message={errorState} />}
        <p className="modal-actions">
         {actions}
        </p>
      </form>
    </Modal>
  );
};

export default Checkout;

import { createContext, useReducer } from "react";
import currencyFormatter from "../util/formatting";


export const CartContext = createContext({
  items: [],
  cartTotal : 0,
  addItem: (item) => {},
  removeItem: (id) => {},
  clearCart :() => {}
});

function shoppingCartReducer(state, action) {
  const updatedItems = [...state.items];
  if (action.type === "ADD_ITEM") {
    const existingCartItemIndex = state.items.findIndex(
      (cartItem) => cartItem.id === action.item.id,
    );
    if (existingCartItemIndex !== -1) {
      const existingCartItem = state.items[existingCartItemIndex];
      const updateItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updateItem;
    } else {
      updatedItems.push({
        ...action.item,
        quantity: 1,
      });
    }
  } else if (action.type === "REMOVE_ITEM") {
    const existingCartItemIndex = state.items.findIndex(
      (cartItem) => cartItem.id === action.id,
    );
    const existingCartItem = state.items[existingCartItemIndex];
    //const updatedItems = [...state.items];
    if (existingCartItemIndex !== -1) {
      if (updatedItems[existingCartItemIndex].quantity === 1) {
        updatedItems.splice(existingCartItemIndex, 1);
      } else {
        const updateItem = {
          ...existingCartItem,
          quantity: existingCartItem.quantity - 1,
        };
        updatedItems[existingCartItemIndex] = updateItem;
      }
    }
  }
  if (action.type === 'FINISH')
  {
    return{...state,items:[]}
  }
   const updatedTotal = updatedItems.reduce((acc, item) => {
    return acc + item.quantity * item.price;
  }, 0);

return { 
    ...state, 
    items: updatedItems, 
    cartTotal: updatedTotal
  };
}

export default function CartContextProvider({children}) {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppingCartReducer,
    {
      items: [],
      cartTotal: 0,
    },
  );

  function handleAddItemToCart(item) {
    shoppingCartDispatch({
      type: "ADD_ITEM",
      item,
    });
  }
  function handleRemoveItem(id) {
    shoppingCartDispatch({
      type: "REMOVE_ITEM",
      id,
    });
  }
  function handleClearCart() {
    shoppingCartDispatch({
      type: "FINISH",
    });
  }
  const cartCtx = {
    items: shoppingCartState.items,
    cartTotal : currencyFormatter(shoppingCartState.cartTotal) ,
    addItem: handleAddItemToCart,
    removeItem: handleRemoveItem,
    clearCart: handleClearCart,
  };
  console.log(cartCtx)
  return (
    <CartContext.Provider value={cartCtx}>{children}</CartContext.Provider>
  );
}

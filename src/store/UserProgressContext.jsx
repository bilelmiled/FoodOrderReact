import { createContext, useState } from "react";

export const UserProgressContext = createContext({
    progress: '',
    showCart:() => {},
    hideCartOrCheckout:() => {},
    showChekout:() => {}
});

export default function UserProgressProvider({children})
{
    const [userProgress,SetUserProgress] = useState('');
    function showCart()
    {
        SetUserProgress('cart');
    }
    function hideCartOrCheckout()
    {
        SetUserProgress('');
    }
    function showChekout()
    {
        SetUserProgress('checkout');
    }

    const userProgCtx={
        progress: userProgress,
        showCart,
        hideCartOrCheckout,
        showChekout,
    };
   
    return (
        <UserProgressContext.Provider value={userProgCtx}>
            {children}
        </UserProgressContext.Provider>
    )
}
import { createContext, useContext, useState } from "react";
import CartModal from "./components/cartModal";

export const itemContext = createContext();
export function useValue() {
  const value = useContext(itemContext);
  return value;
}
export default function ItemCustomContext({ children }) {
  const [total, setTotal] = useState(0);
  const [item, setItem] = useState(0);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);
  const handleAdd = (data) => {
    const cartIndex = cart.findIndex((cartItem) => cartItem.id === data.id);
    if (cartIndex === -1) {
      setCart([...cart, { ...data, qty: 1 }]);
      setTotal(total + data.price);
      setItem(item+1);
    } else {
      cart[cartIndex].qty++;
      setCart(cart);
      setTotal(total + data.price);
      setItem(item+1);
    }
  };

  const handleRemove = (data) => {
    const cartIndex = cart.findIndex((cartItem) => cartItem.id === data.id);
    if (cartIndex === -1) {
      return;
    }
    const removeItem = cart.splice(cartIndex,1);
    setCart(cart);
    setTotal(total-removeItem[0].price*removeItem[0].qty)
    setItem(item-removeItem[0].qty)
   };
  const handleReset = () => {
    setCart([])
    setTotal(0);
    setItem(0);
  };
  const handleCart = () => {
    setShowCart(!showCart);
  };

  return (
    <>
      <itemContext.Provider
        value={{
          cart,
          total,
          item,
          handleAdd,
          handleRemove,
          handleReset,
          handleCart,
        }}
      >
        {showCart && <CartModal handleCart={handleCart} handleReset={handleReset} />}
        {children}
      </itemContext.Provider>
    </>
  );
}

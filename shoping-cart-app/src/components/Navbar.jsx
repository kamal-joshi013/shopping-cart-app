import { useValue } from "../itemContext";
import styles from "../styles/Total.module.css";
import styless from "../styles/ItemCard.module.css"



function Navbar() {
  const {total,item,handleReset,handleCart} =useValue();

return (
    <div className={styles.container}>
      <h1>Total : &#x20B9; {total}</h1>
      <h1>Items: {item}</h1>
      <button className={styless.itemButton} onClick={()=>handleCart()}>Cart</button>
        <button className={styless.itemButton} onClick={()=>handleReset()}>Reset</button>
    </div>
  );
}

export default Navbar;

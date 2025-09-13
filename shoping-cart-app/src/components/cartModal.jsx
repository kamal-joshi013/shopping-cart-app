import { useValue } from "../itemContext";
import styles from "../styles/cartModal.module.css";

function CartModal({handleCart,handleReset}) {
  const {cart,total} =useValue();
  return (
    <div className={styles.cartModal}>
      <div className={styles.closeButton} onClick={handleCart}>
        Close
      </div>
      <div className={styles.clearButton} onClick={handleReset}>
        Clear
      </div>
      <div className={styles.itemContainer}>
        {cart.map(cartItem => {
          return(
          <div className={styles.cartCard} key={cartItem.id}>
          <h3>{cartItem.name}</h3>
          <h3>{cartItem.qty}</h3>
          <h3>{cartItem.price*cartItem.qty}</h3>
          </div>
        )})}
      </div>
      <div className={styles.total}>
        <div className={styles.totalText}>Total</div>
        <div className={styles.totalPrice}>${total}</div>
      </div>
    </div>
  );
}

export default CartModal;

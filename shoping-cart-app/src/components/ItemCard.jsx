import { useValue } from "../itemContext";
import styles from "../styles/ItemCard.module.css";

function ItemCard({ data}) {
  const { handleAdd,handleRemove } = useValue();

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemName}>{data.name}</div>
      <div className={styles.itemPrice}>&#x20B9; {data.price}</div>
      <div className={styles.itemButtonsWrapper}>
        <button className={styles.itemButton} onClick={() => handleAdd(data)}>
          Add
        </button>
        <button className={styles.itemButton} onClick={() => handleRemove(data)}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default ItemCard;

import styles from "../styles/Item.module.css";
import ItemCard from "./ItemCard";
import data from "../data/itemData";

function Items() {
  return (
    <div className={styles.wrapper}>
      {data.map(d =><ItemCard key={d.id} data ={d} />)}
    </div>
  );
}

export default Items;

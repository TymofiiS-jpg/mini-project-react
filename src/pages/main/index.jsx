import styles from "./styles.module.css";
import city from "../../assets/icons/city.svg";
import search from "../../assets/icons/search.svg";
function Main() {
  return (
    <div className={styles.headerContent}>
      <p>Один клик и работа в кармане</p>
      <div className={styles.inputsSearch}>
        <div>
          <img src={search} alt={styles.search} />
          <input type="text" placeholder="Должность или компания" />|
        </div>

        <div>
          <img src={city} alt={styles.city} />
          <input type="text" placeholder="Город, Страна" />
        </div>
        <button>Поиск</button>
      </div>
    </div>
  );
}

export default Main;

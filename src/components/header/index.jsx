import styles from "./styles.module.css";
import Cooljob from "../../assets/icons/Cooljob.svg";
function Header() {
  return (
    <header className={styles.header}>
      <img src={Cooljob} alt="" className={styles.Cooljob} />
      <nav>
        <ul>
          <li>
            <a href="">Поиск работы</a>
          </li>
          <li>
            <a href="">Поиск стартапов</a>
          </li>
        </ul>
        <div>
          <a href="">Регистрация</a>
          <button>Вход</button>
        </div>
      </nav>
    </header>
  );
}
export default Header;

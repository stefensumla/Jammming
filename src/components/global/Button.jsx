import { FaPlus, FaSearch, FaSpotify, FaTimes } from "react-icons/fa";
import styles from "./Button.module.css";

const icons = {
  plus: <FaPlus />,
  cross: <FaTimes />,
  search: <FaSearch />,
  spotify: <FaSpotify />,
};

function Button({ onClick, icon, type = "button", children }) {
  return (
    <button type={type} className={styles.btn} onClick={onClick}>
      {icons[icon]}
      {children}
    </button>
  );
}

export default Button;

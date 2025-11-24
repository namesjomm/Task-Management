import "./Header.css";
import { IoSunnyOutline, IoMoon } from "react-icons/io5";
export default function Header(props) {
  const { theme, setTheme } = props;

  function ToggleTheme() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }
  return (
    <div className="header">
      <div className="logo">
        <span>Task Management</span>
      </div>
      <div className="theme-container">
        <span className="icon" onClick={ToggleTheme}>
          {theme === "light" ? <IoSunnyOutline /> : <IoMoon />}
        </span>
      </div>
    </div>
  );
}

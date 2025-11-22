import "./Header.css";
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
        <span>{theme}</span>
        <span className="icon" onClick={ToggleTheme}>Switch to dark</span>
      </div>
    </div>
  );
}

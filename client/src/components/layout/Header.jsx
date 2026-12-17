
import { Menu, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Header({ onMenuClick }) {
  const { user } = useAuth();

  return (
    <header className="dashboard-header">
      <button
        className="menu-button"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu size={23} />
      </button>

      <div className="header-right">
        <div className="header-user">
          <UserCircle size={27} />
          <div>
            <p className="header-user-name">{user?.name || "User"}</p>
            <p className="header-user-email">{user?.email || ""}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

import { CheckSquare } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <CheckSquare size={28} />
        <h1>TaskFlow</h1>
      </div>
      <p>Manage your work. Stay productive.</p>
    </header>
  );
}

export default Header;

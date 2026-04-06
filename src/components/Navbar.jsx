// Navbar.jsx
import { useDispatch, useSelector } from "react-redux";
import { setRole } from "../redux/roleSlice";
import "../styles/Navbar.css";

function Navbar() {
  const role = useSelector((state) => state.role);
  const dispatch = useDispatch();

  return (
    <div className="navbar">
      <div className="title">Expense Tracker</div>

      <div>
        <select value={role} onChange={(e) => dispatch(setRole(e.target.value))}>
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>
    </div>
  );
}

export default Navbar;

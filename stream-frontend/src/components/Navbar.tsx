import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { clearUser } from "../slices/userSlice";
import { type RootState } from "../store";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
   const navigate = useNavigate();

  const handleLogout = async() => {
     try {
      await signOut(auth);           // 1️⃣ Logs out from Firebase
      dispatch(clearUser());         // 2️⃣ Clears Redux store
      navigate("/login");            // 3️⃣ Redirects to login
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  return (
    <nav className="flex items-center justify-between bg-gray-900 text-white px-6 py-3 shadow">
      <Link to="/" className="text-xl font-bold">
        🔴 StreamProto
      </Link>

      <div className="flex items-center space-x-4">
        {user?.id ? (
          <>
            <span className="text-sm text-gray-300">
              Hello, <span className="font-semibold">{user.displayName}</span>
            </span>
            <Link
              to="/profile"
              className="text-sm hover:text-indigo-400 transition"
            >
              Profile
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded text-sm font-semibold"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
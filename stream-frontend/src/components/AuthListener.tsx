import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";
import { setUser, clearUser } from "../slices/userSlice";
import { api } from "../services/api";

export default function AuthListener({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Firebase restored session ✅
        const idToken = await firebaseUser.getIdToken();

        // Get user info from backend (optional)
        const res = await fetch(api.login, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken }),
        });
        const data = await res.json();

        dispatch(
          setUser({
            id: data.userId,
            displayName: data.user.displayName,
            email: data.user.email,
            streamRef: data.user.streamRef,
            idToken,
          })
        );
      } else {
        dispatch(clearUser());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return <>{children}</>;
}

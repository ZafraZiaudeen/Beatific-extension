import { Navigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/api/hooks";
import { useEffect, useState } from "react";
import { fetchUserProfile } from "@/actions/authAction";
import { getPersistedToken } from "@/utils/persistedAuth";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = getPersistedToken();

      if (token && !user) {
        try {
          await dispatch(fetchUserProfile()).unwrap();
        } catch (error) {
          console.log(" Profile check failed:", error);
        }
      }
      setIsChecking(false);
    };

    checkAuth();
  }, [dispatch, user]);

  if (!isAuthenticated && !isChecking) {
    return <Navigate to="/sign-in" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

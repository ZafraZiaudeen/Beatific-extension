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
  const { isAuthenticated, loading, user } = useAppSelector((state) => state.auth);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = getPersistedToken();
      
      if (token && !user) {
        try {
          await dispatch(fetchUserProfile()).unwrap();
        } catch {
          // Token is invalid, will redirect to login
        }
      }
      setIsChecking(false);
    };

    checkAuth();
  }, [dispatch, user]);

  if (isChecking || loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-black/50">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

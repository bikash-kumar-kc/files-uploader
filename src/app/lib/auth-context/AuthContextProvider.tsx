"use client";
import { createContext, useContext, useEffect, useState } from "react";
import apiclient from "../api-clients";
import { toast } from "react-toastify";

type IUserAuthType = {
  id: string;
  email: string;
  isLoggedIn: boolean;
};
interface AuthContextValue {
  user: IUserAuthType;
  updateUserState: (user: IUserAuthType) => void;
  clearUserState: () => void;
  error: string;
  loading: boolean;
}
const AuthContext = createContext<AuthContextValue | null>(null);

const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState({
    id: "",
    email: "",
    isLoggedIn: false,
  });

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string>("");

  const handleUpdateUserState = (userData: IUserAuthType) => {
    if (!userData?.id.trim() || !userData?.email.trim()) {
      return;
    }
    setUser({
      id: userData.id,
      email: userData.email,
      isLoggedIn: userData.isLoggedIn,
    });
  };

  const clearState = () => {
    setUser({
      id: "",
      email: "",
      isLoggedIn: false,
    });
  };

  const handleGenerateToken = async () => {
    try {
      const response: { id: string; email: string } =
        await apiclient.getTokens();
      setUser({
        id: response.id,
        email: response.email,
        isLoggedIn: true,
      });
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
        return;
      }
      setError("Please, logged in !");
    }
  };

  async function handleGetUser() {
    setLoading(true);
    try {
      const userResponse = await apiclient.getCurrentUser();

      handleUpdateUserState({
        id: userResponse.id,
        email: userResponse.email,
        isLoggedIn: true,
      });
    } catch (error) {
      console.log(error);
      await handleGenerateToken();
    } finally {
      setLoading(false);
    }
  }

  const value = {
    user,
    updateUserState: handleUpdateUserState,
    clearUserState: clearState,
    error,
    loading,
  };

  useEffect(() => {
    handleGetUser();
    return () => {
      clearState();
    };
  }, []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContextProvider;

export const useAuthContext = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext must be used within AuthContextProvider");
  }

  return {
    user: context.user,
    updateUserState: context.updateUserState,
    clearUserState: context.clearUserState,
    error: context.error,
    loading: context.loading,
  };
};

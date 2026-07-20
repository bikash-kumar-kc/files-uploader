"use client";
import { ToastContainer } from "react-toastify";
import AuthContextProvider from "../lib/auth-context/AuthContextProvider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <AuthContextProvider>
        {children}
        <ToastContainer />
      </AuthContextProvider>
    </>
  );
};

export default Providers;

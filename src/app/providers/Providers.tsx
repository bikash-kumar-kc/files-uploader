"use client";
import { ToastContainer } from "react-toastify";
import AuthContextProvider from "../lib/auth-context/AuthContextProvider";
import { ImageKitProvider } from "@imagekit/next";

const urlEndPoint = process.env.NEXT_PUBLIC_IMAGEKIT_URLENDPOINT!;
console.log("urlEndPoint",urlEndPoint)

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <AuthContextProvider>
        <ImageKitProvider urlEndpoint={urlEndPoint}>
          {children}
        </ImageKitProvider>
        <ToastContainer />
      </AuthContextProvider>
    </>
  );
};

export default Providers;

import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

export interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export interface AuthInputProps {
  label: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  icon?: LucideIcon;
  register: UseFormRegisterReturn;
  error?: string;
}

export interface PasswordInputProps {
  label: string;
  placeholder?: string;
  register: UseFormRegisterReturn;
  error?: string;
}

export type SignUpForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type ISignInForm = {
  email: string;
  password: string;
};

import AuthCard from "@/src/components/auth/AuthCard";
import AuthInput from "@/src/components/auth/AuthInput";
import PasswordInput from "@/src/components/auth/PasswordInput";
import { ISignInForm } from "@/src/types/AuthTypes";
import { Mail, User } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";

const Login = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ISignInForm>();

  const password = watch("password");

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <AuthCard title="Login in your account" subtitle="Welcome, Again">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* <AuthInput
          label="Name"
          placeholder="Enter your name"
          icon={User}
          register={register("name", {
            required: "Name is required",
          })}
          error={(errors.name?.message as string) || undefined}
        /> */}

        <AuthInput
          label="Email"
          type="email"
          placeholder="Enter your email"
          icon={Mail}
          register={register("email", {
            required: "Email is required",
          })}
          error={(errors.email?.message as string) || undefined}
        />

        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          register={register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Minimum 8 characters",
            },
          })}
          error={(errors.password?.message as string) || undefined}
        />

        {/* <PasswordInput
          label="Confirm Password"
          placeholder="Confirm your password"
          register={register("confirmPassword", {
            required: "Confirm your password",
            validate: (value) => value === password || "Passwords do not match",
          })}
          error={(errors.confirmPassword?.message as string) || undefined}
        /> */}

        <button
          type="submit"
          className="w-full h-12 rounded-xl bg-violet-600 text-white font-semibold hover:bg-violet-700 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-neutral-400">
          Do not have an Account?{" "}
          <Link
            href="/auth/signup"
            className="text-violet-400 hover:text-violet-300"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </AuthCard>
  );
};

export default Login;

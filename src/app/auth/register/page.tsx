"use client";
import AuthCard from "@/src/components/auth/AuthCard";
import AuthInput from "@/src/components/auth/AuthInput";
import PasswordInput from "@/src/components/auth/PasswordInput";
import { SignUpForm } from "@/src/types/AuthTypes";
import { Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuthContext } from "../../lib/auth-context/AuthContextProvider";
import { toast } from "react-toastify";
import apiclient from "../../lib/api-clients";

const SignUp = () => {
  const { user } = useAuthContext();
  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignUpForm>();

  const password = watch("password");

  const onSubmit = async (data: SignUpForm) => {
    setLoading(true);
    try {
      const response = await apiclient.register({
        email: data.email,
        password: data.password,
        name: data.name,
      });

      if (response.id) {
        void router.push("/auth/login");
        toast.success("Account Created successfully !");
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
        return;
      }
      toast.error("Failed to logged In ! Try Again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.id && user.isLoggedIn) {
      router.push("/");
    }
  }, [user, router]);

  return (
    <AuthCard
      title="Create your account"
      subtitle="Welcome! Please fill in your details."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthInput
          label="Name"
          placeholder="Enter your name"
          icon={User}
          register={register("name", {
            required: "Name is required",
          })}
          error={(errors.name?.message as string) || undefined}
        />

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

        <PasswordInput
          label="Confirm Password"
          placeholder="Confirm your password"
          register={register("confirmPassword", {
            required: "Confirm your password",
            validate: (value) => value === password || "Passwords do not match",
          })}
          error={(errors.confirmPassword?.message as string) || undefined}
        />

        <button
          type="submit"
          className="w-full h-12 rounded-md bg-violet-600 text-white font-semibold hover:bg-violet-700 transition"
          disabled={loading}
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p className="text-center text-sm text-neutral-400">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="text-violet-400 hover:text-violet-300"
          >
            Log In
          </Link>
        </p>
      </form>
    </AuthCard>
  );
};

export default SignUp;

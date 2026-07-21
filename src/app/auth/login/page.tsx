"use client";
import AuthCard from "@/src/components/auth/AuthCard";
import AuthInput from "@/src/components/auth/AuthInput";
import PasswordInput from "@/src/components/auth/PasswordInput";
import { ISignInForm } from "@/src/types/AuthTypes";
import { Mail } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuthContext } from "../../lib/auth-context/AuthContextProvider";
import { useRouter } from "next/navigation";
import apiclient from "../../lib/api-clients";
import { toast } from "react-toastify";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignInForm>();

  const [loading, setLoading] = useState<boolean>(false);

  const { user, updateUserState } = useAuthContext();
  const router = useRouter();

  const onSubmit = async (data: ISignInForm) => {
    setLoading(true);
    try {
       await apiclient.login(data);
      // if (response.id && response.accessToken) {
      //   const user = {
      //     id: response.id,
      //     email: response.email,
      //     isLoggedIn: false,
      //   };
      //   updateUserState(user);
      //   router.push("/");
      // }
      router.push("/")
    } catch(error){
      console.log(error)
      toast.error("Credentials are wrong !");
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
          className="w-full h-12 rounded-md bg-violet-600 text-white font-semibold hover:bg-violet-700 transition"
          disabled={!!loading}
        >
          {loading ? "loading..." : "Log In"}
        </button>

        <p className="text-center text-sm text-neutral-400">
          Do not have an Account?{" "}
          <Link
            href="/auth/register"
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

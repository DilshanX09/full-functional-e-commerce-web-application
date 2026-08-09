/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import Logo from "../../../../public/favicon.svg";
import { VscEye, VscEyeClosed } from "react-icons/vsc";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminAuthenticationSchema } from "../../../validation/schema";
import type z from "zod";
import ResponseCardComponent from "../../../components/ResponseCard.component";
import LoadingView from "../../Loading.view";
import { useNavigate } from "react-router-dom";

const AuthenticateScreen: React.FC = () => {
  const navigate = useNavigate();

  const [togglePasswordVisible, setTogglePasswordVisible] =
    React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [checkAdminSession, setCheckAdminSession] =
    React.useState<boolean>(false);

  const [serverResponse, setServerResponse] = React.useState<{
    message: string;
    isError: boolean;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(AdminAuthenticationSchema),
  });

  React.useEffect(() => {
    setCheckAdminSession(true);

    fetch("/api/admin/session", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.loggedIn) {
          setCheckAdminSession(false);
          return;
        } else {
          navigate("/admin-panel/#_stt=dashboard");
          return;
        }
      })
      .catch(() => {
        navigate("/admins/authenticate");
      });
  }, []);

  const authenticateAdmin = async (
    data: z.infer<typeof AdminAuthenticationSchema>
  ) => {
    setIsLoading(true);

    await fetch("/api/admin/authenticate", {
      credentials: "include",
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Authentication failed");
      })
      .then((data) => {
        if (data.status) {
          if (data.email) {
            setServerResponse({ message: data.message, isError: false });
            navigate("/admins/verification", { state: { email: data.email } });
            return;
          } else {
            setServerResponse({
              message: "Internal server error try again...!",
              isError: true,
            });
            return;
          }
        } else {
          setServerResponse({ message: data.message, isError: true });
          return;
        }
      })
      .catch(() => {
        setServerResponse({
          message: "An error occurred during authentication. Please try again.",
          isError: true,
        });
      })
      .finally(() => setIsLoading(false));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit((data) => authenticateAdmin(data))(e);
  };

  if (checkAdminSession) return <LoadingView />;

  return (
    <div className="flex flex-col items-center justify-center md:flex-row h-screen bg-white">
      {isLoading && <LoadingView />}

      <div className="w-full md:w-[70%] h-full flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-10">
            <img src={Logo} className="h-12 rounded-full" />
            <div>
              <p className="font-inter-extra-bold text-lg">SOUND CRAFTERS</p>
              <p className="text-sm font-inter-regular text-gray-600">
                CRAFTED FOR SOUND
              </p>
            </div>
          </div>

          <h2 className="text-lg font-inter-medium text-black mb-1">
            Welcome Back to Administrator
          </h2>

          <p className="text-gray-500 mb-3 font-inter-regular md:text-md">
            Verify your identity to continue. Enter your username & password to
            receive a secure verification code and access your dashboard.
          </p>

          <div className="flex flex-col space-y-1.5">
            {serverResponse?.isError && (
              <ResponseCardComponent
                message={serverResponse.message}
                isError={serverResponse.isError}
              />
            )}
            {errors.username && (
              <ResponseCardComponent
                message={errors.username.message as string}
                isError={true}
              />
            )}
            {errors.password && (
              <ResponseCardComponent
                message={errors.password.message as string}
                isError={true}
              />
            )}
          </div>

          <div
            className="space-y-3 mb-6 mt-4 border border-neutral-200 rounded-lg"
            onSubmit={handleFormSubmit}
          >
            <div className="px-4 pt-3 group transition-colors rounded-lg">
              <label
                htmlFor="name"
                className="block text-sm font-inter-medium mb-0.5"
              >
                Username
              </label>
              <input
                {...register("username")}
                type="text"
                name="username"
                id="username"
                placeholder="@jhone_doe12"
                className="w-full bg-transparent p-0 focus:outline-none focus:ring-0 border-none mt-0.5"
              />
            </div>

            <div className="relative">
              <div className="px-4 py-3 group border-t border-neutral-200 transition-colors">
                <label
                  htmlFor="name"
                  className="block text-sm font-inter-medium mb-0.5"
                >
                  Password
                </label>
                <input
                  {...register("password")}
                  type={togglePasswordVisible ? "text" : "password"}
                  name="password"
                  id="password"
                  placeholder="********"
                  className="w-full bg-transparent p-0 focus:outline-none focus:ring-0 border-none mt-0.5"
                />
              </div>
              {togglePasswordVisible ? (
                <VscEye
                  className="absolute right-5 top-7 text-xl cursor-pointer"
                  onClick={() =>
                    setTogglePasswordVisible(!togglePasswordVisible)
                  }
                />
              ) : (
                <VscEyeClosed
                  className="absolute right-5 top-7 text-xl cursor-pointer"
                  onClick={() =>
                    setTogglePasswordVisible(!togglePasswordVisible)
                  }
                />
              )}
            </div>
          </div>

          <button
            onClick={handleFormSubmit}
            className="w-full bg-[#181818] text-[13px] text-white font-inter-medium text-lg py-4 rounded-[7px] hover:bg-[#2a2a2a] transition-colors"
          >
            SEND VERIFICATION CODE
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthenticateScreen;

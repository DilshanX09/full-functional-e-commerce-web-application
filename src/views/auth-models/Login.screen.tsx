import { useState } from "react";

import { z } from "zod";
import { VscEye, VscEyeClosed } from "react-icons/vsc";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userLoginSchema } from "../../validation/schema";

import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import LoadingView from "../Loading.view";
import ResponseCardComponent from "../../components/ResponseCard.component";

const LoginScreen = ({
  changeView,
}: {
  changeView(view: "login" | "register"): void;
}) => {
  const navigator = useNavigate();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [staySignedIn, setStaySignedIn] = useState<boolean>(false);
  const [togglePasswordVisible, setTogglePasswordVisible] =
    useState<boolean>(false);
  const [serverResponse, setServerResponse] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { setUser, setUserId, setIsLoggedIn } = useUser();

  const handleLogin = async (
    formData: z.infer<typeof userLoginSchema>,
  ): Promise<void> => {
    setIsLoading(true);

    const payload: { email: string; password: string } = {
      email: email,
      password: password,
    };

    await fetch("/api/users/login", {
      credentials: "include",
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((response) => {
        if (response.ok) return response.json();
        else throw new Error("Network response was not ok.");
      })
      .then((data) => {
        if (data.status) {
          setIsLoading(false);
          setServerResponse(data.message);
          setIsLoggedIn(true);
          setUserId(JSON.parse(data.user).id);
          setUser(JSON.parse(data.user), true);
          navigator("/");
          setIsError(false);
          return;
        } else {
          setIsLoading(false);
          setServerResponse(data.message);
          setIsError(true);
          if (data.isVerified != null && !data.isVerified) {
            navigator("/users/account-verification", {
              state: { email: formData.email },
            });
            return;
          }
          return;
        }
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
        setIsError(true);
        setServerResponse("An error occurred while processing your request");
        return;
      });
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userLoginSchema),
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit((data) => {
      handleLogin(data);
    })(e);
  };

  const greetings = (): string => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      return "Good morning";
    } else if (currentHour < 18) {
      return "Good afternoon";
    } else {
      return "Good evening";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center md:flex-row h-screen bg-white">
      {isLoading && <LoadingView />}

      <div className="w-full md:w-[70%] h-full flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-lg" onSubmit={handleFormSubmit}>
          <h1 className="text-2xl font-inter-bold text-black flex flex-col">
            <span>SOUND CRAFTERS </span>
            <span className="text-sm font-inter-medium text-gray-600">
              CRAFTED FOR SOUND
            </span>
          </h1>

          <h2 className="text-2xl font-inter-medium text-black mb-2 mt-10">
            {greetings()}, welcome back!
          </h2>
          <p className="text-gray-700 font-inter-regular mb-4">
            Sign in to your Sound Crafters account to access exclusive features
            and manage your audio journey.
          </p>

          <div className={`flex flex-col space-y-1`}>
            {serverResponse && (
              <ResponseCardComponent
                message={serverResponse}
                isError={isError}
              />
            )}
            {errors.email && (
              <ResponseCardComponent
                message={errors.email.message as string}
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

          <div className="space-y-3 mb-4 mt-2">
            <input
              {...register("email")}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className={`w-full py-3.5 px-5 border border-[#e4e4e4] placeholder:text-gray-500 rounded-lg font-inter-regular`}
            />

            <div className="relative">
              <input
                {...register("password")}
                type={togglePasswordVisible ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={`w-full py-3.5 px-5 border border-[#e4e4e4] placeholder:text-gray-500 rounded-lg font-inter-regular`}
              />
              {togglePasswordVisible ? (
                <VscEye
                  className="absolute right-4 top-4 text-xl cursor-pointer"
                  onClick={() =>
                    setTogglePasswordVisible(!togglePasswordVisible)
                  }
                />
              ) : (
                <VscEyeClosed
                  className="absolute right-4 top-4 text-xl cursor-pointer"
                  onClick={() =>
                    setTogglePasswordVisible(!togglePasswordVisible)
                  }
                />
              )}
            </div>
          </div>

          <div>
            <a
              href="#"
              className="text-black font-inter-regular underline mb-2 sm:mb-0 text-sm"
            >
              Forget Password?
            </a>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="mr-3 text-black font-inter-regular">
              Save login for this session
            </span>
            <div
              className={`w-12 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                staySignedIn ? "bg-[#181818]" : "bg-gray-300"
              }`}
              onClick={() => setStaySignedIn(!staySignedIn)}
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                  staySignedIn ? "translate-x-5" : ""
                }`}
              />
            </div>
          </div>

          <button
            onClick={handleFormSubmit}
            className="w-full bg-[#181818] text-[15px] text-white font-inter-medium text-lg py-4 rounded-[7px] hover:bg-[#2a2a2a] transition-colors my-4"
          >
            LOG IN
          </button>

          <div className="text-base flex items-center gap-2 font-inter-regular">
            <span className="text-[#6a6a6a]">Don't have an account? </span>
            <p
              onClick={() => changeView("register")}
              className="text-black font-medium underline cursor-pointer"
            >
              Create new account
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;

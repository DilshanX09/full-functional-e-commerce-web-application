/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react';
import Logo from '../../../assets/images/Text-Logo.svg';
import { VscEye, VscEyeClosed } from 'react-icons/vsc';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AdminAuthenticationSchema } from '../../../validation/schema';
import type z from 'zod';
import ResponseCardComponent from '../../../components/ResponseCard.component';
import LoadingView from '../../Loading.view';
import { useNavigate } from 'react-router-dom';

const AuthenticateScreen: React.FC = () => {

     const navigate = useNavigate();

     const [togglePasswordVisible, setTogglePasswordVisible] = React.useState<boolean>(false);
     const [isLoading, setIsLoading] = React.useState<boolean>(false);
     const [checkAdminSession, setCheckAdminSession] = React.useState<boolean>(false);

     const [serverResponse, setServerResponse] = React.useState<{ message: string, isError: boolean } | null>(null);

     const { register, handleSubmit, formState: { errors } } = useForm({
          resolver: zodResolver(AdminAuthenticationSchema)
     })

     React.useEffect(() => {
          setCheckAdminSession(true);

          fetch("/api/admin/session", {
               credentials: "include"
          })
               .then(res => res.json())
               .then(data => {
                    if (!data.loggedIn) {
                         setCheckAdminSession(false);
                         return;
                    } else {
                         navigate('/admin-panel/#_stt=dashboard');
                         return;
                    }
               })
               .catch(() => {
                    navigate("/admins/authenticate");
               });
     }, []);

     const authenticateAdmin = async (data: z.infer<typeof AdminAuthenticationSchema>) => {
          setIsLoading(true);

          await fetch('/api/admin/authenticate', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify(data),
          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Authentication failed');
               })
               .then(data => {
                    if (data.status) {
                         if (data.email) {
                              setServerResponse({ message: data.message, isError: false });
                              navigate('/admins/verification', { state: { email: data.email } });
                              return;
                         } else {
                              setServerResponse({ message: 'Internal server error try again...!', isError: true });
                              return;
                         }
                    } else {
                         setServerResponse({ message: data.message, isError: true });
                         return;
                    }
               })
               .catch(() => {
                    setServerResponse({ message: 'An error occurred during authentication. Please try again.', isError: true });
               })
               .finally(() => setIsLoading(false));
     }

     const handleFormSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          handleSubmit(data => authenticateAdmin(data))(e);
     }

     if (checkAdminSession) return <LoadingView />;

     return (
          <div className="flex flex-col items-center justify-center md:flex-row h-screen bg-white">

               {isLoading && <LoadingView />}

               <div className="w-full md:w-[70%] h-full flex items-center justify-center p-6 md:p-12">
                    <div className="w-full max-w-md">

                         <div className="mb-10">
                              <img src={Logo} className="h-10 rounded-md" />
                         </div>

                         <h2 className="text-xl font-inter-bold text-black mb-1">
                              Welcome Back to Administrator
                         </h2>

                         <p className="text-gray-500 mb-3 font-inter-regular text-base md:text-md">
                              Verify your identity to continue. Enter your username & password to receive a secure verification code and access your dashboard.
                         </p>

                         <div className="flex flex-col space-y-1.5">
                              {serverResponse?.isError && <ResponseCardComponent message={serverResponse.message} isError={serverResponse.isError} />}
                              {errors.username && <ResponseCardComponent message={errors.username.message as string} isError={true} />}
                              {errors.password && <ResponseCardComponent message={errors.password.message as string} isError={true} />}
                         </div>

                         <div className="space-y-2 mb-6 mt-4" onSubmit={handleFormSubmit}>

                              <input
                                   {...register('username')}
                                   type='email'
                                   placeholder="@Username"
                                   className={`w-full py-4 border rounded-lg px-5 border-[#e4e4e4] placeholder:text-gray-500  outline-none font-inter-regular`}
                              />

                              <div className="relative">
                                   <input
                                        {...register('password')}
                                        type={togglePasswordVisible ? "text" : "password"}
                                        placeholder="Password"
                                        className={`w-full py-4 border rounded-lg px-5 border-[#e4e4e4] placeholder:text-gray-500 outline-none font-inter-regular`}
                                   />
                                   {togglePasswordVisible ? (
                                        <VscEye className="absolute right-4 top-5 text-xl cursor-pointer" onClick={() => setTogglePasswordVisible(!togglePasswordVisible)} />
                                   ) : (
                                        <VscEyeClosed className="absolute right-4 top-5 text-xl cursor-pointer" onClick={() => setTogglePasswordVisible(!togglePasswordVisible)} />
                                   )}
                              </div>

                         </div>

                         <button onClick={handleFormSubmit} className="w-full bg-[#181818] text-[13px] text-white font-inter-medium text-lg py-4 rounded-[7px] hover:bg-[#2a2a2a] transition-colors">
                              SEND VERIFICATION CODE
                         </button>
                    </div>
               </div>
          </div>
     )
}

export default AuthenticateScreen;

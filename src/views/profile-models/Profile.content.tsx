import React from "react";
import type { UserProfile } from "../../types/User.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserProfileUpdateSchema } from "../../validation/schema";
import type z from "zod";
import { useForm } from "react-hook-form";
import { IoMdInformationCircleOutline } from "react-icons/io";
import LoadingView from "../Loading.view";
import { toast, ToastContainer, Zoom, type ToastOptions } from 'react-toastify'

import User from '../../assets/images/user.svg';

interface ProfileContentProps {
     user: UserProfile | null,
     cities: { id: number, name: string }[] | undefined,
     provinces: { id: number, name: string }[] | undefined,
     loadUserProfile: () => void,
}

const alertToastOptions: ToastOptions = {
     position: "bottom-right",
     autoClose: 1000,
     hideProgressBar: true,
     closeOnClick: true,
     pauseOnHover: true,
     draggable: true,
     theme: "dark",
     transition: Zoom,
};

export const ProfileContent = ({ user, cities, provinces, loadUserProfile }: ProfileContentProps) => {

     const [isLoading, setIsLoading] = React.useState<boolean>(false);

     const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof UserProfileUpdateSchema>>({
          resolver: zodResolver(UserProfileUpdateSchema),
          defaultValues: {
               firstName: user?.firstName,
               lastName: user?.lastName
          }
     });

     const saveProfileChanges = async (data: z.infer<typeof UserProfileUpdateSchema>) => {

          setIsLoading(true);

          try {
               const response = await fetch('/api/users/update-profile', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                         firstName: data.firstName,
                         lastName: data.lastName,
                         id: user?.id
                    })
               });

               const result = await response.json();

               if (result.status) {
                    toast.success(result.message, alertToastOptions);
                    loadUserProfile();
               } else {
                    toast.error(result.message, alertToastOptions);
               }

          } catch (error) {
               console.log(error);
               toast.error('An error occurred while updating profile.', alertToastOptions);
          } finally {
               setIsLoading(false);
          }

     }

     const handleFormSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          handleSubmit((data) => { saveProfileChanges(data); })(e);
     }

     return (
          <div className="bg-white rounded-lg border border-gray-200">

               {isLoading && <LoadingView />}

               <ToastContainer
                    position="bottom-right"
                    autoClose={1000}
                    hideProgressBar
                    newestOnTop={true}
                    closeOnClick={true}
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="dark"
                    transition={Zoom}
               />

               <div className="px-10 py-5 border-b border-gray-200">
                    <h2 className="text-xl font-inter-medium text-gray-900">Profile Information</h2>
                    <p className="text-gray-500 font-inter-regular">Complete details about your account and profile</p>
               </div>

               <div className="p-10 space-y-6 font-inter-regular">
                    <div className="flex items-center gap-5">
                         <div className="flex items-center gap-6">
                              <img src={User} className='w-[100px] h-[100px] rounded-full' />
                         </div>
                         <button className="mt-4 px-4 py-2.5 bg-gray-800 text-white text-[14px] rounded-md hover:bg-gray-900 transition-colors">Change Profile Picture</button>
                    </div>

                    <div onSubmit={handleFormSubmit}>
                         <h3 className="text-lg font-inter-medium text-gray-900 mb-5">Personal Information</h3>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                   <input
                                        {...register('firstName')}
                                        className={`py-2 border-b ${errors.firstName ? 'border-red-500' : 'border-[#e4e4e4]'} w-full text-gray-900 outline-none`}
                                        defaultValue={user?.firstName}
                                   />
                                   {errors.firstName && <p className="text-red-500 pt-1 text-[13px] font-inter-regular inline-flex items-center gap-1 mt-1"><IoMdInformationCircleOutline />{errors.firstName.message}</p>}
                              </div>

                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                   <input
                                        {...register('lastName')}
                                        defaultValue={user?.lastName}
                                        className={`py-2 border-b ${errors.lastName ? 'border-red-500' : 'border-[#e4e4e4]'} w-full text-gray-900 outline-none`}
                                   />
                                   {errors.lastName && <p className="text-red-500 pt-1 text-[13px] font-inter-regular inline-flex items-center gap-1 mt-1"><IoMdInformationCircleOutline />{errors.lastName.message}</p>}
                              </div>
                         </div>
                    </div>

                    <div>
                         <h3 className="text-lg font-inter-medium text-gray-900">Contact Information</h3>
                         <p className="mb-5 text-sm text-gray-500">- This information is primary and cannot be changed.</p>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                   <input readOnly disabled className="py-2 border-b border-[#e4e4e4] w-full text-gray-900 outline-none cursor-no-drop" defaultValue={user?.email} />
                              </div>

                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                   <input readOnly disabled className="py-2 border-b border-[#e4e4e4] w-full text-gray-900 outline-none cursor-no-drop" defaultValue={user?.mobile} />
                              </div>
                         </div>
                    </div>

                    <div>
                         <h3 className="text-lg font-inter-medium text-gray-900">Address Information</h3>
                         <p className="mb-5 text-sm text-gray-500">- This information is primary and cannot be changed.</p>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                                   <input readOnly disabled className="py-2 border-b border-[#e4e4e4] w-full text-gray-900 outline-none cursor-no-drop" defaultValue={user?.addressLineOne} />
                              </div>

                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">Province</label>
                                   <select
                                        disabled
                                        className="w-full border-b border-gray-300 py-2 text-gray-900 outline-none cursor-no-drop"
                                        value={user?.provinceId || 'default-placeholder-value'}
                                   >
                                        <option value="default-placeholder-value" disabled>Province</option>

                                        {provinces && provinces.map((province) => (
                                             <option key={province.id} value={province.id}>
                                                  {province.name}
                                             </option>
                                        ))}
                                   </select>
                              </div>

                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">

                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                                   <select
                                        disabled
                                        className="w-full border-b border-gray-300 py-2 text-gray-900 outline-none cursor-no-drop"
                                        value={user?.cityId || 'default-placeholder-value'}
                                   >
                                        <option value="default-placeholder-value" disabled>City</option>

                                        {cities && cities.map((city) => (
                                             <option key={city.id} value={city.id}>
                                                  {city.name}
                                             </option>
                                        ))}
                                   </select>
                              </div>

                              <div>
                                   <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                                   <input readOnly disabled className="py-2 border-b border-[#e4e4e4] w-full text-gray-900 outline-none cursor-no-drop" defaultValue={user?.postalCode} />
                              </div>

                         </div>

                         <div className="flex justify-end">
                              <button onClick={handleFormSubmit} className="px-4 py-2.5 mt-6 bg-gray-800 text-white text-[14px] rounded-md hover:bg-gray-900 transition-colors">Save Changes</button>
                         </div>
                    </div>


                    <div className="pt-6">
                         <div className="flex justify-between">
                              <div>
                                   <h3 className="text-lg font-inter-medium text-gray-900">Password & Security</h3>
                                   <p className="text-[14px] text-gray-500 font-inter-regular">Manage your password and security settings</p>
                              </div>
                              <p className="text-black text-[14px] underline cursor-pointer">Reset Password</p>
                         </div>
                    </div>
               </div>
          </div >
     );
};
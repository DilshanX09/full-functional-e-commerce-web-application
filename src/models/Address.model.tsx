import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useForm } from "react-hook-form";
import type z from "zod";
import { UserAddressRegisterSchema } from "../validation/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoMdInformationCircleOutline } from "react-icons/io";
import type { UserAddress } from "../types/User.type";
import { useUser } from "../context/UserContext";
import React from "react";
import { toast, ToastContainer, Zoom } from "react-toastify";
import LoadingView from "../views/Loading.view";

interface AddressModelProps {
     isOpen: boolean,
     onClose: () => void,
     selectedAddress?: UserAddress,
     mode?: "registerMode" | "editModel",
     cityList?: { id: number, name: string }[] | undefined,
     provinceList?: { id: number, name: string }[] | undefined,
     setAddress: React.Dispatch<React.SetStateAction<UserAddress[]>>
}

const alertToastOptions = {
     position: "bottom-right" as const,
     autoClose: 2000,
     hideProgressBar: true,
     closeOnClick: true,
     pauseOnHover: false,
     draggable: true,
     theme: "dark" as const,
     transition: Zoom,
     className: "font-inter-light text-[13px] bg-[#w] fixed bottom-[-15px] right-[-15px] p-0 m-0",
};

const AddressModel = ({ isOpen, onClose, cityList, provinceList, setAddress, selectedAddress, mode }: AddressModelProps) => {

     const { userId } = useUser();
     const [isPrimary, setIsPrimary] = React.useState<boolean>(false);
     const [isLoading, setIsLoading] = React.useState<boolean>(false);

     const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof UserAddressRegisterSchema>>({
          resolver: zodResolver(UserAddressRegisterSchema)
     });

     React.useEffect(() => {
          setIsPrimary(selectedAddress?.isPrimary || false);
     }, [selectedAddress]);

     const registerAddress = async (data: z.infer<typeof UserAddressRegisterSchema>) => {

          setIsLoading(true);

          const newAddress: UserAddress = {
               id: Math.floor(Math.random() * 1000000),
               isPrimary: isPrimary,
               lineOne: data.lineOne,
               postalCode: data.postalCode,
               provinceId: data.provinceId,
               provinceName: provinceList ? provinceList.find(p => p.id === data.provinceId)?.name || '' : '',
               cityId: data.cityId,
               cityName: cityList ? cityList.find(c => c.id === data.cityId)?.name || '' : '',
               mobile: data.mobile,
               userId: parseInt(userId || '0')
          };

          await fetch('/api/users/address/register', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({
                    ...data,
                    userId: parseInt(userId || '0'),
                    isPrimary: isPrimary,
               })
          }).then(response => {
               if (response.ok) return response.json();
               else throw new Error('Network response was not ok.');
          }).then(data => {
               if (data.status) {
                    // map previous addresses to set isPrimary to false if new address is primary
                    setAddress(prevAddresses => {
                         if (isPrimary) return prevAddresses.map(addr => ({ ...addr, isPrimary: false })).concat(newAddress);
                         else return prevAddresses.concat(newAddress);
                    });
                    toast.success(data.message, alertToastOptions);
                    onClose();
                    setIsLoading(false);
               } else {
                    toast.error(data.message, alertToastOptions);
                    onClose();
                    setIsLoading(false);
               }
          }).catch(() => {
               setIsLoading(false);
               toast.warning('Something went wrong. Please try again.', alertToastOptions);
          });
     }

     const handleFormSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          handleSubmit((data) => {
               if (mode === 'registerMode') {
                    registerAddress(data);
               } else {
                    editAddress(data);
               }
          })(e);
     }

     const editAddress = async (data: z.infer<typeof UserAddressRegisterSchema>): Promise<void> => {

          console.log('Editing address...', data);

          setIsLoading(true);

          const editedAddress: UserAddress = {
               id: selectedAddress?.id || 0,
               isPrimary: isPrimary,
               lineOne: data.lineOne,
               lineTwo: data?.lineTwo,
               provinceId: data.provinceId,
               provinceName: provinceList ? provinceList.find(p => p.id === data.provinceId)?.name || '' : '',
               cityName: cityList ? cityList.find(c => c.id === data.cityId)?.name || '' : '',
               cityId: data.cityId,
               postalCode: data.postalCode,
               mobile: data.mobile,
               userId: parseInt(userId || '0')
          }

          await fetch('/api/users/address/update', {
               method: 'PUT',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ ...editedAddress })

          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {
                         toast.success(data.message, alertToastOptions);
                         renderUpdatedAddress(editedAddress);
                         setIsLoading(false);
                         onClose();
                    } else {
                         toast.error(data.message, alertToastOptions);
                         setIsLoading(false);
                         onClose();
                    }
               })
               .catch(() => {
                    setIsLoading(false);
                    toast.error('Something went wrong. Please try again.', alertToastOptions);
               });
     }

     const renderUpdatedAddress = (editedAddress: UserAddress) => {
          setAddress(prevAddresses => {
               return prevAddresses.map(addr => {
                    if (addr.id === selectedAddress?.id) {
                         return { ...addr, ...editedAddress }
                    } else {
                         if (isPrimary) return { ...addr, isPrimary: false };
                         return addr;
                    }
               });
          });
     }

     return (
          <Dialog open={isOpen} onClose={onClose} className="relative z-10">

               {isLoading && <LoadingView />}

               <ToastContainer
                    position="bottom-right"
                    autoClose={2000}
                    newestOnTop={true}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="dark"
                    transition={Zoom}
               />

               <DialogBackdrop
                    transition
                    className="fixed inset-0 backdrop-blur-[3px] bg-black/10 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
               />

               <div className="fixed inset-0 z-50 w-screen overflow-y-auto" >
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">

                         <DialogPanel
                              transition
                              className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                         >
                              <div className="bg-white px-4 mx-3 pt-5 pb-4 sm:p-6 sm:pb-4" onSubmit={handleFormSubmit}>
                                   <div className="sm:flex sm:items-start">
                                        <div className="mt-3 text-center sm:mt-0 sm:text-left">
                                             <DialogTitle as="h2" className="text-[20px] font-inter-bold text-gray-900">
                                                  {mode === 'registerMode' ? 'REGISTER' : 'EDIT'} DELIVERY ADDRESS
                                             </DialogTitle>
                                             <div className="mt-2">
                                                  <p className="text-md text-gray-500 font-inter-regular">
                                                       We'll use this address to deliver your orders quickly and accurately.
                                                  </p>
                                             </div>
                                             <div>
                                                  <div className="mt-4">
                                                       <label className="block text-sm font-inter-regular text-gray-700">Address Line 1 <span className="text-red-500">*</span></label>
                                                       <input
                                                            type="text"
                                                            {...register('lineOne')}
                                                            defaultValue={selectedAddress?.lineOne}
                                                            className="mt-1 block w-full border-b border-gray-200 py-1 text-[14px] font-inter-regular outline-none sm:text-sm"
                                                            placeholder="Street address, P.O. box, company name, c/o"
                                                       />
                                                       {errors.lineOne && <p className="text-red-500 text-[13px] font-inter-regular inline-flex items-center gap-1 mt-2"><IoMdInformationCircleOutline />{errors.lineOne.message}</p>}
                                                  </div>
                                                  <div className="mt-4">
                                                       <label className="block text-sm font-inter-regular text-gray-700">Address Line 2</label>
                                                       <input
                                                            type="text"
                                                            {...register('lineTwo')}
                                                            defaultValue={selectedAddress?.lineTwo}
                                                            className="mt-1 block w-full border-b border-gray-200 py-1 text-[14px] font-inter-regular outline-none sm:text-sm"
                                                            placeholder="Street address, P.O. box, company name, c/o"
                                                       />
                                                  </div>

                                                  <div className="grid grid-col-1 md:grid-cols-2 mt-4 gap-3">
                                                       <div>
                                                            <label className="block text-sm font-inter-regular text-gray-700">Province <span className="text-red-500">*</span></label>
                                                            <select
                                                                 {...register('provinceId', { valueAsNumber: true })}
                                                                 className="w-full border-b mt-2 font-inter-regular text-[14px] border-gray-200 py-2 text-gray-900 outline-none" >

                                                                 <option value={0}>Select Province</option>
                                                                 {provinceList && provinceList.map((province) => (
                                                                      <option key={province.id} value={province.id} selected={province.id === selectedAddress?.provinceId}>{province.name}</option>
                                                                 ))}
                                                            </select>
                                                       </div>
                                                       <div>
                                                            <label className="block text-sm font-inter-regular text-gray-700">City <span className="text-red-500">*</span></label>
                                                            <select
                                                                 {...register('cityId', { valueAsNumber: true })}
                                                                 className="w-full border-b mt-2 font-inter-regular text-[14px] border-gray-200 py-2 text-gray-900 outline-none ">

                                                                 <option value={0} >Select City</option>
                                                                 {cityList && cityList.map((city) => (
                                                                      <option key={city.id} value={city.id} selected={city.id === selectedAddress?.cityId} >{city.name}</option>
                                                                 ))}
                                                            </select>
                                                       </div>

                                                       <div className="space-y-0 mb-3" style={{ lineHeight: '4px' }}>
                                                            {errors.provinceId && <p className="text-red-500 text-[13px] font-inter-regular inline-flex items-center gap-1 mt-2"><IoMdInformationCircleOutline />{errors.provinceId.message}</p>}
                                                            {errors.cityId && <p className="text-red-500 text-[13px] font-inter-regular inline-flex items-center gap-1 mt-2"><IoMdInformationCircleOutline />{errors.cityId.message}</p>}
                                                       </div>
                                                  </div>
                                                  <div className="mt-4">
                                                       <label className="block text-sm font-inter-regular text-gray-700">Postal Code <span className="text-red-500">*</span></label>
                                                       <input
                                                            {...register('postalCode')}
                                                            defaultValue={selectedAddress?.postalCode}
                                                            type="text"
                                                            className="mt-1 block w-full border-b border-gray-200 py-1 text-[14px] font-inter-regular outline-none sm:text-sm"
                                                            placeholder="000000"
                                                       />
                                                       {errors.postalCode && <p className="text-red-500 text-[13px] font-inter-regular inline-flex items-center gap-1 mt-2"><IoMdInformationCircleOutline />{errors.postalCode.message}</p>}
                                                  </div>
                                                  <div className="mt-4">
                                                       <label className="block text-sm font-inter-regular text-gray-700">Mobile <span className="text-red-500">*</span></label>
                                                       <input
                                                            {...register('mobile')}
                                                            defaultValue={selectedAddress?.mobile}
                                                            type="text"
                                                            className="mt-1 block w-full border-b border-gray-200 py-1 text-[14px] font-inter-regular outline-none sm:text-sm"
                                                            placeholder="+00 - 000 - 000"
                                                       />
                                                       {errors.mobile && <p className="text-red-500 text-[13px] font-inter-regular inline-flex items-center gap-1 mt-2"><IoMdInformationCircleOutline />{errors.mobile.message}</p>}
                                                  </div>

                                                  <div className="flex items-center justify-between py-5">
                                                       <span className="mr-3 text-gray-700 font-inter-regular text-[14px]">Set to Default address</span>
                                                       <div
                                                            className={`w-12 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors ${isPrimary ? 'bg-[#181818]' : 'bg-gray-300'}`}
                                                            onClick={() => setIsPrimary(!isPrimary)}
                                                       >
                                                            <div
                                                                 className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${isPrimary ? 'translate-x-5' : ''}`}
                                                            />
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                              </div>

                              <div className="px-4 py-4 sm:flex sm:flex-row-reverse font-inter-regular sm:px-6">
                                   <button
                                        type="button"
                                        onClick={handleFormSubmit}
                                        className="inline-flex w-full justify-center rounded-md bg-[#212121] px-3 py-2 text-[14px] text-white shadow-xs  sm:ml-3 sm:w-auto"
                                   >
                                        {mode == 'registerMode' ? 'REGISTER' : 'SAVE CHANGES'}
                                   </button>
                                   <button
                                        type="button"
                                        data-autofocus
                                        onClick={onClose}
                                        className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-[14px] text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                                   >
                                        CANCEL
                                   </button>
                              </div>
                         </DialogPanel>
                    </div>
               </div>
          </Dialog>
     );
}
export default AddressModel; 
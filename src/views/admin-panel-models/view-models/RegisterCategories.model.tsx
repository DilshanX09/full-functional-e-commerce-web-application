import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { MdSaveAlt } from "react-icons/md";
import { CategoryManagementSchema } from "../../../validation/schema";
import type z from "zod";
import ResponseCardComponent from "../../../components/ResponseCard.component";
import React from "react";
import LoadingView from "../../Loading.view";
import type { Category } from "../../../types/MetaInformation.type";

interface RegisterCategoriesModelProps {
     open: boolean;
     setOpen: (open: boolean) => void;
     categoryList?: Category[] | undefined;
     fetchMetaData: () => void;
}

const RegisterCategoriesModel: React.FC<RegisterCategoriesModelProps> = ({ open, setOpen, fetchMetaData }) => {

     const [isLoading, setIsLoading] = React.useState<boolean>(false);
     const [responseMessage, setResponseMessage] = React.useState<{ isError: boolean; message: string }>({ isError: false, message: "" });

     const { register, handleSubmit, formState: { errors } } = useForm({
          resolver: zodResolver(CategoryManagementSchema),
     });

     const registerCategory = async (data: z.infer<typeof CategoryManagementSchema>) => {

          setIsLoading(true);

          await fetch('/api/admin/categories/register', {
      credentials: "include",
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({
                    categoryName: data.categoryName,
                    description: data.description
               })
          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {
                         fetchMetaData();
                         setResponseMessage({ isError: false, message: data.message });
                         setIsLoading(false);
                    } else {
                         setResponseMessage({ isError: true, message: data.message });
                         setIsLoading(false);
                    }
               })
               .catch(() => {
                    setResponseMessage({ isError: true, message: 'There was a problem registering the category.' });
                    setIsLoading(false);
               })
     }

     const handleFormSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          handleSubmit((data) => registerCategory(data))(e);
     };

     return (
          <Dialog open={open} onClose={setOpen} className="relative z-10">

               {isLoading && <LoadingView />}

               <DialogBackdrop
                    transition
                    className="fixed inset-0 backdrop-blur-[3px] bg-black/10 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
               />

               <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0" onSubmit={handleFormSubmit}>
                         <DialogPanel
                              transition
                              className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                         >
                              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                   <div className="sm:flex sm:items-start">
                                        <div className="mx-auto flex size-14 shrink-0 items-center justify-center rounded-full bg-[#212121] sm:mx-0 sm:size-10">
                                             <MdSaveAlt className="text-white text-xl pb-0.5" />
                                        </div>
                                        <div className="mt-3 text-center sm:mt-0 sm:ml-5 sm:text-left">
                                             <DialogTitle as="h3" className="text-base text-[16px] uppercase font-inter-medium text-gray-900">
                                                  Category Registration
                                             </DialogTitle>
                                             <div className="mt-2">
                                                  <p className="text-sm text-gray-500 font-inter-regular">
                                                       Provide the required information to add this category.
                                                  </p>
                                             </div>

                                             <div className="mt-3">
                                                  {responseMessage.message && (
                                                       <ResponseCardComponent message={responseMessage.message} isError={responseMessage.isError} />
                                                  )}
                                             </div>

                                             <div className="mt-4 mb-3">
                                                  <label className="block text-sm font-inter-regular text-gray-700">Category name <span className="text-red-500">*</span></label>
                                                  <input
                                                       {...register("categoryName")}
                                                       type="text"
                                                       className="mt-1 block w-full border-b border-gray-200 py-1 text-[14px] font-inter-regular outline-none sm:text-sm"
                                                       placeholder="e.g., Electronics, Audio, Accessories"
                                                  />
                                             </div>

                                             {errors.categoryName?.message && <ResponseCardComponent message={errors.categoryName?.message} isError={true} />}

                                             <div className="mt-4 mb-3">
                                                  <label className="block text-sm font-inter-regular text-gray-700">Description</label>
                                                  <textarea
                                                       {...register("description")}
                                                       className="mt-1 block w-full min-h-[80px] border-b border-gray-200 py-1 text-[14px] font-inter-regular outline-none sm:text-sm"
                                                       placeholder="e.g., High-quality audio equipment"
                                                  ></textarea>
                                             </div>

                                             {errors.description?.message && <ResponseCardComponent message={errors.description?.message} isError={true} />}
                                        </div>
                                   </div>
                              </div>
                              <div className="bg-gray-50 px-4 py-3 gap-3 sm:flex sm:flex-row-reverse sm:px-6 font-inter-regular">
                                   <button
                                        type="button"
                                        onClick={handleFormSubmit}
                                        className="inline-flex w-full justify-center rounded-md bg-[#212121] px-3 py-2 text-sm text-white shadow-xssm:ml-3 sm:w-auto"
                                   >
                                        Register
                                   </button>
                                   <button
                                        type="button"
                                        data-autofocus
                                        onClick={() => setOpen(false)}
                                        className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm  text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                                   >
                                        Cancel
                                   </button>
                              </div>
                         </DialogPanel>
                    </div>
               </div>
          </Dialog>
     );
}
export default RegisterCategoriesModel;
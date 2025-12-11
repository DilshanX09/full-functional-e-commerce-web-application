import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { IoClose } from "react-icons/io5";

interface LinkPreviewProps {
     generateModalIsOpen: boolean;
     setGenerateModalIsOpen: (isOpen: boolean) => void;
     productLink: string;
}

const LinkPreviewComponent: React.FC<LinkPreviewProps> = ({ generateModalIsOpen, setGenerateModalIsOpen, productLink }) => {

     return (
          <Dialog open={generateModalIsOpen || undefined} onClose={setGenerateModalIsOpen} className="relative z-10">
               <DialogBackdrop
                    transition
                    className="fixed inset-0 backdrop-blur-[3px] bg-black/10 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
               />
               <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                         <DialogPanel
                              transition
                              className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                         >
                              <div className="absolute right-3 top-4 z-100 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e4e4e4] text-gray-600 transition-all hover:bg-gray-50 cursor-pointer" onClick={() => setGenerateModalIsOpen(false)} aria-label="Close">
                                   <IoClose />
                              </div>
                              <div className="bg-white py-4 px-3">
                                   <div className="sm:flex sm:items-start">
                                        <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                             <DialogTitle as="h1" className="text-xl mb-5 pt-8 pl-1 font-inter-bold text-gray-900">
                                                  Copy link
                                             </DialogTitle>
                                             <div className="w-full mb-5">
                                                  <div onClick={() => { navigator.clipboard.writeText(productLink.replaceAll(' ', '-')); }} className="border cursor-pointer text-[14px] w-full border-gray-300 px-4 py-3 rounded-full">{productLink.replaceAll(' ', '-')}</div>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </DialogPanel>
                    </div>
               </div>
          </Dialog>
     );
}

export default LinkPreviewComponent;
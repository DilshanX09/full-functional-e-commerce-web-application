import { IoSearchOutline } from "react-icons/io5";
import UserProfileImage from '../../../../assets/images/user.svg';
import React from "react";

interface Admin {
     username: string;
     role: string;
     profileImageUrl?: string;
}

const HeaderComponent = () => {

     const [isLoading, setIsLoading] = React.useState<boolean>(false);
     const [admin, setAdmin] = React.useState<Admin | null>(null);

     const fetchAdminInformation = async () => {
          setIsLoading(true);
          await fetch('/api/admin/admin-information', { credentials: 'include' })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Failed to load admin information..!');
               })
               .then(data => {
                    if (data.status) setAdmin(JSON.parse(data.admin));
                    else setAdmin(null);
               })
               .catch(error => console.log(error))
               .finally(() => setIsLoading(false));
     }

     React.useEffect(() => { fetchAdminInformation() }, []);

     return (
          <header className="flex items-center justify-between px-12 py-3 border-b border-gray-200 bg-white sticky top-0 z-10">

               <button className="text-gray-500 hover:text-gray-700 flex items-center gap-5 transition bg-gray-50 border border-[#f6f6f6] px-3 py-2 rounded-md">
                    <IoSearchOutline className="text-[18px] mt-0.5" />
                    <input placeholder="Search..." className="font-inter-regular outline-none border-none" />
               </button>

               <div className="flex items-center space-x-6">

                    {isLoading && (
                         <div className="flex animate-pulse items-center space-x-2">
                              <div className="h-12 w-12 shrink-0 rounded-full bg-gray-200"></div>
                              <div className="flex flex-1 flex-col space-y-2 py-1">
                                   <div className="h-4 w-30 rounded bg-gray-200"></div>
                                   <div className="h-3 w-16 rounded bg-gray-200"></div>
                              </div>
                         </div>
                    )}

                    {!isLoading && (
                         <div className="flex items-center space-x-3 cursor-pointer">
                              <img src={UserProfileImage} alt="User" className="w-11 h-11 rounded-full object-cover" />
                              <div className="text-sm leading-tight">
                                   <p className="font-inter-medium text-[14px] text-gray-700">{admin?.username}</p>
                                   <p className="text-gray-500 text-xs font-inter-regular inline-flex uppercase bg-gray-50  px-1 py-0.5 mt-0.5 rounded">{admin?.role}</p>
                              </div>
                         </div>
                    )}

               </div>
          </header>
     );
}

export default HeaderComponent;
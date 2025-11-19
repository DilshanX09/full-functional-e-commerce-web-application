/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { useNavigate } from "react-router-dom";

import { BiBell, BiCreditCard, BiHeart, BiHelpCircle, BiMapPin, BiShield, BiShoppingBag, BiUser } from "react-icons/bi";

import FooterComponent from "../components/Footer.component";
import HeaderComponent from "../components/Header.component";
import BreadcrumbsComponent from "../components/Breadcrumbs.component";

import { ProfileContent } from "./profile-models/Profile.content";
import { OrdersContent } from "./profile-models/Order.content";
import { AddressesContent } from "./profile-models/Address.content";
import { WishlistContent } from "./profile-models/Wishlist.content";
import { PaymentContent } from "./profile-models/Payment.content";

import LoadingView from "./Loading.view";
import { useUser } from "../context/UserContext";
import type { User, UserAddress, UserProfile } from "../types/User.type";
import { toast, ToastContainer, Zoom } from "react-toastify";
import { IoMdInformationCircleOutline } from "react-icons/io";

import UserLogo from '../assets/images/user.svg';

const navigationItems: { id: string, label: string, icon: React.ElementType, badge?: string }[] = [
     { id: 'dashboard', label: 'Dashboard', icon: BiUser },
     { id: 'orders', label: 'My Orders', icon: BiShoppingBag, badge: '3' },
     { id: 'addresses', label: 'Addresses', icon: BiMapPin },
     { id: 'wishlist', label: 'Wishlist', icon: BiHeart, badge: '12' },
     { id: 'payment', label: 'Payment Methods', icon: BiCreditCard },
     { id: 'notifications', label: 'Notifications', icon: BiBell },
     { id: 'security', label: 'Security', icon: BiShield },
     { id: 'support', label: 'Help & Support', icon: BiHelpCircle },
];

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

const ProfileView = () => {

     const { user, userId, isLoggedIn, setUser } = useUser();
     const navigate = useNavigate();

     const [activeSection, setActiveSection] = React.useState<string>('dashboard');
     const [response, setResponseMessage] = React.useState<string>("");
     const [provinces, setProvinces] = React.useState<{ id: number, name: string }[]>();
     const [cities, setCities] = React.useState<{ id: number, name: string }[]>();
     const [isLoading, setIsLoading] = React.useState<boolean>(false);
     const [isError, setIsError] = React.useState<boolean>(false);

     const [userProfile, setUserProfile] = React.useState<UserProfile | null>(null);
     const [userAddresses, setUserAddresses] = React.useState<UserAddress[]>([]);

     const checkAuthorization = () => {
          if (!isLoggedIn || !user?.id) {
               navigate('/users/authenticate');
               return false;
          }
          return true;
     };

     checkAuthorization();

     const fetchData = async () => {
          setIsLoading(true);
          await loadCities();
          await loadProvinces();
          await loadUserProfile();
          await loadUserAddresses();
     }

     React.useEffect(() => {
          fetchData();
     }, []);

     const loadProvinces = async () => {
          await fetch('/api/data/provinces')
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.provinces) {
                         setProvinces(data.provinces);
                    } else {
                         toast.error('Failed to loading provinces...', alertToastOptions);
                         setResponseMessage(data.message);
                    }
               })
               .catch(() => {
                    setIsLoading(false);
                    setResponseMessage('Failed to fetch provinces. Please try again later.');
               });
     }

     const loadCities = async () => {

          await fetch('/api/data/cities')
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.cities) {
                         setCities(data.cities);
                    }
                    else {
                         toast.error('Failed to loading cities...', alertToastOptions);
                         setResponseMessage(data.message);
                    }
               })
               .catch(() => {
                    setIsError(true);
                    setResponseMessage('Failed to fetch cities. Please try again later.');
               });
     }

     const loadUserProfile = async () => {

          await fetch(`/api/users/profile/${userId}`)
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {

                         const jsonData = JSON.parse(data.user) as UserProfile;
                         setUserProfile(jsonData);

                         const localJsonData: User = {
                              id: jsonData.id,
                              email: jsonData.email,
                              firstName: jsonData.firstName,
                              lastName: jsonData.lastName,
                              createdAt: jsonData.createdAt,
                              updatedAt: jsonData.updatedAt
                         }

                         setUser(localJsonData, true);

                    } else {
                         setIsError(true);
                         setResponseMessage(data.message);
                    }
               })
               .catch(() => {
                    setIsError(true);
                    setResponseMessage('Failed to fetch user profile. Please try again later.');
               });

     }

     const loadUserAddresses = async () => {

          await fetch(`/api/users/addresses/${user?.id}`)
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Network response was not ok.');
               })
               .then(data => {
                    if (data.status) {
                         setUserAddresses(data.addresses);
                         setIsLoading(false);
                    } else {
                         setIsError(true);
                         setResponseMessage(data.message);
                         setIsLoading(false);
                    }
               })
               .catch(() => {
                    setIsError(true);
                    setResponseMessage('Failed to fetch user addresses. Please try again later.');
                    setIsLoading(false);
               });
     }

     const renderContent = () => {
          switch (activeSection) {
               case 'dashboard':
                    return <ProfileContent
                         user={userProfile}
                         cities={cities}
                         provinces={provinces}
                         loadUserProfile={loadUserProfile}
                    />;
               case 'orders':
                    return <OrdersContent />;
               case 'addresses':
                    return <AddressesContent
                         addressList={userAddresses}
                         setAddress={setUserAddresses}
                         cityList={cities}
                         provinceList={provinces}
                    />;
               case 'wishlist':
                    return <WishlistContent />;
               case 'payment':
                    return <PaymentContent />;
          }
     };

     return (
          <>
               <HeaderComponent />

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

               <div className="min-h-screen">

                    <header className="container mx-auto px-4 lg:px-8 py-4">
                         <div className="mx-auto flex items-center justify-between">
                              <h1 className="text-2xl font-inter-bold text-gray-900">My Account</h1>
                              <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                                   <BreadcrumbsComponent list={[{ label: 'My Account' }]} />
                              </button>
                         </div>
                    </header>

                    <div className="container mx-auto px-4 lg:px-8 py-4">
                         {isError && <p className="font-inter-regular text-[14px] inline-flex items-center gap-2 text-red-500"><IoMdInformationCircleOutline />{response}</p>}
                    </div>

                    <div className="container mx-auto px-4 lg:px-8 text-end pb-2">
                         <p className="font-inter-regular text-[13px] mt-2 text-gray-700 underline">Member since at {new Date(String(user?.createdAt)).toLocaleString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                              hour12: true
                         })}</p>
                    </div>

                    <div className="container mx-auto px-4 lg:px-8 py-4">
                         <div className="flex gap-6">

                              <aside className="w-60 hidden lg:block flex-shrink-0">

                                   <div>


                                        {isLoading &&
                                             <>
                                                  <div className="flex animate-pulse items-center space-x-2">
                                                       <div className="h-14 w-14 shrink-0 rounded-full bg-gray-200"></div>
                                                       <div className="flex flex-1 flex-col space-y-2 py-1">
                                                            <div className="h-4 w-3/4 rounded bg-gray-200"></div>
                                                            <div className="h-4 rounded bg-gray-200"></div>
                                                       </div>
                                                  </div>
                                             </>
                                        }

                                        <div className="flex flex-col gap-3 pb-4 mb-4 border-b border-gray-200">

                                             <div className='font-inter-regular flex items-center gap-2'>

                                                  {!isLoading &&
                                                       <>
                                                            <img src={UserLogo} className='w-11 h-11 rounded-full' />
                                                            <div style={{ lineHeight: '19px' }}>
                                                                 <h4 className='text-start text-[14px]'>{userProfile?.firstName} {userProfile?.lastName} </h4>
                                                                 <p className='text-[13px] text-gray-500'>{userProfile?.email}</p>
                                                            </div>
                                                       </>
                                                  }

                                             </div>
                                        </div>

                                        <nav className="space-y-1">
                                             {navigationItems.map((item) => {
                                                  const Icon = item.icon;
                                                  const isActive = activeSection === item.id;
                                                  return (
                                                       <button
                                                            key={item.id}
                                                            onClick={() => setActiveSection(item.id)}
                                                            className={`w-full flex items-center cursor-pointer gap-3 px-3 py-3 rounded-lg transition-colors ${isActive
                                                                 ? 'bg-gray-50 text-black'
                                                                 : 'text-gray-500 hover:bg-gray-50'
                                                                 }`}
                                                       >
                                                            <Icon size={20} />
                                                            <span className="flex-1 text-left text-[14px] font-inter-medium">{item.label}</span>
                                                            {item.badge && (
                                                                 <span className="bg-[#181818] text-white text-xs font-inter-regular inline-block px-2 py-0.5  rounded-full">
                                                                      {item.badge}
                                                                 </span>
                                                            )}
                                                       </button>
                                                  );
                                             })}
                                        </nav>
                                   </div>
                              </aside>

                              <main className="flex-1">
                                   {renderContent()}
                              </main>

                              <div className="space-y-2">

                                   <div className="w-60 hidden lg:block">
                                        <div className="border border-[#e4e4e4] p-3 rounded-md">
                                             <h1 className="font-inter-medium">Hello world</h1>
                                             <p className="font-inter-regular text-[13px] text-gray-500">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam architecto iusto rem veritatis nesciunt, nemo nobis fugiat aliquid ipsam facilis excepturi, placeat nostrum aperiam unde.</p>
                                             <button className="bg-[#181818] text-white font-inter-regular w-full mt-2 py-2 rounded-md text-[13px]">EXPLORE</button>
                                        </div>
                                   </div>

                                   <div className="w-60 hidden lg:block">
                                        <div className="border border-[#e4e4e4] p-3 rounded-md">
                                             <h1 className="font-inter-medium">Hello world</h1>
                                             <p className="font-inter-regular text-[13px] text-gray-500">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam architecto iusto rem veritatis nesciunt, nemo nobis fugiat aliquid ipsam facilis excepturi, placeat nostrum aperiam unde.</p>
                                             <button className="bg-[#181818] text-white font-inter-regular w-full mt-2 py-2 rounded-md text-[13px]">EXPLORE</button>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>

               <FooterComponent />
          </>
     );
}

export default ProfileView;
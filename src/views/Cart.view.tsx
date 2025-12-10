import React from "react";
import HeaderComponent from "../components/Header.component";
// import { useUser } from "../context/UserContext";
// import { useNavigate } from "react-router-dom";
// import LoadingView from "./Loading.view";

const CartView: React.FC = () => {

     // const { userId } = useUser();
     // const navigate = useNavigate();

     // const [isLoading, setIsLoading] = React.useState<boolean>(false);

     // React.useEffect(() => {

     //      setIsLoading(true);

     //      if (!userId) navigate("/");

     //      const fetchCartItems = async (): Promise<void> => {
     //           await fetch(`/api/users/cart/get-cart-items/${userId}`)
     //                .then(response => {
     //                     if (response.ok) return response.json();
     //                     else throw new Error('Cannot fetch cart items');
     //                })
     //                .then(data => console.log(data))
     //                .catch(error => console.error(error))
     //                .finally(() => setIsLoading(false));
     //      }

     //      fetchCartItems();

     // }, [userId, navigate]);

     // if (isLoading) return <LoadingView />

     return (
          <>
               <HeaderComponent />

               <div className="container hidden lg:block mx-auto px-4 sm:px-6 lg:px-8 py-10">

                    <h1 className="text-xl font-inter-medium">Shopping cart</h1>
                    <p className="text-sm text-gray-600">Take a moment to review products in your cart.</p>

                    <div className="grid lg:grid-cols-12 gap-4 py-10">
                         <div className="lg:col-span-9 gap-2 flex flex-col">

                              <div className="grid lg:grid-cols-2 gap-2">

                                   <div className="border p-3 border-gray-200 rounded-lg">
                                        <div className="flex items-start gap-3">
                                             <div className="animate-pulse w-40 h-30 bg-gray-100 rounded-md" />
                                             <div className="w-full">
                                                  <div className="animate-pulse w-3/4 h-4 bg-gray-100 rounded-md mb-2" />
                                                  <div className="animate-pulse w-1/2 h-4 bg-gray-100 rounded-md mb-2" />
                                                  <div className="animate-pulse w-1/4 h-4 bg-gray-100 rounded-md" />
                                                  <div className="w-full mt-6.5">
                                                       <div className="flex justify-between">
                                                            <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                            <div className="ml-3 animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>

                                   <div className="border p-3 border-gray-200 rounded-lg">
                                        <div className="flex items-start gap-3">
                                             <div className="animate-pulse w-40 h-30 bg-gray-100 rounded-md" />
                                             <div className="w-full">
                                                  <div className="animate-pulse w-3/4 h-4 bg-gray-100 rounded-md mb-2" />
                                                  <div className="animate-pulse w-1/2 h-4 bg-gray-100 rounded-md mb-2" />
                                                  <div className="animate-pulse w-1/4 h-4 bg-gray-100 rounded-md" />
                                                  <div className="w-full mt-6.5">
                                                       <div className="flex justify-between">
                                                            <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                            <div className="ml-3 animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>

                                   <div className="border p-3 border-gray-200 rounded-lg">
                                        <div className="flex items-start gap-3">
                                             <div className="animate-pulse w-40 h-30 bg-gray-100 rounded-md" />
                                             <div className="w-full">
                                                  <div className="animate-pulse w-3/4 h-4 bg-gray-100 rounded-md mb-2" />
                                                  <div className="animate-pulse w-1/2 h-4 bg-gray-100 rounded-md mb-2" />
                                                  <div className="animate-pulse w-1/4 h-4 bg-gray-100 rounded-md" />
                                                  <div className="w-full mt-6.5">
                                                       <div className="flex justify-between">
                                                            <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                            <div className="ml-3 animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>

                              </div>

                         </div>

                         <div className="lg:col-span-3 border border-gray-200 p-5 rounded-lg relative min-h-[400px]">

                              <div className="mb-5">

                                   <div className="animate-pulse w-30 h-6 bg-gray-100" />
                                   <div className="animate-pulse w-full h-3 bg-gray-100 mt-5" />
                                   <div className="animate-pulse w-70 h-3 bg-gray-100 mt-2" />

                                   <div className="animate-pulse w-full h-10 mt-3 bg-gray-100 rounded-full" />

                                   <hr className="my-3 text-gray-200" />

                              </div>

                              <div className="flex flex-col gap-3">

                                   <div className="flex justify-between">
                                        <div className="animate-pulse w-40 h-7 bg-gray-100 rounded" />
                                        <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                   </div>

                                   <div className="flex justify-between">
                                        <div className="animate-pulse w-40 h-7 bg-gray-100 rounded" />
                                        <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                   </div>

                                   <div className="flex justify-between">
                                        <div className="animate-pulse w-40 h-7 bg-gray-100 rounded" />
                                        <div className="animate-pulse w-20 h-7 bg-gray-100 rounded" />
                                   </div>


                              </div>

                              <div className="absolute bottom-5 left-5 right-5 bg-gray-100 animate-pulse p-5 rounded-full" />

                              {/* <button className="absolute bottom-5 left-5 right-5 bg-[#212121] text-white py-3 rounded-full text-sm font-inter-medium">
                                   Proceed to Checkout
                              </button> */}

                         </div>

                    </div>
               </div>
          </>
     );
}

export default CartView;
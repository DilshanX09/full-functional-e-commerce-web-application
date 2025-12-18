import { CiCirclePlus } from "react-icons/ci";
import type { UserAddress } from "../../types/User.type";
import AddressModel from "../../models/Address.model";
import React from "react";
import AddressCardComponent from "../../components/AddressCard.component";
interface AddressesContentProps {
     addressList: UserAddress[],
     setAddress: React.Dispatch<React.SetStateAction<UserAddress[]>>,
     cityList?: { id: number, name: string }[],
     provinceList?: { id: number, name: string }[],
}

export const AddressesContent = ({ addressList, cityList, provinceList, setAddress }: AddressesContentProps) => {

     const [isModelOpen, setIsModelOpen] = React.useState<boolean>(false);
     const [isEditModelOpen, setIsEditModelOpen] = React
          .useState<{ isOpen: boolean, selectedAddress?: UserAddress }>({ isOpen: false });



     const editAddress = React.useCallback((addressId: number) => {
          setIsEditModelOpen(
               {
                    isOpen: true,
                    selectedAddress: addressList.find((address) => address.id === addressId)
               }
          );
     }, [addressList]);

     return (
          <div className="space-y-6">

               <div className="bg-white rounded-lg border border-gray-200 p-7">
                    <h2 className="text-xl font-inter-medium text-gray-900 mb-4">Saved Addresses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                         {addressList.length === 0 && (
                              <>
                                   <div className='animate-pulse w-[400px] h-[150px] bg-gray-100 rounded-md' />
                                   <div className='animate-pulse w-[400px] h-[150px] bg-gray-100 rounded-md' />
                                   <div className='animate-pulse w-[400px] h-[150px] bg-gray-100 rounded-md' />
                              </>
                         )}

                         {addressList.map((address, index) => (
                              <AddressCardComponent
                                   key={index}
                                   address={address}
                                   index={index}
                                   onEdit={(addressId) => editAddress(addressId)}
                              />
                         ))}

                         <button onClick={() => setIsModelOpen(true)}
                              className="border-2 border-dashed cursor-pointer border-gray-300 rounded-lg p-6 hover:border-blue-500 hover:bg-blue-50 transition-colors flex flex-col items-center justify-center gap-2 text-gray-600 hover:text-blue-600">
                              <CiCirclePlus className="text-3xl" />
                              <span className="font-inter-medium">Add new address</span>
                         </button>

                         <AddressModel
                              mode={"registerMode"}
                              setAddress={setAddress}
                              cityList={cityList}
                              provinceList={provinceList}
                              isOpen={isModelOpen}
                              onClose={() => setIsModelOpen(false)}
                         />

                         <AddressModel
                              mode={'editModel'}
                              setAddress={setAddress}
                              cityList={cityList}
                              selectedAddress={isEditModelOpen.selectedAddress}
                              provinceList={provinceList}
                              isOpen={isEditModelOpen.isOpen}
                              onClose={() => setIsEditModelOpen({ isOpen: false })}
                         />

                    </div>
               </div>
          </div>
     );
};   
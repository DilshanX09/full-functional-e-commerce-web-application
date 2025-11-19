/* eslint-disable @typescript-eslint/no-unused-vars */
import { CiCirclePlus } from "react-icons/ci";
import type { UserAddress } from "../../types/User.type";
import AddressModel from "../../models/Address.model";
import React from "react";
interface AddressesContentProps {
     addressList: UserAddress[],
     setAddress: React.Dispatch<React.SetStateAction<UserAddress[]>>,
     cityList?: { id: number, name: string }[],
     provinceList?: { id: number, name: string }[],
}

interface AddressCardProps {
     address: UserAddress,
     index: number,
     onEdit: (addressId: number) => void,
}

export const AddressesContent = ({ addressList, cityList, provinceList, setAddress }: AddressesContentProps) => {

     const [isModelOpen, setIsModelOpen] = React.useState<boolean>(false);
     const [isEditModelOpen, setIsEditModelOpen] = React
          .useState<{ isOpen: boolean, selectedAddress?: UserAddress }>({ isOpen: false });


     const AddressCardComponent = ({ address, index, onEdit }: AddressCardProps) => {
          return (
               <div key={index} className={`p-4 rounded-lg ${address.isPrimary ? 'border-2 border-black bg-gray-50' : 'border border-gray-200'}`}>

                    <div className="flex items-start justify-between mb-2">
                         {address.isPrimary ? (
                              <span className="px-2.5 py-1.5 bg-black text-white text-[13px] font-inter-regular rounded">Default</span>
                         ) : (
                              <span className="py-1.5 text-gray-700 text-[13px] font-inter-regular rounded">Address {index + 1}</span>
                         )}
                         <button className="text-gray-500 font-inter-regular hover:text-gray-700 underline cursor-pointer" onClick={() => onEdit(address.id)}>Edit</button>
                    </div>

                    <p className="font-inter-medium text-md text-gray-900 mt-3">{address.lineTwo ? address.lineTwo : address.lineOne}</p>
                    <p className="text-gray-600 font-inter-regular text-[14px] mt-2">{address.lineOne}<br />{address.cityName}, {address.provinceName} {address.postalCode}</p>
                    <p className="text-gray-600 font-inter-regular text-[14px] mt-2">Phone: {address.mobile}</p>
               </div>
          );
     }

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
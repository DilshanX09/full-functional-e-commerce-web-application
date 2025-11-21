import { IoSearchOutline } from "react-icons/io5";
import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";
import Table from "./admin-panel-component/Table.component";
import React from "react";
import RegisterBrandsModel from "../view-models/RegisterBrands.model";
import RegisterCategoriesModel from "../view-models/RegisterCategories.model";

const ProductMetaManagement: React.FC = () => {

     const [isOpenBrandModel, setIsOpenBrandModel] = React.useState<boolean>(false);
     const [isOpenCategoryModel, setIsOpenCategoryModel] = React.useState<boolean>(false);

     return (
          <div className="p-10">

               <div className="flex justify-between">
                    <div>
                         <h1 className="text-2xl font-inter-bold">Brand & Category Management</h1>
                         <p className="font-inter-regular text-gray-600 text-sm">Streamline your product setup by adding both brand and category here.</p>
                    </div>
                    <BreadcrumbsComponent list={[{ label: 'Product Management' }, { label: 'Brand & Category Management' }]} />
               </div>


               <div className="flex justify-end gap-3 mt-5 font-inter-regular">
                    <button onClick={() => setIsOpenBrandModel(true)} className="px-4 py-2.5 bg-gray-800 text-white text-[14px] rounded-md hover:bg-gray-900 transition-colors">Register Brand</button>
                    <button onClick={() => setIsOpenCategoryModel(true)} className="px-4 py-2.5 bg-gray-800 text-white text-[14px] rounded-md hover:bg-gray-900 transition-colors">Register Category</button>
               </div>

               <RegisterBrandsModel open={isOpenBrandModel} setOpen={setIsOpenBrandModel} />
               <RegisterCategoriesModel open={isOpenCategoryModel} setOpen={setIsOpenCategoryModel} />

               <div className="grid mt-5 gap-4">
                    <div className="col-span-2 border p-5 border-[#e4e4e4] rounded-lg">

                         <div className="flex justify-between">
                              <div>
                                   <h1 className="text-[16px] font-inter-medium uppercase">BRANDS TABLE</h1>
                                   <p className="font-inter-regular text-gray-500 text-sm">Manage your brands effectively</p>
                              </div>
                              <div className="mb-5 py-2 font-inter-regular gap-5 inline-flex">
                                   <select className="text-[14px] pr-4 border-b border-[#cfcdcd] outline-none">
                                        <option value="all">All Brands</option>
                                        <option value="active">Active Brands</option>
                                        <option value="inactive">Inactive Brands</option>
                                   </select>
                                   <div className="flex items-center border-b border-[#cfcdcd] pl-2 pb-1.5">
                                        <IoSearchOutline className="text-gray-500 mt-1" />
                                        <input type="text" placeholder="Search brands..." className="ml-2 px-2 py-1 text-[14px] outline-none" />
                                   </div>
                              </div>
                         </div>
                         <Table
                              headerList={[{ name: 'ID' }, { name: 'Brand Name' }, { name: 'Description' }, { name: 'Website' }]}
                              bodyList={
                                   [
                                        { ID: 'U162631', 'Brand Name': 'RCF', 'Description': 'High-quality audio equipment', 'Website': 'https://www.rcf.it' },
                                        { ID: 'U656513', 'Brand Name': 'Yamaha', 'Description': 'Renowned musical instruments', 'Website': 'https://www.yamaha.com' },
                                        { ID: 'U162633', 'Brand Name': 'Bose', 'Description': 'Premium sound systems', 'Website': 'https://www.bose.com' },
                                        { ID: 'U162634', 'Brand Name': 'JBL', 'Description': 'Innovative audio solutions', 'Website': 'https://www.jbl.com' }
                                   ]
                              }
                              actionButtons={
                                   {
                                        editBtn: <button className="underline text-sm">Edit</button>,
                                        deleteBtn: <button className="underline text-red-500 text-sm">Delete</button>
                                   }
                              }
                         />
                    </div>

                    <div className="col-span-2 border p-5 border-[#e4e4e4] rounded-lg">

                         <div className="flex justify-between">
                              <div>
                                   <h1 className="text-[16px] font-inter-medium uppercase">CATEGORIES TABLE</h1>
                                   <p className="font-inter-regular text-gray-500 text-sm">Manage your categories effectively</p>
                              </div>
                              <div className="mb-5 py-2 font-inter-regular gap-5 inline-flex">
                                   <select className="text-[14px] pr-4 border-b border-[#cfcdcd] outline-none">
                                        <option value="all">All Categories</option>
                                        <option value="active">Active Categories</option>
                                        <option value="inactive">Inactive Categories</option>
                                   </select>
                                   <div className="flex items-center border-b border-[#cfcdcd] pl-2 pb-1.5">
                                        <IoSearchOutline className="text-gray-500 mt-1" />
                                        <input type="text" placeholder="Search categories..." className="ml-2 px-2 py-1 text-[14px] outline-none" />
                                   </div>
                              </div>
                         </div>

                         <Table
                              headerList={[{ name: 'ID' }, { name: 'Category Name' }, { name: 'Description' }, { name: 'Status' }]}
                              bodyList={
                                   [
                                        { ID: 'U162631', 'Category Name': 'Mixers', 'Description': 'High-quality audio equipment', 'Status': 'Active' },
                                        { ID: 'U656513', 'Category Name': 'Speackers', 'Description': 'Renowned musical instruments', 'Status': 'Active' },
                                        { ID: 'U162633', 'Category Name': 'Moniters', 'Description': 'Premium sound systems', 'Status': 'Inactive' },
                                        { ID: 'U162634', 'Category Name': 'Headphones', 'Description': 'Innovative audio solutions', 'Status': 'Active' }
                                   ]
                              }
                              actionButtons={
                                   {
                                        editBtn: <button className="underline text-sm">Edit</button>,
                                        deleteBtn: <button className="underline text-red-500 text-sm">Delete</button>
                                   }
                              }
                         />
                    </div>
               </div>

          </div >
     )
}
export default ProductMetaManagement;   
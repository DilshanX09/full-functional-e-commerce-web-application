import { IoSearchOutline } from "react-icons/io5";
import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";
import Table from "./admin-panel-component/Table.component";
import React from "react";
import RegisterBrandsModel from "../view-models/RegisterBrands.model";
import RegisterCategoriesModel from "../view-models/RegisterCategories.model";
import type { Brand, Category } from "../../../types/MetaInformation.type";

type TableHeaderComponentProps = {
     title: string,
     subDescription: string,
     list?: { id: number, value: string }[],
     suffix: string,
     handleSort?: (e: React.ChangeEvent<HTMLSelectElement>) => void,
     search?: (e: React.ChangeEvent<HTMLInputElement>) => void,
}

const TableHeaderComponent: React.FC<TableHeaderComponentProps> = ({ title, subDescription, list, suffix, handleSort, search }) => {
     return (
          <div className="flex justify-between px-4 pt-4">
               <div>
                    <h1 className="text-[14px] font-inter-medium uppercase">{title}</h1>
                    <p className="font-inter-regular text-gray-500 text-sm">{subDescription}</p>
               </div>
               <div className="mb-5 py-2 font-inter-regular gap-5 inline-flex">
                    {list && (
                         <select className="text-[14px] pr-4 border-b border-[#cfcdcd] outline-none" onChange={handleSort}>
                              {list?.map((item) => (
                                   <option key={item.id} value={item.value}>{item.value}</option>
                              ))}
                         </select>
                    )}
                    <div className="flex items-center border-b border-[#cfcdcd] pl-2 pb-1.5">
                         <IoSearchOutline className="text-gray-500 mt-1" />
                         <input type="text" onChange={search} placeholder={`Search ${suffix.toLowerCase()}...`} className="ml-2 px-2 py-1 text-[14px] outline-none" />
                    </div>
               </div>
          </div >
     );
}

interface DashboardScreenProps {
     brandList?: Brand[] | undefined;
     categoryList?: Category[] | undefined;
     fetchMetaData: () => void;
}
const ProductMetaManagement: React.FC<DashboardScreenProps> = ({ brandList, categoryList, fetchMetaData }) => {

     const [isOpenBrandModel, setIsOpenBrandModel] = React.useState<boolean>(false);
     const [isOpenCategoryModel, setIsOpenCategoryModel] = React.useState<boolean>(false);

     const [filteredBrandList, setFilteredBrandList] = React.useState<Brand[]>(brandList || []);
     const [filteredCategoryList, setFilteredCategoryList] = React.useState<Category[]>(categoryList || []);

     React.useEffect(() => {
          setFilteredBrandList(brandList || []);
          setFilteredCategoryList(categoryList || []);
     }, [brandList, categoryList]);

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

               <RegisterBrandsModel fetchMetaData={fetchMetaData} open={isOpenBrandModel} setOpen={setIsOpenBrandModel} />
               <RegisterCategoriesModel fetchMetaData={fetchMetaData} open={isOpenCategoryModel} setOpen={setIsOpenCategoryModel} />

               <div className="grid grid-cols-2 mt-5 gap-10">
                    <div className="border border-[#e4e4e4] rounded-tl-xl rounded-xl">

                         <TableHeaderComponent
                              title="BRANDS TABLE"
                              subDescription="Manage your brands effectively"
                              suffix="Brands"
                              search={(e) => {
                                   const keyword = e.target.value?.trim().toLowerCase();
                                   if (keyword === '') {
                                        setFilteredBrandList(brandList || []);
                                   } else {
                                        const filteredList = brandList?.filter((item) => item.name.toLowerCase().includes(keyword))
                                        setFilteredBrandList(filteredList || []);
                                   }
                              }}
                         />
                         <Table
                              headerList={[
                                   { name: 'id' },
                                   { name: 'name' },
                                   { name: 'description' },
                                   { name: 'website' }
                              ]}
                              bodyList={filteredBrandList ?? []}
                              actionButtons={{ editBtn: true, deleteBtn: true }}
                         />
                    </div>

                    <div className="border border-[#e4e4e4] rounded-tl-xl rounded-xl">

                         <TableHeaderComponent
                              title="CATEGORIES TABLE"
                              subDescription="Manage your categories effectively"
                              list={[
                                   { id: 1, value: 'Sort by category' },
                                   { id: 2, value: 'Active' },
                                   { id: 3, value: 'Inactive' }
                              ]}
                              handleSort={(e) => {
                                   const sortBy = e.target.value;
                                   if (sortBy === 'Active') {
                                        const activeCategories = categoryList?.filter((item) => item.status.id === 1);
                                        setFilteredCategoryList(activeCategories || []);
                                   } else if (sortBy === 'Inactive') {
                                        const inactiveCategories = categoryList?.filter((item) => item.status.id === 2);
                                        setFilteredCategoryList(inactiveCategories || []);
                                   } else {
                                        setFilteredCategoryList(categoryList || []);
                                   }
                              }}
                              suffix="Categories"
                              search={(e) => {
                                   const keyword = e.target.value?.trim().toLowerCase();
                                   if (keyword === '') {
                                        setFilteredCategoryList(categoryList || []);
                                   } else {
                                        const filteredList = categoryList?.filter((item) => item.name.toLowerCase().includes(keyword))
                                        setFilteredCategoryList(filteredList || []);
                                   }
                              }}
                         />
                         <Table
                              headerList={[
                                   { name: 'id' },
                                   { name: 'name' },
                                   { name: 'description' },
                                   { name: 'status' }
                              ]}
                              bodyList={filteredCategoryList ?? []}
                              actionButtons={{ editBtn: true, deleteBtn: true }}
                         />
                    </div>
               </div>
          </div>
     )
}
export default ProductMetaManagement;
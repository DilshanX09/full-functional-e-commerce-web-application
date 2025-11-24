/* eslint-disable @typescript-eslint/no-unused-vars */
import { IoCloseSharp } from "react-icons/io5";
import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";

import { SimpleEditor, type EditorContentData } from '../../../../@/components/tiptap-templates/simple/simple-editor';
import { useState } from "react";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { FiPlus } from "react-icons/fi";
import type { Brand, Category, Condition } from "../../../types/MetaInformation.type";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductRegistrationSchema } from "../../../validation/schema";
import type z from "zod";
import ResponseCardComponent from "../../../components/ResponseCard.component";

interface MetaInformationTypes {
     brandList?: Brand[];
     categoryList?: Category[];
     conditionList?: Condition[];
}

interface PreviewItems {
     categoryName?: string;
     brandName?: string;
     conditionValue?: string;
     title?: string;
     model?: string;
     warrantyPeriod?: string;
     quantity?: string;
     sku?: string;
     price?: string;

}

const ProductsRegistrationScreen: React.FC<MetaInformationTypes> = ({ brandList, categoryList, conditionList }) => {

     const [editorContent, setEditorContent] = useState<string>(" ");
     const [editorContentIsEmpty, setEditorContentIsEmpty] = useState<boolean>(true);
     const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);

     const [editorError, setEditorError] = useState<string | null>(null);
     const [filesError, setFilesError] = useState<string | null>(null);

     const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

     const [previewItemsList, setPreviewItemsList] = useState<PreviewItems>();

     const { register, handleSubmit, control, setValue, formState: { errors } } = useForm({
          resolver: zodResolver(ProductRegistrationSchema),
          mode: 'onTouched',
          defaultValues: {
               confirm: false
          }
     })

     const registerProduct = (data: z.infer<typeof ProductRegistrationSchema>) => {
          console.log(data);
     }

     const handleFormSubmit = (e: React.FormEvent) => {
          e.preventDefault();

          if (editorContentIsEmpty) setEditorError("Product specifications cannot be empty");
          if (selectedFiles.length === 0) setFilesError("At least one product image is required");

          else {
               setFilesError(null);
               setEditorError(null);
               setEditorContentIsEmpty(false);
          }

          handleSubmit((data) => registerProduct(data))(e);
     }

     const handleContentChange = (contentData: EditorContentData) => {

          setEditorContentIsEmpty(contentData.isEmpty);
          setEditorContent(contentData.html);
     }

     const handleSelectedFiles = (files: FileList | null) => {
          if (files) {
               setFilesError(null);
               const newFiles = Array.from(files);
               setSelectedFiles(prev => {
                    const combined = [...prev, ...newFiles];
                    return combined.slice(0, 4);
               });
          }
     }

     const MetaDataContent = ({ categoryList, brandList, conditionList }: MetaInformationTypes) => {
          return (
               <div className="flex items-center gap-4 font-inter-regular text-[13px] mb-2">
                    <div className="bg-gray-50 p-3 rounded-md">
                         <select
                              {...register('categoryId', { valueAsNumber: true })}
                              className="pr-4 outline-none"
                              onChange={(e) => {
                                   const selectedValue = Number(e.target.value);
                                   setValue('categoryId', selectedValue);
                                   const value = categoryList?.find(item => item.id === selectedValue)?.name
                                   setPreviewItemsList(prev => ({ ...prev, categoryName: value }));
                              }}
                         >
                              <option value={0}>Choose category</option>
                              {categoryList?.map((category) => (
                                   <option key={category.id} value={category.id}>{category.name}</option>
                              ))}
                         </select>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-md">
                         <select {...register('brandId', { valueAsNumber: true })} className="pr-4 outline-none"
                              onChange={(e) => {
                                   const selectedValue = Number(e.target.value);
                                   setValue('brandId', selectedValue);
                                   const value = brandList?.find(item => item.id === selectedValue)?.name;
                                   setPreviewItemsList(prev => ({ ...prev, brandName: value }));
                              }}
                         >
                              <option value={0}>Choose brand</option>
                              {brandList?.map((brand) => (
                                   <option key={brand.id} value={brand.id}>{brand.name}</option>
                              ))}
                         </select>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-md">
                         <select
                              {...register('conditionId', { valueAsNumber: true })}
                              className="pr-4 outline-none"
                              onChange={(e) => {
                                   const selectedValue = Number(e.target.value);
                                   setValue('conditionId', selectedValue);
                                   const value = conditionList?.find(item => item.id === selectedValue)?.value
                                   setPreviewItemsList(prev => ({ ...prev, conditionValue: value }));
                              }}
                         >
                              <option value={0}>Choose condition</option>
                              {conditionList?.map((condition) => (
                                   <option key={condition.id} value={condition.id}>{condition.value}</option>
                              ))}
                         </select>
                    </div>
               </div>
          );
     }

     type SelectedProductImageComponentProps = {
          url: string,
          onClose: () => void
     }

     const SelectedProductImageComponent = ({ url, onClose }: SelectedProductImageComponentProps) => {
          return (
               <>
                    <div className="w-[200px] h-[200px] border border-[#e4e4e4] rounded-lg relative">
                         <IoCloseSharp className="text-3xl absolute top-[-10px] right-[-10px] bg-[#212121] p-2 rounded-full text-white cursor-pointer" onClick={onClose} />
                         <img src={url} className="object-contain w-full h-full p-4" />
                    </div>
               </>
          );
     }

     return (

          <div className="p-10 relative" onSubmit={handleFormSubmit}>

               <div className="flex justify-between">
                    <div>
                         <h1 className="text-2xl font-inter-bold">Product Registration</h1>
                         <p className="font-inter-regular text-gray-600 text-sm">Product Management Section</p>
                    </div>
                    <BreadcrumbsComponent list={[{ label: 'Product Registration' }]} />
               </div>

               <div className="grid grid-cols-2 my-10">
                    <div className="col-span-1">

                         {selectedFiles && selectedFiles.length !== 0 && <span className="text-sm">Selected Images {selectedFiles.length}</span>}

                         <div className={`flex gap-4 items-center mb-3 flex-wrap ${selectedFiles && selectedFiles.length > 0 && 'my-5'}`}>

                              {selectedFiles.map((file, index) => (
                                   <SelectedProductImageComponent key={index} url={URL.createObjectURL(file)} onClose={() => {
                                        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
                                   }} />
                              ))}

                              {selectedFiles && selectedFiles.length < 4 &&
                                   <>
                                        <label htmlFor="file-chooser" className="cursor-pointer">
                                             <div className="w-[200px] h-[200px] flex justify-center hover:shadow-lg items-center rounded-lg border-1 border-dashed border-[#ccc9c9]">
                                                  <FiPlus className="text-4xl" />
                                             </div>
                                        </label>
                                        <input type="file" id="file-chooser" hidden multiple onChange={(e) => { handleSelectedFiles(e.target.files) }} />
                                   </>
                              }
                         </div>

                         {filesError != null && <ResponseCardComponent isError={true} message={filesError} />}

                         <div>

                              <p className="font-inter-regular uppercase text-sm my-4">Product preview</p>

                              {previewItemsList?.categoryName && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.categoryName}</p>}
                              {previewItemsList?.brandName && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.brandName}</p>}
                              {previewItemsList?.conditionValue && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.conditionValue}</p>}

                              <div className="my-3">
                                   {previewItemsList?.title && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.title}</p>}
                                   {previewItemsList?.model && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.model}</p>}
                                   {previewItemsList?.warrantyPeriod && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.warrantyPeriod}</p>}
                              </div>

                              <div className="my-3">
                                   {previewItemsList?.quantity && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.quantity}</p>}
                                   {previewItemsList?.sku && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">{previewItemsList.sku}</p>}
                                   {previewItemsList?.price && <p className="bg-gray-100 mr-4 text-sm inline-flex px-3.5 py-1 rounded-md">LKR {previewItemsList.price}</p>}
                              </div>

                              {editorContent != " " && (
                                   <div className="mt-5 p-3">
                                        <p className="font-inter-regular uppercase text-sm my-4">Product preview</p>
                                        <div dangerouslySetInnerHTML={{ __html: editorContent }} className="__html_content" />
                                   </div>
                              )}
                         </div>
                    </div>

                    <div className="flex justify-start px-20 items-start">

                         <div>

                              <MetaDataContent brandList={brandList} categoryList={categoryList} conditionList={conditionList} />

                              {(errors?.brandId || errors?.categoryId || errors?.conditionId) && (
                                   <div className="flex flex-col gap-1 my-4">
                                        {errors?.brandId && <ResponseCardComponent isError={true} message={errors.brandId.message} />}
                                        {errors?.categoryId && <ResponseCardComponent isError={true} message={errors.categoryId.message} />}
                                        {errors?.conditionId && <ResponseCardComponent isError={true} message={errors.conditionId.message} />}
                                   </div>
                              )}

                              <div className="font-inter-regular text-[13px] my-3">
                                   <input {...register('title')} className="p-3 w-full bg-gray-50 rounded-md outline-none" onChange={(e) => setPreviewItemsList(prev => ({ ...prev, title: e.target.value }))} placeholder="Product title" />
                              </div>

                              {errors?.title && <ResponseCardComponent isError={true} message={errors.title.message} />}

                              <div className="flex flex-col items-start gap-3 font-inter-regular my-4">
                                   <p className="text-sm">
                                        Open the text editor to add comprehensive product information. Write descriptions, specifications, and details with full formatting capabilities for admins.
                                   </p>
                                   <div className="flex gap-4">
                                        <button
                                             onClick={() => setIsEditorOpen(true)}
                                             className="bg-[#212121] text-white text-sm px-3 py-2 rounded-full">
                                             Open Editor
                                        </button>
                                        {editorContentIsEmpty && <ResponseCardComponent isError={editorContentIsEmpty} message={editorError || ""} />}
                                   </div>
                              </div>

                              <div className="flex items-center gap-4 font-inter-regular text-[13px] mb-2.5">
                                   <input {...register('model')} onChange={(e) => setPreviewItemsList(prev => ({ ...prev, model: e.target.value }))} className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="Model" />
                                   <input {...register('warrantyPeriod')} onChange={(e) => setPreviewItemsList(prev => ({ ...prev, warrantyPeriod: e.target.value }))} className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="Warranty period" />
                              </div>

                              <div className="flex flex-col gap-1">
                                   {errors?.model && <ResponseCardComponent isError={true} message={errors.model.message} />}
                                   {errors?.warrantyPeriod && <ResponseCardComponent isError={true} message={errors.warrantyPeriod.message} />}
                              </div>

                              <div className="flex items-center gap-4 font-inter-regular text-[13px] my-2.5">
                                   <input {...register('quantity')} onChange={(e) => setPreviewItemsList(prev => ({ ...prev, quantity: e.target.value }))} className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="Quantity" type="number" />
                                   <input {...register('sku')} onChange={(e) => setPreviewItemsList(prev => ({ ...prev, sku: e.target.value }))} className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="SKU" />
                                   <input {...register('price')} onChange={(e) => setPreviewItemsList(prev => ({ ...prev, price: e.target.value }))} className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="Price" />
                              </div>

                              <div className="flex flex-col gap-1 my-4">
                                   {errors?.quantity && <ResponseCardComponent isError={true} message={errors.quantity.message} />}
                                   {errors?.sku && <ResponseCardComponent isError={true} message={errors.sku.message} />}
                                   {errors?.price && <ResponseCardComponent isError={true} message={errors.price.message} />}
                              </div>

                              <div className="bg-red-100 px-3 py-3 rounded-md font-inter-regular">
                                   <h1 className="text-sm text-red-500 inline-flex items-center gap-2 mb-1"><IoMdInformationCircleOutline />Warning</h1>
                                   <p className="text-xs text-red-400">I confirm that all product information entered has been carefully reviewed, verified for accuracy, and is complete to the best of my knowledge before proceeding with the product registration process.</p>
                              </div>

                              <Controller
                                   name="confirm"
                                   control={control}
                                   render={({ field }) => (
                                        <div className="flex items-center gap-3 pt-5 pb-2.5">
                                             <div
                                                  className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${field.value ? 'bg-[#181818]' : 'bg-gray-300'}`}
                                                  {...register('confirm')}
                                                  onClick={() => field.onChange(!field.value)}
                                             >
                                                  <div
                                                       className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${field.value ? 'translate-x-4' : ''}`}
                                                  />
                                             </div>
                                             <span className="mr-3 text-black font-inter-regular text-sm">I confirm that the added information has been reviewed and verified before registering</span>
                                        </div>
                                   )}
                              />

                              {errors?.confirm && <ResponseCardComponent isError={true} message={errors.confirm.message} />}

                              <div className="pt-2.5">
                                   <button onClick={handleFormSubmit} className=" px-4 bg-[#181818] text-xs text-white font-inter-medium py-3 rounded-[7px] hover:bg-[#2a2a2a] transition-colors mb-6">REGISTER PRODUCT</button>
                              </div>

                         </div>

                    </div>
               </div>

               {isEditorOpen &&
                    <div className="w-[100%] h-[100%] bg-white fixed top-0 z-100 left-0 right-0">
                         <SimpleEditor onContentChange={handleContentChange} initialContent={editorContent} />
                         <IoCloseSharp onClick={() => setIsEditorOpen(false)} className="text-2xl absolute top-3 right-5 z-100 cursor-pointer" />
                    </div>
               }



          </div >
     )
}

export default ProductsRegistrationScreen;
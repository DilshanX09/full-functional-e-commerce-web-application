/* eslint-disable @typescript-eslint/no-unused-vars */
import { IoCloseSharp } from "react-icons/io5";
import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";

import { SimpleEditor, type EditorContentData } from '../../../../@/components/tiptap-templates/simple/simple-editor';
import { useState } from "react";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { FiPlus } from "react-icons/fi";

const ProductsRegistrationScreen: React.FC = () => {

     const [editorContent, setEditorContent] = useState<string>("")
     const [Isagree, setIsAgree] = useState<boolean>(false);
     const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);

     const [selectedFiles, setSelectedFiles] = useState<FileList[] | null>([]);

     const [productTitle, setProductTitle] = useState<string>("");


     const handleContentChange = (contentData: EditorContentData) => {
          setEditorContent(contentData.html)
     }

     type MetaDataContentProps = {
          categoryList?: { id: number, value: string }[],
          brandList?: { id: number, value: string }[],
          conditionList?: { id: number, value: string }[]
     }

     const handleSelectedFiles = (files: FileList | null) => {
          if (files && files.length > 0) {
               setSelectedFiles(prev => {
                    const combinedFiles = prev ? [...prev] : [];
                    for (let i = 0; i < files.length; i++) {
                         if (combinedFiles.length < 4) {
                              combinedFiles.push(files);
                         } else {
                              break;
                         }
                    }
                    return combinedFiles;
               });
          }
     }

     const MetaDataContent = ({ categoryList, brandList, conditionList }: MetaDataContentProps) => {
          return (
               <div className="flex items-center gap-4 font-inter-regular text-[13px] mb-5">
                    <div className="bg-gray-50 p-3 rounded-md">
                         <select className="pr-4 outline-none">
                              <option value={0}>Choose Product Category</option>
                              {categoryList?.map((category) => (
                                   <option key={category.id} value={category.id}>{category.value}</option>
                              ))}
                         </select>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-md">
                         <select className="pr-4 outline-none">
                              <option value={0}>Choose Product Brand</option>
                              {brandList?.map((brand) => (
                                   <option key={brand.id} value={brand.id}>{brand.value}</option>
                              ))}
                         </select>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-md">
                         <select className="pr-4 outline-none">
                              <option value={0}>Choose Product Condition</option>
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
                         <IoCloseSharp className="text-xl absolute top-3 right-3 cursor-pointer" onClick={onClose} />
                         <img src={url} className="object-contain w-full h-full p-4" />
                    </div>
               </>
          );
     }

     return (

          <div className="p-10 relative">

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

                         <div className={`flex gap-2 items-center flex-wrap ${selectedFiles && selectedFiles.length > 0 && 'my-5'}`}>

                              {selectedFiles && selectedFiles.map((fileList, index) => (
                                   <SelectedProductImageComponent key={index} url={URL.createObjectURL(fileList[index])} onClose={() => {
                                        setSelectedFiles(prev => prev?.filter((_, i) => i !== index) || null);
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

                         <div>

                              {productTitle && <p className="font-inter-medium my-5">{productTitle}</p>}

                              {editorContent && (
                                   <div className="mt-5 p-3">
                                        <h1 className="font-inter-regular text-sm mb-2 uppercase">Product Specifications</h1>
                                        <div dangerouslySetInnerHTML={{ __html: editorContent }} className="__html_content" />
                                   </div>
                              )}
                         </div>
                    </div>

                    <div className="flex justify-start px-20 items-start">

                         <div>

                              <MetaDataContent />

                              <div className="font-inter-regular text-[13px]">
                                   <input className="p-3 w-full bg-gray-50 rounded-md outline-none" onChange={(e) => { setProductTitle(e.target.value) }} placeholder="Product title" />
                              </div>

                              <div className="flex flex-col items-start gap-3 font-inter-regular my-4">
                                   <p className="text-sm">
                                        Open the text editor to add comprehensive product information. Write descriptions, specifications, and details with full formatting capabilities for admins.
                                   </p>
                                   <button
                                        onClick={() => setIsEditorOpen(true)}
                                        className="bg-[#212121] text-white text-sm px-3 py-2 rounded-full">
                                        Open Editor
                                   </button>
                              </div>

                              <div className="flex items-center gap-4 font-inter-regular text-[13px] mb-5">
                                   <div className="bg-gray-50 p-3 rounded-md">
                                        <select className="pr-4 outline-none">
                                             <option>Choose Product Warranty Period</option>
                                        </select>
                                   </div>
                                   <input className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="Quantity" />
                                   <input className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="SKU" />
                              </div>

                              <div className="flex items-center gap-4 font-inter-regular text-[13px] mb-5">
                                   <div>
                                        <input className="p-3 w-full bg-gray-50 rounded-md outline-none" placeholder="Price" />
                                   </div>
                              </div>

                              <div className="bg-red-100 px-3 py-3 rounded-md font-inter-regular">
                                   <h1 className="text-sm text-red-500 inline-flex items-center gap-2 mb-1"><IoMdInformationCircleOutline />Warning</h1>
                                   <p className="text-xs text-red-400">I confirm that all product information entered has been carefully reviewed, verified for accuracy, and is complete to the best of my knowledge before proceeding with the product registration process.</p>
                              </div>

                              <div className="flex items-center gap-3 py-5">
                                   <div
                                        className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${Isagree ? 'bg-[#181818]' : 'bg-gray-300'}`}
                                        onClick={() => setIsAgree(!Isagree)}
                                   >
                                        <div
                                             className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${Isagree ? 'translate-x-4' : ''}`}
                                        />
                                   </div>
                                   <span className="mr-3 text-black font-inter-regular text-sm">I confirm that the added information has been reviewed and verified before registering</span>
                              </div>

                              <div>
                                   <button className=" px-4 bg-[#181818] text-xs text-white font-inter-medium py-3 rounded-[7px] hover:bg-[#2a2a2a] transition-colors mb-6">REGISTER PRODUCT</button>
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
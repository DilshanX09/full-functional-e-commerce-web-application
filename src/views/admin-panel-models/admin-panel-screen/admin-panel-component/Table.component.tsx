/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Brand, Category } from "../../../../types/MetaInformation.type";
import { BsThreeDotsVertical } from "react-icons/bs";

interface TableProps {
     headerList: { name: string }[],
     bodyList: Brand[] | Category[] | [],
     actionButtons: {
          editBtn?: boolean,
          deleteBtn?: boolean,
     }
}

const Table: React.FC<TableProps> = ({ headerList, bodyList, actionButtons }) => {
     return (
          <div className="">
               <table className="min-w-full">
                    <thead>
                         <tr>
                              {headerList.map((item, index) => (
                                   <th key={index} className="px-6 py-4 border-b border-[#e4e4e4] text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider">{item.name}</th>
                              ))}
                              <th className="px-8 py-4 border-b border-[#e4e4e4] text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"></th>
                         </tr>

                    </thead>
                    <tbody>
                         {bodyList.map((row, rowIndex) => (
                              <tr key={rowIndex}>
                                   {headerList.map((header, colIndex) => (
                                        <td key={colIndex} className="px-6 border-b border-[#e4e4e4] text-gray-700 rounded-lg font-inter-regular ">
                                             {(() => {
                                                  const key = header.name as keyof (Brand | Category);
                                                  let value = (row as Brand | Category)[key];

                                                  if (typeof value === 'object' && value !== null) {
                                                       if ('value' in value) value = (value as any).value;
                                                       else if ('name' in value) value = (value as any).name;
                                                       else return <span className="text-gray-500">N/A</span>;
                                                  }

                                                  if (header.name === 'website') {
                                                       return <a href={String(value)} className="text-blue-500 underline">{value}</a>;
                                                  }

                                                  if (header.name === 'status') {
                                                       return (
                                                            <span className={`px-2 py-1 rounded-md text-xs ${value !== 'Active' ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>
                                                                 {value}
                                                            </span>
                                                       );
                                                  }

                                                  if (String(value).length === 0) {
                                                       return <span className="text-gray-500">..........</span>;
                                                  }

                                                  if (String(value).length > 30) {
                                                       return `${String(value).substring(0, 25)}...`;
                                                  }

                                                  return value;
                                             })()}
                                        </td>
                                   ))}
                                   <td className="px-8 py-4 whitespace-nowrap font-inter-regular border-b border-[#e4e4e4]">
                                        <div className="flex justify-center items-center gap-5">
                                             <BsThreeDotsVertical className="cursor-pointer" />
                                             {/* {actionButtons.editBtn && <button className="underline text-xl uppercase"><TbEditCircle /></button>}
                                             {actionButtons.deleteBtn && <button className="underline text-red-500 text-xl uppercase"><MdDeleteOutline /></button>} */}
                                        </div>
                                   </td>
                              </tr>
                         ))}

                         {bodyList.length === 0 && (
                              <tr>
                                   <td colSpan={5} className=" text-center py-7 text-gray-500 font-inter-regular">
                                        No data available.
                                   </td>
                              </tr>
                         )}
                    </tbody>
               </table>
          </div >
     )
}

export default Table;
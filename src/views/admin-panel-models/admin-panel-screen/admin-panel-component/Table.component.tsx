
interface TableProps {
     headerList: { name: string }[],
     bodyList: { [key: string]: React.ReactNode }[],
     actionButtons: {
          editBtn?: boolean,
          deleteBtn?: boolean,
     }
}

const Table: React.FC<TableProps> = ({ headerList, bodyList, actionButtons }) => {
     return (
          <div className='border border-[#e4e4e4]  rounded-lg '>
               <table className="min-w-full bg-white">
                    <thead>
                         <tr>
                              {headerList.map((item, index) => (
                                   <th key={index} className="px-6 py-2 border-b border-[#e4e4e4] text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider">{item.name}</th>
                              ))}
                              <th className="px-6 py-2 border-b border-[#e4e4e4] font-inter-regular text-gray-600 text-sm">ACTIONS</th>
                         </tr>
                              
                    </thead>
                    <tbody>
                         {bodyList.map((row, rowIndex) => (
                              <tr key={rowIndex} style={{ lineHeight: '8px' }}>
                                   {headerList.map((header, colIndex) => (
                                        <td key={colIndex} className="px-6 whitespace-nowrap font-inter-regular ">
                                             {
                                                  header.name === 'Website' ?
                                                       <a href={row[header.name] as string} className="text-blue-500 underline">{row[header.name]}</a>
                                                       : header.name === 'Status' ? (
                                                            <span className={`px-2 py-1 rounded-md text-sm ${row[header.name] === 'Active' ? 'bg-green-200 text-green-500' : 'bg-red-200 text-red-500'}`}>
                                                                 {row[header.name]}
                                                            </span>
                                                       ) : (
                                                            row[header.name]
                                                       )

                                             }
                                        </td>
                                   ))}
                                   <td className="px-8 py-4 whitespace-nowrap font-inter-regular ">
                                        <div className="flex justify-center items-center gap-3">
                                             {actionButtons.editBtn && <button className="underline text-sm uppercase">Edit</button>}
                                             <span className="text-gray-400">|</span>
                                             {actionButtons.deleteBtn && <button className="underline text-red-500 text-sm uppercase">Delete</button>}
                                        </div>
                                   </td>
                              </tr>
                         ))}
                    </tbody>
               </table>
          </div >
     )
}

export default Table;
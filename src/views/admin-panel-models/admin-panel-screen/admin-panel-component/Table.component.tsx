
interface TableProps {
     headerList: { name: string }[],
     bodyList: { [key: string]: React.ReactNode }[],
     actionButtons: {
          editBtn?: React.ReactNode,
          deleteBtn?: React.ReactNode,
     }
}

const Table = ({ headerList, bodyList, actionButtons }: TableProps) => {
     return (
          <div className='mt-2'>
               <table className="min-w-full bg-white">
                    <thead>
                         <tr>
                              {headerList.map((item, index) => (
                                   <th key={index} className="px-6 py-2 text-left text-sm font-inter-regular text-gray-600 uppercase tracking-wider"># {item.name}</th>
                              ))}
                              <th className="font-inter-regular text-gray-600 text-sm"># ACTIONS</th>
                         </tr>

                    </thead>
                    <tbody>
                         {bodyList.map((row, rowIndex) => (
                              <tr key={rowIndex} style={{ lineHeight: '12px' }}>
                                   {headerList.map((header, colIndex) => (
                                        <td key={colIndex} className="px-6 whitespace-nowrap border-b border-gray-200 font-inter-regular ">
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
                                   <td className="px-6 py-4 whitespace-nowrap border-b border-gray-200 font-inter-regular ">
                                        <div className="flex justify-center gap-3">
                                             {actionButtons.editBtn}
                                             {actionButtons.deleteBtn}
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
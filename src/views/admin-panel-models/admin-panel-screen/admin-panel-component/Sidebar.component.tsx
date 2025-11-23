import { CiBoxes } from "react-icons/ci";
import { LuLayoutDashboard } from "react-icons/lu";
import { TbUsers } from "react-icons/tb";
import Logo from '../../../../assets/images/Text-Logo.svg';
import { IoAddOutline, IoAnalyticsOutline, IoSettingsOutline } from "react-icons/io5";
import { MdKeyboardArrowRight } from "react-icons/md";
import { PiUsersFourLight } from "react-icons/pi";

type navigationItemsTypes = {
     name: string,
     icon: React.ElementType,
     current: boolean,
     subItems: string[]
}

const navigationItems: navigationItemsTypes[] = [
     { name: 'Dashboard', icon: LuLayoutDashboard, current: true, subItems: [] },
     { name: 'Users', icon: TbUsers, current: false, subItems: [] },
     { name: 'Products', icon: CiBoxes, current: false, subItems: ['Latest Products'] },
     { name: 'Analytics', icon: IoAnalyticsOutline, current: false, subItems: [] },
];

const managementItems: navigationItemsTypes[] = [
     { name: 'Products Management', icon: CiBoxes, current: false, subItems: ['Brand & Category Management', 'Products Registration', 'Manage Products'] },
     { name: 'Customer Management', icon: PiUsersFourLight, current: false, subItems: ['Manage Customer Status'] },
];

const previewItems: navigationItemsTypes[] = [
     { name: 'Settings', icon: IoSettingsOutline, current: false, subItems: [] },
];

interface SidebarProps {
     activeTab: string;
     setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

const SidebarComponent = ({ activeTab, setActiveTab }: SidebarProps) => {

     return (
          <>
               <aside className="fixed top-0 left-0 h-full font-inter-regular w-80  border-r border-[#e4e4e4] flex flex-col p-4 overflow-y-auto">

                    <div className="flex items-center mb-10 space-x-3">
                         <img src={Logo} alt="Logo" className="h-10 w-auto" />
                    </div>

                    <nav className="flex flex-col space-y-2">

                         <span className="text-gray-500 uppercase tracking-widest text-xs font-inter-medium mb-3 block">Navigation</span>

                         {navigationItems.map((item, index) => {
                              const Icon = item.icon;
                              const isActive = activeTab === item.name;
                              return (
                                   <details className="mb-2" key={index}>

                                        <summary className={`
                                             flex items-center justify-between w-full px-3 py-3 rounded-r-md ${isActive && 'border-l-4 border-black bg-gray-50 '} hover:bg-gray-100 transition-colors cursor-pointer
                                             `} onClick={() => { setActiveTab(item.name); }} >
                                             <div className="flex items-center space-x-2">
                                                  <Icon className="w-5 h-5" />
                                                  <span className="text-[15px]">{item.name}</span>
                                             </div>
                                             {item.subItems.length > 0 && <MdKeyboardArrowRight className="text-[20px] chev" />}
                                        </summary>

                                        {
                                             item.subItems.length > 0 && (
                                                  <div className="content px-1">
                                                       <ul className="flex flex-col space-y-1 mt-2">
                                                            {item.subItems.map((subItem, subIndex) => {
                                                                 const isSubActive = activeTab === subItem;
                                                                 return (
                                                                      <li key={subIndex} onClick={() => setActiveTab(subItem)}>
                                                                           <button className={`flex items-center w-full text-left px-3 py-2 hover:bg-gray-100 transition ${isSubActive ? 'bg-gray-100 rounded-r-md border-l-3 border-[#212121]' : ''}`}>
                                                                                <IoAddOutline />
                                                                                <span className="ml-3 text-[14px]">{subItem}</span>
                                                                           </button>
                                                                      </li>
                                                                 );
                                                            })}
                                                       </ul>
                                                  </div>
                                             )
                                        }

                                   </details>
                              );
                         })}


                         <span className="text-gray-500 uppercase mt-2 tracking-widest text-xs font-inter-medium mb-3 block">Management</span>


                         {managementItems.map((item, index) => {
                              const Icon = item.icon;
                              const isActive = activeTab === item.name;
                              return (
                                   <details className="mb-2" key={index}>

                                        <summary className={`
                                                   flex items-center justify-between w-full px-3 py-3 rounded-r-md ${isActive && 'border-l-4 border-black bg-gray-50 '} hover:bg-gray-100 transition-colors cursor-pointer
                                                   `} onClick={() => setActiveTab(item.name)}>
                                             <div className="flex items-center space-x-2">
                                                  <Icon className="w-5 h-5" />
                                                  <span className="text-[15px]">{item.name}</span>
                                             </div>
                                             {item.subItems.length > 0 && <MdKeyboardArrowRight className="text-[20px] chev" />}
                                        </summary>

                                        {item.subItems.length > 0 && (
                                             <div className="content px-1">
                                                  <ul className="flex flex-col space-y-1 mt-2">
                                                       {item.subItems.map((subItem, subIndex) => {
                                                            const isSubActive = activeTab === subItem;
                                                            return (
                                                                 <li key={subIndex} onClick={() => setActiveTab(subItem)}>
                                                                      <button className={`flex items-center w-full text-left px-3 py-2 hover:bg-gray-100 transition ${isSubActive ? 'bg-gray-100 rounded-r-md border-l-3 border-[#212121]' : ''}`}>
                                                                           <IoAddOutline />
                                                                           <span className="ml-3 text-[14px]">{subItem}</span>
                                                                      </button>
                                                                 </li>
                                                            );
                                                       })}
                                                  </ul>
                                             </div>
                                        )}

                                   </details>
                              );
                         })}


                         <span className="text-gray-500 mt-2 uppercase tracking-widest text-xs font-inter-medium mb-3 block">Preview</span>

                         {previewItems.map((item, index) => {
                              const Icon = item.icon;
                              return (
                                   <details className="mb-2" key={index}>

                                        <summary className={`
                                             flex items-center justify-between w-full px-3 py-3 rounded-r-md ${item.current && 'border-l-4 border-black bg-gray-50 '} hover:bg-gray-100 transition-colors cursor-pointer
                                             `}>
                                             <div className="flex items-center space-x-2">
                                                  <Icon className="w-5 h-5" />
                                                  <span className="text-[15px]">{item.name}</span>
                                             </div>
                                             {item.subItems.length > 0 && <MdKeyboardArrowRight className="text-[20px] chev" />}
                                        </summary>

                                        {item.subItems.length > 0 && (
                                             <div className="content px-1">
                                                  <ul className="flex flex-col space-y-1 mt-2">
                                                       {item.subItems.map((subItem, subIndex) => (
                                                            <li key={subIndex}>
                                                                 <button className="flex items-center w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 transition">
                                                                      <IoAddOutline />
                                                                      <span className="ml-3 text-[14px]">{subItem}</span>
                                                                 </button>
                                                            </li>
                                                       ))}
                                                  </ul>
                                             </div>
                                        )}

                                   </details>
                              )
                         })}

                    </nav>
               </aside >
          </>
     );
}

export default SidebarComponent;

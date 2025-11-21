import { PiUserSound, PiUsersThreeLight } from "react-icons/pi";
import UserTable from "./admin-panel-component/UserTable.component";
import { IoSearchOutline } from "react-icons/io5";
import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";
import { LiaUserSlashSolid } from "react-icons/lia";
import { FaUsersRays } from "react-icons/fa6";

interface UserKPICardProps {
     icon: React.ElementType;
     title: string;
     description: string;
     count: number;
     className?: string;
}

const KPICardsData: UserKPICardProps[] = [
     { title: "Total Customers", description: "Total number of customers registered on the platform.", count: 5000, icon: PiUsersThreeLight },
     { title: "Active Customers", description: "Total number of customers currently active on the platform.", count: 5000, icon: PiUserSound  },
     { title: "Inactive Customers", description: "Total number of customers currently inactive on the platform.", count: 12000, icon: LiaUserSlashSolid },
     { title: "Today Registrations", description: "Total number of customers registered today on the platform.", count: 5000, icon: FaUsersRays  },
];

const UserScreen: React.FC = () => {


     const UserKPICard = ({ icon: Icon, title, description, count, className }: UserKPICardProps) => {
          return (
               <div className={`border py-4 rounded-lg border-[#e4e4e4] flex justify-between gap-8 ${className}`}>
                    <Icon className="text-6xl ml-7 bg-[#212121] px-3 w-16 h-14 text-white rounded-md mt-2" />
                    <div className="pr-3">
                         <h1 className="font-inter-medium">{title}</h1>
                         <p className="text-[12px] font-inter-regular text-gray-400">{description}</p>
                         <p className="text-xl font-inter-bold pt-3">{count} +</p>
                    </div>
               </div>
          );
     }

     return (
          <>
               <div className="p-10">

                    <div className="flex justify-between">
                         <div>
                              <h1 className="text-2xl font-inter-bold">Recent Users</h1>
                              <p className="font-inter-regular text-gray-600 text-sm">Users overview and management</p>
                         </div>
                         <BreadcrumbsComponent list={[{ label: 'Users' }]} />
                    </div>

                    <div className="grid grid-cols-4 gap-4 mt-8">

                         {KPICardsData.map((card, index) => (
                              <UserKPICard
                                   key={index}
                                   title={card.title}
                                   description={card.description}
                                   count={card.count}
                                   icon={card.icon}
                              />
                         ))}

                    </div>

                    {/* Users Table add */}
                    <div className="col-span-4 row-span-4 mt-7 border p-5 rounded-lg border-[#e4e4e4]">
                         <div className="flex justify-between">
                              <div>
                                   <h1 className="text-[16px] font-inter-medium uppercase">Users Table</h1>
                                   <p className="font-inter-regular text-gray-500 text-sm">Manage your users effectively</p>
                              </div>
                              <div className="mb-5 py-2 font-inter-regular gap-5 inline-flex">
                                   <select className="text-[14px] pr-4 border-b outline-none">
                                        <option value="all">All Users</option>
                                        <option value="active">Active Users</option>
                                        <option value="inactive">Inactive Users</option>
                                   </select>
                                   <div className="flex items-center border-b pl-2 pb-1.5">
                                        <IoSearchOutline className="text-gray-500 mt-1" />
                                        <input type="text" placeholder="Search users..." className="ml-2 px-2 py-1 text-[14px] outline-none" />
                                   </div>
                              </div>
                         </div>
                         <UserTable />
                    </div>

               </div>
          </>
     );
}

export default UserScreen;
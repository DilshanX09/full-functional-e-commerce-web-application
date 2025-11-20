import BarChart from "./admin-panel-models/admin-panel-charts/BarChart.chart";
import HeaderComponent from "./admin-panel-models/admin-panel-component/Header.component";
import KPICardComponent from "./admin-panel-models/admin-panel-component/KPICard.component";
import SidebarComponent from "./admin-panel-models/admin-panel-component/Sidebar.component"

const AdminPanelView = () => {

     return (
          <>
               <div>

                    <SidebarComponent />

                    <div className="ml-80 flex flex-col min-h-screen">

                         <HeaderComponent />

                         <main className="p-12 flex-1 overflow-auto">

                              <div className="grid grid-rows-6 grid-cols-3 h-[600px] gap-6">
                                   <div className="col-span-2 row-span-3 border border-[#e4e4e4] rounded-lg">

                                        <div className="grid h-full gap-3 p-5">

                                             <KPICardComponent title="Total Sales" performence="+5%" count={12345} subDescription="Compared to last month" />
                                             <KPICardComponent title="Total Sales" performence="+5%" count={12345} subDescription="Compared to last month" />
                                             <KPICardComponent title="Total Sales" performence="+5%" count={12345} subDescription="Compared to last month" className="border-none" />

                                             <div className="row-start-2">
                                                  <KPICardComponent title="Total Sales" performence="+5%" count={12345} subDescription="Compared to last month" />
                                             </div>

                                             <div className="row-start-2">
                                                  <KPICardComponent title="Total Sales" performence="+5%" count={12345} subDescription="Compared to last month" />
                                             </div>
                                             <div className="row-start-2">
                                                  <KPICardComponent title="Total Sales" performence="+5%" count={12345} subDescription="Compared to last month" className="border-none" />
                                             </div>
                                        </div>

                                   </div>

                                   <div className="col-span-2 row-span-5 col-start-3 border border-[#e4e4e4] rounded-lg">
                                        <h1 className="py-5 pl-5 font-inter-medium text-[16px]">Department wise monthly sales report</h1>
                                        <hr className="border-[#e4e4e4]" />
                                        <div className="flex pl-5 pt-3 items-center gap-8">
                                             <div>
                                                  <h1 className="font-inter-medium text-[23px]">$21,356.46</h1>
                                                  <p className="font-inter-regular">Total Sales</p>
                                             </div>
                                             <div>
                                                  <h1 className="font-inter-medium text-[23px]">$1935.6</h1>
                                                  <p className="font-inter-regular">Average</p>
                                             </div>
                                        </div>
                                        <div>
                                             <BarChart />
                                        </div>
                                   </div>


                                   <div className="row-span-2 row-start-4 border border-[#e4e4e4] rounded-lg"></div>
                                   <div className="row-span-2 row-start-4 border border-[#e4e4e4] rounded-lg"></div>
                              </div>


                         </main>

                    </div>
               </div>
          </>
     );
}

export default AdminPanelView;
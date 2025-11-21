import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";
import BarChart from "../admin-panel-charts/BarChart.chart";
import KPICardComponent from "./admin-panel-component/KPICard.component";

const DashboardScreen: React.FC = () => {
     return (
          <main className="p-10 flex-1 overflow-auto">

               <div className="flex justify-between">
                    <div>
                         <h1 className="text-2xl font-inter-bold">Dashboard</h1>
                         <p className="font-inter-regular text-gray-600 text-sm">Overview</p>
                    </div>
                    <BreadcrumbsComponent list={[{ label: 'Dashboard' }]} />
               </div>

               <div className="grid grid-rows-6 grid-cols-3 h-[600px] gap-6 mt-5">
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

                    <SalesReportCard />

                    <div className="row-span-2 row-start-4 border border-[#e4e4e4] rounded-lg">

                    </div>

                    <div className="row-span-2 row-start-4 border border-[#e4e4e4] rounded-lg">

                    </div>

               </div>
          </main>
     );
}

const SalesReportCard = () => {
     return (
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
     );
}


export default DashboardScreen;
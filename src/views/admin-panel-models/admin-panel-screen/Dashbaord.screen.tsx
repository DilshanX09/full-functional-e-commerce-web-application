import BarChart from "../admin-panel-charts/BarChart.chart";
import AreaChart from "../admin-panel-charts/AreaChart.chart";
import KPICardComponent from "./admin-panel-component/KPICard.component";

const DashboardScreen: React.FC = () => {
  return (
    <main className="p-8 flex-1 overflow-auto bg-gray-50 min-h-screen">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-inter-bold uppercase tracking-wide text-gray-800">
            Dashboard
          </h1>
          <p className="font-inter-regular text-gray-500 text-base">
            Overview & Insights
          </p>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2 mb-8">
        <KPICardComponent
          title="Total Sales"
          performence="+5%"
          count={12345}
          subDescription="Compared to last month"
          className="text-base md:text-lg"
          lineColor="#4F46E5"
        />

        <KPICardComponent
          title="Monthly Revenue"
          performence="+10%"
          count={27873}
          subDescription="Last 30 days"
          className="text-base md:text-lg"
          lineColor="#212121"
        />

        <KPICardComponent
          title="Total Customers"
          performence="+8%"
          count={200}
          isPrice={false}
          subDescription="Compared to last month"
          className="text-base md:text-lg"
          lineColor="#F59E42"
        />

        <KPICardComponent
          title="Active Orders"
          performence="+80%"
          count={200}
          isPrice={false}
          subDescription="Compared to last month"
          className="text-base md:text-lg"
          lineColor="#EF4444"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
        <div className="col-span-2 bg-white border border-neutral-200 rounded-xl p-6 flex flex-col">
          <h2 className="font-inter-medium text-lg mb-2 text-gray-700">
            Department wise monthly sales report
          </h2>
          <div className="flex flex-wrap gap-8 mb-4">
            <div>
              <h3 className="font-inter-medium text-2xl text-gray-800">
                $21,356.46
              </h3>
              <p className="font-inter-regular text-gray-500">Total Sales</p>
            </div>
            <div>
              <h3 className="font-inter-medium text-2xl text-gray-800">
                $1935.6
              </h3>
              <p className="font-inter-regular text-gray-500">Average</p>
            </div>
          </div>
          <div className="flex-1 min-h-[160px] max-w-full px-2">
            <BarChart />
          </div>
        </div>

        <div className="col-span-2 bg-white border border-neutral-200 rounded-xl p-6 flex flex-col">
          <h2 className="font-inter-medium text-lg mb-2 text-gray-700">
            Department wise monthly sales report
          </h2>
          <div className="flex flex-wrap gap-8 mb-4">
            <div>
              <h3 className="font-inter-medium text-2xl text-gray-800">
                $21,356.46
              </h3>
              <p className="font-inter-regular text-gray-500">Total Sales</p>
            </div>
            <div>
              <h3 className="font-inter-medium text-2xl text-gray-800">
                $1935.6
              </h3>
              <p className="font-inter-regular text-gray-500">Average</p>
            </div>
          </div>
          <div className="flex-1 min-h-[160px] max-w-full px-2">
            <AreaChart />
          </div>
        </div>
      </section>

      {/* Recent Orders Table */}
      <section className="bg-white border border-neutral-200 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
          <div>
            <h2 className="font-inter-semibold text-base md:text-lg lg:text-xl text-gray-800">
              Recent Orders
            </h2>
            <p className="font-inter-regular text-gray-500 text-xs md:text-sm lg:text-base">
              A summary of the latest orders placed by customers.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label
              htmlFor="order-filter"
              className="font-inter-regular text-gray-600 text-sm mr-2"
            >
              Filter by:
            </label>
            <select
              id="order-filter"
              className="border border-neutral-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-fg-brand/40"
            >
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-100 rounded-xl overflow-hidden">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-right text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-100">
              <tr className="hover:bg-neutral-50 transition">
                <td className="px-6 py-4 whitespace-nowrap font-semibold text-neutral-700">
                  #1001
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-600">
                  John Doe
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-500">
                  2026-01-15
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                    Completed
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-700">
                  $299.00
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <a
                    href="#"
                    className="inline-block px-3 py-1 rounded-md bg-fg-brand/10 text-fg-brand font-semibold hover:bg-fg-brand/20 transition"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50 transition">
                <td className="px-6 py-4 whitespace-nowrap font-semibold text-neutral-700">
                  #1002
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-600">
                  Jane Smith
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-500">
                  2026-01-14
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200">
                    Pending
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-700">
                  $159.00
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <a
                    href="#"
                    className="inline-block px-3 py-1 rounded-md bg-fg-brand/10 text-fg-brand font-semibold hover:bg-fg-brand/20 transition"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="hover:bg-neutral-50 transition">
                <td className="px-6 py-4 whitespace-nowrap font-semibold text-neutral-700">
                  #1003
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-600">
                  Alice Brown
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-500">
                  2026-01-13
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                    Cancelled
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-neutral-700">
                  $89.00
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <a
                    href="#"
                    className="inline-block px-3 py-1 rounded-md bg-fg-brand/10 text-fg-brand font-semibold hover:bg-fg-brand/20 transition"
                  >
                    View
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

const SalesReportCard = () => {
  return (
    <>
      <div className="col-span-2 row-span-5 col-start-3 border border-[#e4e4e4] rounded-lg">
        <h1 className="py-5 pl-5 font-inter-medium text-[16px]">
          Department wise monthly sales report
        </h1>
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
      <div className="col-span-3 row-span-4 row-start-6 col-start-1">
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <caption className="p-5 text-lg font-medium text-left rtl:text-right text-heading">
              Our products
              <p className="mt-1.5 text-sm font-normal text-body">
                Browse a list of Flowbite products designed to help you work and
                play, stay organized, get answers, keep in touch, grow your
                business, and more.
              </p>
            </caption>
            <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-t border-default-medium">
              <tr>
                <th scope="col" className="px-6 py-3 font-medium">
                  Product name
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Color
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-neutral-primary-soft border-b border-default">
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                >
                  Apple MacBook Pro 17"
                </th>
                <td className="px-6 py-4">Silver</td>
                <td className="px-6 py-4">Laptop</td>
                <td className="px-6 py-4">$2999</td>
                <td className="px-6 py-4 text-right">
                  <a
                    href="#"
                    className="font-medium text-fg-brand hover:underline"
                  >
                    Edit
                  </a>
                </td>
              </tr>
              <tr className="bg-neutral-primary-soft border-b border-default">
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                >
                  Microsoft Surface Pro
                </th>
                <td className="px-6 py-4">White</td>
                <td className="px-6 py-4">Laptop PC</td>
                <td className="px-6 py-4">$1999</td>
                <td className="px-6 py-4 text-right">
                  <a
                    href="#"
                    className="font-medium text-fg-brand hover:underline"
                  >
                    Edit
                  </a>
                </td>
              </tr>
              <tr className="bg-neutral-primary-soft">
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                >
                  Magic Mouse 2
                </th>
                <td className="px-6 py-4">Black</td>
                <td className="px-6 py-4">Accessories</td>
                <td className="px-6 py-4">$99</td>
                <td className="px-6 py-4 text-right">
                  <a
                    href="#"
                    className="font-medium text-fg-brand hover:underline"
                  >
                    Edit
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default DashboardScreen;

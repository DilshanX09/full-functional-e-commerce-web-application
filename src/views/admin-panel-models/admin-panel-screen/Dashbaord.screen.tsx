import BarChart from "../admin-panel-charts/BarChart.chart";
import AreaChart from "../admin-panel-charts/AreaChart.chart";
import KPICardComponent from "./admin-panel-component/KPICard.component";
import type { AdminSideOrder } from "../../../types/Order.type";

const DashboardScreen: React.FC<{
  orders: AdminSideOrder[];
  isLoading: boolean;
}> = ({ orders, isLoading }): React.ReactNode => {
  const kpiCardInformation = [
    {
      title: "Total Sales",
      performence: "+5%",
      count: 12345,
      subDescription: "Compared to last month",
      className: "text-base md:text-lg",
      lineColor: "#4F46E5",
    },
    {
      title: "Monthly Revenue",
      performence: "+10%",
      count: 27873,
      subDescription: "Last 30 days",
      className: "text-base md:text-lg",
      lineColor: "#212121",
    },
    {
      title: "Total Customers",
      performence: "+8%",
      count: 200,
      isPrice: false,
      subDescription: "Compared to last month",
      className: "text-base md:text-lg",
      lineColor: "#F59E42",
    },
    {
      title: "Active Orders",
      performence: "+80%",
      count: 200,
      isPrice: false,
      subDescription: "Compared to last month",
      className: "text-base md:text-lg",
      lineColor: "#EF4444",
    },
  ];

  return (
    <main className="p-8 flex-1 overflow-automin-h-screen">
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
        {kpiCardInformation.map((item, idx) => (
          <KPICardComponent
            key={idx}
            title={item.title}
            performence={item.performence}
            count={item.count}
            isPrice={item.isPrice}
            subDescription={item.subDescription}
            className={item.className}
            lineColor={item.lineColor}
          />
        ))}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
        <div className="col-span-2 bg-white border border-neutral-200 rounded-xl p-6 flex flex-col">
          <h2 className="font-inter-medium text-lg mb-2 text-gray-700">
            Orders wise monthly sales report
          </h2>
          <div className="flex flex-wrap gap-8 mb-4">
            <div>
              <h3 className="font-inter-bold text-2xl text-gray-800">
                LKR 21,356.46
              </h3>
              <p className="font-inter-regular text-gray-500">Total Sales</p>
            </div>
            <div>
              <h3 className="font-inter-bold text-2xl text-gray-800">
                LKR 12,000.00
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
            Category wise monthly sales report
          </h2>
          <div className="flex flex-wrap gap-8 mb-4">
            <div>
              <h3 className="font-inter-bold text-2xl text-gray-800">
                LKR 21,356.46
              </h3>
              <p className="font-inter-regular text-gray-500">Total Sales</p>
            </div>
            <div>
              <h3 className="font-inter-bold text-2xl text-gray-800">
                LKR 12,000.00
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
                  TOTAL ITEMS
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-right text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200 text-sm">
              {isLoading && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-4 whitespace-nowrap text-center uppercase"
                  >
                    Loading recent orders...
                  </td>
                </tr>
              )}
              {!isLoading &&
                orders.map((order, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap font-semibold text-neutral-700">
                      # ORD-{order.orderId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p>{order.customerName}</p>
                      <p className="text-sm text-neutral-500">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-3 py-2 rounded-full text-xs font-medium uppercase ${
                          order.status === "COMPLETED"
                            ? "bg-green-100 text-green-800"
                            : order.status === "DELIVERED"
                            ? "bg-blue-100 text-blue-800"
                            : order.status === "CANCELLED"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        } `}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-neutral-700">
                      {order.totalItems}{" "}
                      {order.totalItems > 1 ? "items" : "item"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-neutral-700">
                      RS{" "}
                      {order.totalAmount.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <a
                        href="#"
                        className="inline-block px-3 py-1 rounded-md bg-fg-brand/10 text-fg-brand font-semibold hover:bg-fg-brand/20 transition"
                      >
                        SEE DETAILS
                      </a>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

export default DashboardScreen;

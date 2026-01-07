import type { Order } from "../../types/Order.type";

export const OrdersContent = ({
  isLoading,
  orders,
}: {
  isLoading: boolean;
  orders: Order[];
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="px-10 py-5 border-b border-gray-200">
        <h2 className="text-xl font-inter-medium text-gray-900">
          Recent Orders
        </h2>
        <p className="text-gray-500 font-inter-regular">
          Track and manage your orders
        </p>
      </div>

      <div className="p-5 space-y-4">
        {isLoading && (
          <div className="animate-pulse">
            <div className="space-y-3">
              <div className="h-30 bg-gray-100 rounded-md" />
              <div className="h-30 bg-gray-100 rounded-md" />
              <div className="h-30 bg-gray-100 rounded-md" />
            </div>
          </div>
        )}

        {!isLoading && orders.length === 0 && (
          <p className="text-center text-gray-500 font-inter-regular">
            You have no recent orders.
          </p>
        )}

        {!isLoading &&
          orders.map((order, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-inter-bold text-gray-900">
                    # ORD-{order.orderId}
                  </p>
                  <p className="text-[13px] font-inter-regular pt-1 text-gray-500 ">
                    {order.orderDate} • {order.itemCount} items
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-inter-regular ${
                    order.status === "COMPLETED"
                      ? "bg-green-100 text-green-800"
                      : order.status === "DELIVERED"
                      ? "bg-blue-100 text-blue-800"
                      : order.status === "REJECTED"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <p className="font-inter-medium text-gray-900">
                  Total: LKR{" "}
                  {order.totalAmount.toLocaleString("en-LK", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>

                {order.status === "COMPLETED" && (
                  <button
                    onClick={() =>
                      (window.location.href =
                        "/order/invoice/" + "00" + order.orderId)
                    }
                    className="text-gray-600 underline font-medium text-sm cursor-pointer"
                  >
                    View Details
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

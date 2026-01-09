/* eslint-disable react-hooks/exhaustive-deps */
import React, { useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

import BreadcrumbsComponent from "../components/Breadcrumbs.component";
import type { Invoice } from "../types/Invoice.type";
import { toast } from "react-toastify";
import { toastComponentOptions } from "../util/Toast.options";
import HeaderComponent from "../components/Header.component";
import FooterComponent from "../components/Footer.component";
import { IoArrowBackCircleOutline } from "react-icons/io5";

const InvoiceView = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const invoiceContent = useRef<HTMLDivElement>(null);
  const [invoiceInfo, setInvoiceInfo] = React.useState<Invoice>({} as Invoice);

  const print = () => {
    const printContents = invoiceContent.current?.innerHTML;
    const originalContents = document.body.innerHTML;
    if (printContents) {
      document.body.innerHTML = printContents;
      window.print();
      document.body.innerHTML = originalContents;
    }
  };

  const loadInvoiceInformation = async (): Promise<void> => {
    await fetch(`/api/invoice/${orderId}/information`)
      .then((response) => response.json())
      .then((data) => {
        if (data.status) setInvoiceInfo(data.information);
        return;
      })
      .catch(() => {
        toast.error(
          "Failed to load invoice information. Please try again later.",
          toastComponentOptions
        );
      });
  };

  React.useEffect(() => {
    loadInvoiceInformation();
  }, [orderId]);

  return (
    <main>
      <HeaderComponent />
      <div className="bg-neutral-50 p-5 mt-10">
        <h1 className="max-w-5xl uppercase mx-auto text-2xl font-medium">
          INV-#{orderId}
        </h1>
      </div>

      <div className="max-w-5xl mx-auto container mt-10 flex items-center gap-2 underline">
        <IoArrowBackCircleOutline size={18} />
        <p
          onClick={() => navigate("/users/profile?tab=orders")}
          className="cursor-pointer"
        >
          back to orders
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-8 mb-4 flex items-center justify-between">
        <div className="flex gap-4">
          <div className="bg-white border border-gray-200 rounded-lg px-4 py-2 flex flex-col items-center">
            <span className="text-xs text-gray-500">Status</span>
            <span
              className={`font-semibold text-sm ${
                invoiceInfo.status === "COMPLETED"
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {invoiceInfo.status}
            </span>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg px-4 py-2 flex flex-col items-center">
            <span className="text-xs text-gray-500">Issued Date</span>
            <span className="font-semibold text-sm text-gray-800">
              {invoiceInfo.date || "N/A"}
            </span>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg px-4 py-2 flex flex-col items-center">
            <span className="text-xs text-gray-500">Payment Method</span>
            <span className="font-semibold text-sm text-gray-800">
              Online (Visa/Master)
            </span>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center max-w-5xl mx-auto my-6">
        <div className="bg-gray-50 px-3 py-1.5 rounded-md cursor-pointer">
          <BreadcrumbsComponent
            list={[
              { label: "Home", href: "/" },
              { label: "Orders", href: "/users/profile?tab=orders" },
              { label: "Invoice" },
              { label: "#" + orderId },
            ]}
          />
        </div>
        <div className="flex justify-end gap-3 no-print">
          <button
            onClick={print}
            className="flex items-center cursor-pointer gap-2 bg-[#212121] text-white font-medium text-sm px-4 py-2.5 rounded-full"
          >
            Print Invoice
          </button>
        </div>
      </div>

      <div
        className="max-w-5xl mx-auto border border-gray-100 rounded-lg my-10 shadow-lg"
        ref={invoiceContent}
      >
        <div className="accent-line"></div>

        <div className="p-12">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-2xl font-extrabold uppercase">
                Sound Crafters
              </h1>
              <p className="text-sm text-gray-500">CRAFTED FOR SOUND</p>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-bold mb-2 uppercase">Invoice</h2>
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-medium">
                  Invoice Number:
                </p>
                <p className="text-lg font-bold">INV-#{orderId}</p>
                <p className="text-sm text-gray-500 font-medium mt-4">Date:</p>
                <p className="text-gray-800 font-medium">{invoiceInfo.date}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg border border-gray-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                Bill To:
              </h3>
              <p className="font-bold text-lg mb-2">Sound Crafters</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                15205 Colombo Street, Avissawella
                <br />
                Avissawella
                <br />
                Sri Lanka
              </p>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 font-medium">Tax Number:</p>
                <p className="mono-font text-sm font-bold text-gray-800">
                  TAX99110212
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg border border-gray-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                Bill From:
              </h3>
              <p className="font-bold text-lg mb-2">
                {invoiceInfo.customerName}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {invoiceInfo.customerAddress} <br />
                {invoiceInfo.customerCity} <br />
                {invoiceInfo.country}
              </p>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 font-medium">Tax Number:</p>
                <p className="mono-font text-sm font-bold text-gray-800">
                  TAX99110212
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <table className="w-full">
              <thead>
                <tr className="table-header">
                  <th className="text-left py-4 px-6 text-sm font-bold uppercase tracking-wider text-gray-600">
                    Item
                  </th>
                  <th className="text-right py-4 px-6 text-sm font-bold uppercase tracking-wider text-gray-600">
                    Cost
                  </th>
                  <th className="text-right py-4 px-6 text-sm font-bold uppercase tracking-wider text-gray-600">
                    Quantity
                  </th>
                  <th className="text-right py-4 px-6 text-sm font-bold uppercase tracking-wider text-gray-600">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoiceInfo.invoiceItemList?.length !== 0 &&
                  invoiceInfo.invoiceItemList?.map((item, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-6 text-gray-800 font-medium">
                        <p className="space-y-1">
                          <p className="text-base font-semibold">
                            {item.title}
                          </p>
                          <p className="text-xs text-gray-500 uppercase">
                            {item?.description}
                          </p>
                        </p>
                      </td>
                      <td className="text-right py-4 px-6 text-gray-700 font-medium">
                        {item.rate.toLocaleString("en-LK", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td className="text-right py-4 px-6 text-gray-700 font-medium">
                        {item.quantity}
                      </td>
                      <td className="text-right py-4 px-6 font-bold text-lg">
                        {(item.rate * item.quantity).toLocaleString("en-LK", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex justify-end">
            <div className="w-full max-w-md">
              <div className="overflow-hidden">
                <div className="px-6 py-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Subtotal</span>
                    <span className="text-gray-900 font-semibold">
                      LKR{" "}
                      {invoiceInfo.total?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">
                      Delivery fee
                    </span>
                    <span className="text-gray-900 font-semibold">
                      LKR{" "}
                      {invoiceInfo.deliveryFee?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Discount</span>
                    <span className="text-gray-900 font-semibold">
                      -
                      {invoiceInfo.discount?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  <div className="border-t-1 border-gray-200 pt-3"></div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-900 font-bold uppercase tracking-wide">
                      Total Amount
                    </span>
                    <span className="text-gray-900 font-bold">
                      LKR{" "}
                      {(
                        invoiceInfo.subtotal - invoiceInfo.discount
                      )?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20" />

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                Notes:
              </h3>
              <p className="text-gray-400 italic text-sm">
                Please make payment within 30 days of receiving this invoice.
                Thank you for your business!
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                Thanks:
              </h3>
              <p className="text-gray-400 italic text-sm">
                We appreciate your trust in Sound Crafters. If you have any
                questions about this invoice, please contact our support team.
                Thank you for choosing us!
              </p>
            </div>
          </div>
        </div>
      </div>

      <FooterComponent />
    </main>
  );
};

export default InvoiceView;

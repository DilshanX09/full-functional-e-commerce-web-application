/* eslint-disable react-hooks/exhaustive-deps */
import React, { useRef } from "react";
import { AiOutlinePrinter } from "react-icons/ai";
import { FaRegFile } from "react-icons/fa6";
import { useParams } from "react-router-dom";

import logo from "../assets/images/Text-Logo.svg";
import BreadcrumbsComponent from "../components/Breadcrumbs.component";
import type { Invoice } from "../types/Invoice.type";
import { toast } from "react-toastify";
import { toastComponentOptions } from "../util/Toast.options";

const InvoiceView = () => {
  const { orderId } = useParams();
  const invoiceContent = useRef<HTMLDivElement>(null);
  const [invoiceInfo, setInvoiceInfo] = React.useState<Invoice>({} as Invoice);

  const print = (): void => {
    if (!invoiceContent.current) return;
    const printContents = invoiceContent.current.innerHTML;
    const originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  const downloadPDF = (): void => {
    console.log("PDF file download initiated.");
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
    <main className="p-8">
      <div className="flex justify-between items-center max-w-4xl mx-auto mb-6">
        <div className="border border-gray-200 px-3 py-1.5 rounded-md cursor-pointer">
          <BreadcrumbsComponent
            list={[
              { label: "Home", href: "/" },
              { label: "Invoice" },
              { label: "#" + orderId },
            ]}
          />
        </div>
        <div className="flex justify-end gap-3 no-print">
          <button
            onClick={print}
            className="flex items-center gap-2 border border-gray-200 font-medium text-sm px-4 py-2.5 rounded-full cursor-pointer"
          >
            <AiOutlinePrinter className="text-xl" />
            Print
          </button>
          <button
            onClick={downloadPDF}
            className="flex items-center cursor-pointer gap-2 bg-[#151515] text-white font-medium text-sm px-4 py-2.5 rounded-full"
          >
            <FaRegFile />
            Download PDF
          </button>
        </div>
      </div>

      <div
        ref={invoiceContent}
        className="max-w-4xl mx-auto overflow-hidden border border-gray-200 bg-white rounded-lg"
      >
        <div className="bg-gradient-to-r px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <img src={logo} alt="Company Logo" className="h-10" />
            </div>
            <div className="text-right">
              <h1 className="text-4xl font-bold">INVOICE</h1>
            </div>
          </div>
        </div>

        <div className="px-8 py-6 bg-gray-50 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">Date</p>
              <p className="text-lg font-semibold text-gray-900">
                {invoiceInfo.date}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Invoice No</p>
              <p className="text-lg font-semibold text-gray-900">#{orderId}</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-8">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                Invoiced To
              </h3>
              <div className="text-gray-700 leading-relaxed">
                <p className="font-medium text-gray-900">
                  {invoiceInfo.customerName}
                </p>
                <p>{invoiceInfo.customerAddress}</p>
                <p>{invoiceInfo.customerCity}</p>
                <p>{invoiceInfo.country}</p>
              </div>
            </div>
            <div className="text-right">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                Pay To
              </h3>
              <div className="text-gray-700 leading-relaxed">
                <p className="font-medium text-gray-900">Sound Crafters</p>
                <p>2705 N. Enterprise St</p>
                <p>Colombo, CA 92865</p>
                <p className="text-blue-600">soundcrafters@example.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-8 pb-8">
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <div className="bg-gray-100 grid grid-cols-12 gap-4 px-6 py-4 text-sm font-semibold text-gray-700 uppercase tracking-wide">
              <div className="col-span-3">ITEM ID</div>
              <div className="col-span-4">PRODUCT NAME</div>
              <div className="col-span-2 text-center">Rate</div>
              <div className="col-span-1 text-center">QTY</div>
              <div className="col-span-2 text-right">Amount</div>
            </div>

            {invoiceInfo.invoiceItemList?.length !== 0 &&
              invoiceInfo.invoiceItemList?.map((item, idx) => (
                <div className="divide-y divide-gray-200" key={idx}>
                  <div className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="col-span-3 font-medium text-gray-900">
                      #00{idx + 1}
                    </div>
                    <div className="col-span-4 text-gray-600 text-sm">
                      {item.title}
                    </div>
                    <div className="col-span-2 text-center text-gray-700">
                      {item.rate?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                    <div className="col-span-1 text-center text-gray-700">
                      {item.quantity}
                    </div>
                    <div className="col-span-2 text-right font-medium text-gray-900">
                      {(item.rate * item.quantity)?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <div className="mt-8 flex justify-end">
            <div className="w-full max-w-md">
              <div className="rounded-lg border border-gray-200 overflow-hidden">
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
                      LKR -{" "}
                      {invoiceInfo.discount?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  <div className="border-t-1 border-gray-200 pt-3"></div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-900 font-bold uppercase tracking-wide">
                      Total Amount Due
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
        </div>

        <div className="px-8 pb-8">
          <div className="bg-gray-100 border-l-4 border-[#212121] px-3 py-2 rounded">
            <h4 className="font-semibold text-gray-900">Payment Information</h4>
            <p className="text-sm text-gray-700">
              Please make payment within 30 days of receiving this invoice.
              Thank you for your business!
            </p>
          </div>
        </div>

        <div className="bg-gray-100 px-8 py-4 text-center text-sm text-gray-600 border-t border-gray-200">
          <p>
            Thank you for your business! For any questions, please contact us at
            soundcrafters@example.com
          </p>
        </div>
      </div>
    </main>
  );
};

export default InvoiceView;

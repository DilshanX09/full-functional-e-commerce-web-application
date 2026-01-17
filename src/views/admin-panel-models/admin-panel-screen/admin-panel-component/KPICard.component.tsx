import { Sparklines, SparklinesLine } from "react-sparklines";

interface KPICardProps {
  title: string;
  performence: string;
  count: number;
  subDescription: string;
  className?: string;
  isPrice?: boolean;
  linePoints?: number[];
  lineColor?: string;
}

const KPICardComponent = ({
  title,
  performence,
  count,
  subDescription,
  className,
  isPrice = true,
  linePoints = [5, 10, 5, 20, 8, 15, 10, 20, 2, 2, 5, 2],
  lineColor = "#212121",
}: KPICardProps) => {
  return (
    <div
      className={`rounded-2xl border border-neutral-200 bg-white px-5 py-6 flex flex-col gap-2 ${className}`}
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-base font-inter-medium text-gray-800 truncate">
          {title}
        </h3>
        <span className="text-sm bg-green-100 text-green-600 px-1 py-0.5 rounded inline-flex font-medium">
          {performence}
        </span>
      </div>
      <div className="flex flex-row items-end justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-2xl md:text-3xl font-bold text-gray-900 font-inter-bold">
            {isPrice ? "RS " : ""}
            {isPrice
              ? count.toLocaleString("en-LK", {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2,
                })
              : count}
          </span>
          <span className="text-xs md:text-sm font-inter-regular text-gray-500 mt-0.5">
            {subDescription}
          </span>
        </div>
        <div className="flex items-center w-20 h-8">
          <Sparklines data={linePoints} width={110} height={50} margin={4}>
            <SparklinesLine
              color={lineColor}
              style={{
                strokeWidth: 3.5,
                SparklinesLine: "round",
                fill: "none",
              }}
            />
          </Sparklines>
        </div>
      </div>
    </div>
  );
};

export default KPICardComponent;

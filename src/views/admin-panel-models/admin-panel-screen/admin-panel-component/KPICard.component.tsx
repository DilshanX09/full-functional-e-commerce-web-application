interface KPICardProps {
     title: string;
     performence: string;
     count: number;
     subDescription: string;
     className?: string;
}

const KPICardComponent = ({ title, performence, count, subDescription, className }: KPICardProps) => {
     return (
          <div className={`rounded-l p-2 border-r border-[#e4e4e4] ${className}`}>
               <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-inter-medium text-gray-800">{title}</h3>
                    <span className="text-[15px] bg-green-100 text-green-500 px-2 py-1 rounded-md mr-4 font-medium">{performence}</span>
               </div>
               <p className="text-3xl font-bold text-gray-900 font-inter-bold">${count}</p>
               <p className="text-sm font-inter-regular text-gray-500 mt-2">{subDescription}</p>
          </div>
     );
}

export default KPICardComponent;
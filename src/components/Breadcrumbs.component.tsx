import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { useNavigate } from "react-router-dom";

interface BreadcrumbsProps {
     list: { label: string, href?: string }[];
}

const BreadcrumbsComponent = ({ list }: BreadcrumbsProps) => {
     const navigate = useNavigate();
     return (
          <nav className="flex">
               <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                    {list.map((item, index) => (
                         <li key={index}>
                              <div className="flex items-center space-x-1.5">
                                   <p onClick={() => navigate(`${item.href}`)} className="inline-flex cursor-pointer items-center text-sm font-inter-regular text-body hover:text-fg-brand">{item.label}</p>
                                   {index < list.length - 1 && (
                                        <MdOutlineKeyboardArrowRight className="text-[14px]" />
                                   )}
                              </div>
                         </li>
                    ))}
               </ol>
          </nav >
     )
}
export default BreadcrumbsComponent;
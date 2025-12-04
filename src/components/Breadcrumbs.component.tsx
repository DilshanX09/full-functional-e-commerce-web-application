import { MdOutlineKeyboardArrowRight } from "react-icons/md";

type BreadcrumbsComponentProps = {
     list: { label: string, href?: string }[];
}

const BreadcrumbsComponent = ({ list }: BreadcrumbsComponentProps) => {
     return (
          <nav className="flex" aria-label="Breadcrumb">
               <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                    {list.map((item, index) => (
                         <li key={index} className={index === list.length - 1 ? 'aria-current="page"' : ''}>
                              <div className="flex items-center space-x-1.5">
                                   <a href={item.href} className="inline-flex items-center text-sm font-inter-regular text-body hover:text-fg-brand">{item.label}</a>
                                   {index < list.length - 1 && (
                                        <MdOutlineKeyboardArrowRight className="text-[14px]" />
                                   )}
                              </div>
                         </li>
                    ))}
               </ol>
          </nav>
     );
}
export default BreadcrumbsComponent;
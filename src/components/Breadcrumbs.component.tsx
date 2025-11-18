import { GoHome } from "react-icons/go";

type BreadcrumbsComponentProps = {
     list: { label: string, href?: string }[];
}

const BreadcrumbsComponent = ({ list }: BreadcrumbsComponentProps) => {
     return (
          <nav className="flex" aria-label="Breadcrumb">
               <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                    <li className="inline-flex items-center">
                         <a href="#" className="inline-flex items-center gap-2 text-sm font-inter-regular text-body hover:text-fg-brand">
                              <GoHome />
                              <p>Home</p>
                         </a>
                    </li>

                    {list.map((item, index) => (

                         <li key={index} className={index === list.length - 1 ? 'aria-current="page"' : ''}>
                              <div className="flex items-center space-x-1.5">
                                   <span className="text-gray-400 px-3">/</span>
                                   <a href={item.href} className="inline-flex items-center text-sm font-inter-regular text-body hover:text-fg-brand">{item.label}</a>
                              </div>
                         </li>
                    ))}

               </ol>
          </nav>
     );
}
export default BreadcrumbsComponent;
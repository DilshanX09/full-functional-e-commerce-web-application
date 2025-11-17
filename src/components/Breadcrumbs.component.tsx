
type BreadcrumbsComponentProps = {
     list: { label: string, href?: string }[];
}

const BreadcrumbsComponent = ({ list }: BreadcrumbsComponentProps) => {
     return (
          <nav className="flex" aria-label="Breadcrumb">
               <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                    <li className="inline-flex items-center">
                         <a href="#" className="inline-flex items-center text-sm font-inter-regular text-body hover:text-fg-brand">
                              <svg className="w-4 h-4 me-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor"/></svg>
                              Home
                         </a>
                    </li>

                    {list.map((item, index) => (

                         <li key={index} className={index === list.length - 1 ? 'aria-current="page"' : ''}>
                              <div className="flex items-center space-x-1.5">
                                   <svg className="w-3.5 h-3.5 rtl:rotate-180 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor"/></svg>
                                   <a href={item.href} className="inline-flex items-center text-sm font-inter-regular text-body hover:text-fg-brand">{item.label}</a>
                              </div>
                         </li>
                    ))}

               </ol>
          </nav>
     );
}
export default BreadcrumbsComponent;
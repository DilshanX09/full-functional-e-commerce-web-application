import BreadcrumbsComponent from "../../../components/Breadcrumbs.component";

const LatestProductsScreen: React.FC = () => {
     return (
          <div className="p-10">
               <div className="flex justify-between">
                    <div>
                         <h1 className="text-2xl font-inter-bold">Latest Products</h1>
                         <p className="font-inter-regular text-gray-600 text-sm">Just launched products</p>
                    </div>
                    <BreadcrumbsComponent list={[{ label: 'Products' }, { label: 'Latest Products' }]} />
               </div>
          </div>
     )
}
export default LatestProductsScreen;
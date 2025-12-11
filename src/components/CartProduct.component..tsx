import { IoCloseOutline } from "react-icons/io5";
import type { CartItem } from "../types/Cart.type";

const CartProductComponent = ({ cartItem }: { cartItem: CartItem }) => {

     const imageUrl = 'http://localhost:5000\\sound-crafters\\api\\v1\\' + cartItem.imageUrl;

     return (

          <li className="flex py-2 relative">

               <div className="size-35 shrink-0 overflow-hidden rounded-md">
                    <div className="relative w-full h-fullrounded-md p-2">
                         <img src={imageUrl} alt={cartItem.title} className="w-full h-full object-cover" />
                    </div>
               </div>

               <div className="ml-4 flex flex-1 flex-col mt-3">

                    <div>
                         <a className='font-inter-medium text-[16px]'>{cartItem.title}</a>
                         <p className="text-sm font-inter-regular text-gray-700 mt-1 uppercase">{cartItem.description}</p>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                         <p className="text-xs text-gray-700 font-inter-regular rounded uppercase bg-gray-100 px-2 py-1">{cartItem.brandName}</p>
                         <p className="text-xs text-gray-700 font-inter-regular rounded uppercase bg-gray-100 px-2 py-1">{cartItem.categoryName}</p>
                    </div>

                    <div className="flex items-center gap-2">
                         <p className="mt-3 text-sm">LKR : {cartItem.price.toLocaleString()}</p>
                         <p className="mt-3 text-sm">QTY : {cartItem.quantity}</p>
                    </div>

               </div>


               <IoCloseOutline className="absolute top-3 right-3 text-3xl bg-red-100 text-red-500 rounded-full p-1.5 cursor-pointer" />

          </li>

     );
}

export default CartProductComponent;
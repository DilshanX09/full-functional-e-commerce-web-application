import type { CartItem } from "../types/Cart.type";
import { useCart } from "../context/CartContext";
import { LuTrash } from "react-icons/lu";

const CartProductComponent = ({ cartItem }: { cartItem: CartItem }) => {
  const { removeProductInCart } = useCart();

  return (
    <li className="flex py-3 relative border-b border-gray-100 rounded-md">
      <div className="size-22 shrink-0 overflow-hidden rounded-md">
        <div className="relative w-full h-full">
          <img
            src={import.meta.env.VITE_IMAGE_BASE_URL + cartItem.imageUrl}
            alt={cartItem.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="ml-4 flex flex-1 flex-col my-1">
        <div>
          <a className="font-inter-medium text-[15px]">{cartItem.title}</a>
          <p className="text-sm font-inter-regular text-gray-500 mt-1 uppercase">
            {cartItem.description.slice(0, 30)}...
          </p>
        </div>

        <div className="flex items-center gap-2 mt-1.5">
          <p className="text-sm">Rs. : {cartItem.price.toLocaleString()}</p>
          <p className="text-sm">Quantity: {cartItem.quantity}x</p>
        </div>
      </div>

      <LuTrash
        onClick={() => removeProductInCart(cartItem.cartId)}
        className="absolute bg-red-100 rounded-full bottom-1 right-1 text-4xl p-2.5 cursor-pointer text-red-500"
      />
    </li>
  );
};

export default CartProductComponent;

import { IoSearchOutline } from "react-icons/io5";

const HeaderComponent = () => {
     return (
          <header className="flex items-center justify-between px-10 py-4 border-b border-gray-200 bg-white sticky top-0 z-10">

               <button className="text-gray-500 hover:text-gray-700 transition">
                    <IoSearchOutline className="text-2xl" />
               </button>

               <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-3 cursor-pointer">
                         <img src="https://i.pravatar.cc/40" alt="User" className="w-11 h-11 rounded-full object-cover" />
                         <div className="text-sm leading-tight">
                              <p className="font-inter-medium text-[14px] text-gray-700">Chamod-0921</p>
                              <p className="text-white text-xs font-inter-regular inline-flex uppercase bg-[#212121]  px-2 py-1 mt-0.5 rounded">Administrator</p>
                         </div>
                    </div>
               </div>
          </header>
     );
}

export default HeaderComponent;
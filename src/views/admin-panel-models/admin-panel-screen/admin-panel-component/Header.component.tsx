import { IoSearchOutline } from "react-icons/io5";
import UserProfileImage from '../../../../assets/images/user.svg';

const HeaderComponent = () => {
     return (
          <header className="flex items-center justify-between px-12 py-3 border-b border-gray-200 bg-white sticky top-0 z-10">

               <button className="text-gray-500 hover:text-gray-700 flex items-center gap-5 transition bg-gray-50 border border-[#f6f6f6] px-3 py-2 rounded-md">
                    <IoSearchOutline className="text-[18px] mt-0.5" />
                    <input placeholder="Search..." className="font-inter-regular outline-none border-none" />
               </button>

               <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-3 cursor-pointer">
                         <img src={UserProfileImage} alt="User" className="w-11 h-11 rounded-full object-cover" />
                         <div className="text-sm leading-tight">
                              <p className="font-inter-medium text-[14px] text-gray-700">Chamod-0921</p>
                              <p className="text-gray-500 text-xs font-inter-regular inline-flex uppercase bg-gray-50  px-1 py-0.5 mt-0.5 rounded">Administrator</p>
                         </div>
                    </div>
               </div>
          </header>
     );
}

export default HeaderComponent;
import React from 'react';
import Logo from '../../assets/images/Text-Logo.svg';
import { VscEye, VscEyeClosed } from 'react-icons/vsc';

const CreatePasswordModel = () => {

     const [togglePasswordVisible, setTogglePasswordVisible] = React.useState<boolean>(false);

     return (
          <div className="flex justify-center items-center h-screen">
               <div className="w-[430px] h-[500px] text-inter-regular">
                    <img src={Logo} className='w-35' />
                    <p className="text-[19px] font-inter-bold mt-6">Almost Done! Create Your Password</p>
                    <p className="text-[14px] mt-2 mb-6">Set a new secure password for your account. You'll be able to sign in right away once completed.</p>
                    <div className="relative">
                         <input
                              type={togglePasswordVisible ? "text" : "password"}
                              placeholder="*******"
                              className={`w-full py-3 border-b border-[#e4e4e4] placeholder:text-gray-500 outline-none font-inter-regular`}
                         />
                         {togglePasswordVisible ? (
                              <VscEye className="absolute right-2 top-4 text-xl cursor-pointer" onClick={() => setTogglePasswordVisible(!togglePasswordVisible)} />
                         ) : (
                              <VscEyeClosed className="absolute right-2 top-3.5 text-xl cursor-pointer" onClick={() => setTogglePasswordVisible(!togglePasswordVisible)} />
                         )}
                    </div>
                    <div className="relative mt-2">
                         <input
                              type={togglePasswordVisible ? "text" : "password"}
                              placeholder="*******"
                              className={`w-full py-3 border-b border-[#e4e4e4] placeholder:text-gray-500 outline-none font-inter-regular`}
                         />
                         {togglePasswordVisible ? (
                              <VscEye className="absolute right-2 top-4 text-xl cursor-pointer" onClick={() => setTogglePasswordVisible(!togglePasswordVisible)} />
                         ) : (
                              <VscEyeClosed className="absolute right-2 top-3.5 text-xl cursor-pointer" onClick={() => setTogglePasswordVisible(!togglePasswordVisible)} />
                         )}
                    </div>
                    <button className="mt-8 bg-[#212121] text-white text-sm py-2.5 px-4 rounded cursor-pointer">CREATE PASSWORD</button>
               </div>
          </div>
     );
}

export default CreatePasswordModel;
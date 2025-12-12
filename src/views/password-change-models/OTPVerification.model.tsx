/* eslint-disable @typescript-eslint/no-unused-vars */
import OTPInput from 'react-otp-input';
import Logo from '../../assets/images/Text-Logo.svg';
import React from 'react';

const OTPVerificationModel = () => {

     const [code, setCode] = React.useState('');
     const [isError, setIsError] = React.useState(false);

     const handleChange = (otp: string) => setCode(otp);

     return (
          <div className="flex items-center justify-center h-screen">

               <div className='w-[500px]'>
                    <div className="mb-4">
                         <img src={Logo} className='w-35' />
                    </div>

                    <h2 className="text-[19px] font-inter-bold text-black mb-1 mt-9">
                         Reset Password - Verify it's you
                    </h2>

                    <p className="text-gray-500 mb-4 font-inter-regular text-base md:text-md">
                         We've sent a verification code to your email address. Enter the 6-digit OTP below to secure your account.
                    </p>

                    <p className="text-gray-500 mb-6 font-inter-regular text-base md:text-md">
                         We've sent a verification code to: <span className='font-inter-medium text-black underline'>jhone.joe@example.com</span>
                    </p>

                    <OTPInput
                         value={code}
                         onChange={handleChange}
                         numInputs={6}
                         renderInput={(props) => <input {...props} />}
                         renderSeparator={<span></span>}
                         shouldAutoFocus={true}
                         inputStyle={{
                              border: isError ? "0.50px solid oklch(63.7% 0.237 25.331)" : "0.50px solid #e4e4e4",
                              fontFamily: 'inter-regular',
                              width: "48px",
                              height: "48px",
                              fontSize: "19px",
                              color: "#000000",
                              borderRadius: '5px',
                              fontWeight: "400",
                              caretColor: "black",
                              fontSizeAdjust: "20px",
                              marginRight: "10px",
                              outline: 'none'
                         }}
                    />

                    <button className="mt-8 bg-[#212121] text-white text-sm py-2.5 px-4 rounded cursor-pointer mb-4">CONFIRM VERIFICATION CODE</button>

                    <p className='font-inter-regular text-sm text-gray-600'>
                         Your verification code is valid for 10 minutes. Not received code? Check your spam folder.
                    </p>

                    <p className='font-inter-regular mt-2 cursor-pointer text-blue-600 hover:underline'>
                         Didn't receive it? Request a new code
                    </p>

               </div>
          </div>
     );
}

export default OTPVerificationModel;
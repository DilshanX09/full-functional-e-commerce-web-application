/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import OTPInput from 'react-otp-input';
import Logo from '../../../assets/images/Text-Logo.svg';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoadingView from '../../Loading.view';

interface LocationState {
     email: string;
}

const VerificationScreen: React.FC = () => {

     const navigate = useNavigate();
     const location = useLocation();
     const { email } = (location.state as LocationState) || {};

     React.useEffect(() => {
          if (email === undefined) navigate('/admins/authenticate');
          else return;
     }, [email]);

     const [code, setCode] = React.useState<string>("");
     const [isError, setIsError] = React.useState<boolean>(false);
     const [serverResponse, setServerResponse] = React.useState<{ message: string, isError: boolean } | null>(null);
     const [isLoading, setIsLoading] = React.useState<boolean>(false);

     const handleSubmit = async () => {

          if (code.length === 0) {
               setIsError(true);
               setServerResponse({ message: "Please provide the verification code.", isError: true });
               return;
          }

          setIsLoading(true);

          await fetch('/api/admin/verify-account', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ email: email, verificationCode: code }),
          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Verification failed');
               })
               .then(data => {
                    if (data.status) {
                         setServerResponse({ message: data.message, isError: false });
                         navigate('/admin-panel');
                         return;
                    } else {
                         setServerResponse({ message: data.message, isError: true });
                         return;
                    }
               })
               .catch(() => {
                    setServerResponse({ message: "An error occurred during verification. Please try again.", isError: true });
               })
               .finally(() => setIsLoading(false));

     }

     return (
          <div className="flex items-center justify-center pt-28">

               {isLoading && <LoadingView />}

               <div className='w-[500px]'>
                    <div className="mb-6">
                         <img src={Logo} className="h-10 rounded-md" />
                    </div>

                    <h2 className="text-xl font-inter-bold text-black mb-1">
                         Administrator Verification
                    </h2>

                    <p className="text-gray-500 mb-8 font-inter-regular text-base md:text-md">
                         Please verify your account to unlock administrator privileges, manage system operations, and access advanced controls tailored for you.
                    </p>

                    <p className="text-gray-500 mb-6 font-inter-regular text-base md:text-md">
                         We've sent a verification code to: <span className='font-inter-medium text-black underline'>{email}</span>
                    </p>

                    <div className="flex flex-col">
                         {serverResponse?.isError && <p className="text-[14px] font-inter-regular mb-3 text-red-500">{serverResponse.message}</p>}
                    </div>

                    <OTPInput
                         value={code}
                         onChange={setCode}
                         numInputs={6}
                         renderInput={(props) => <input {...props} />}
                         renderSeparator={<span></span>}
                         shouldAutoFocus={true}
                         inputStyle={{
                              border: isError ? "0.50px solid oklch(63.7% 0.237 25.331)" : "0.50px solid #e4e4e4",
                              fontFamily: 'inter-regular',
                              width: "54px",
                              height: "54px",
                              fontSize: "23px",
                              color: "#000000",
                              borderRadius: '5px',
                              fontWeight: "400",
                              caretColor: "black",
                              fontSizeAdjust: "20px",
                              marginRight: "10px",
                              outline: 'none'
                         }}
                    />

                    <button
                         onClick={handleSubmit}
                         className="px-8 mt-5 bg-[#181818] text-white font-inter-medium text-[14px] py-3 rounded-[7px] hover:bg-[#2a2a2a] transition-colors mb-6"
                    >
                         SUBMIT
                    </button>

                    <p className='font-inter-regular'>
                         ** Your verification code is valid for 10 minutes. Not received code? Check your spam folder.
                    </p>

                    <p className='font-inter-regular mt-2 cursor-pointer text-blue-600 hover:underline'>
                         Didn't receive it? Request a new code
                    </p>

               </div>
          </div>
     );
}
export default VerificationScreen;
import Logo from "../../assets/images/Text-Logo.svg";

const EmailVerificationModel = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-[430px] h-[500px] text-inter-regular">
        <img src={Logo} className="w-35" />
        <p className="text-[19px] font-inter-bold mt-6">Reset your password</p>
        <p className="text-[14px] mt-2 mb-6">
          Enter your email address and we'll send you a link to reset your
          password. You'll be back to your audio journey in no time.
        </p>
        <input
          placeholder="jhone.doe@example.com"
          className="border-b border-[#e4e4e4] w-full py-3 outline-none"
          autoFocus
        />
        <button className="mt-5 bg-[#212121] text-white text-sm py-2.5 px-4 rounded cursor-pointer">
          SEND VERIFICATION CODE
        </button>
        <p className="text-sm mt-5 text-gray-600">
          Check your email inbox. Click the link we sent to create your new
          password. You'll be automatically redirected to the password creation
          page.
        </p>
      </div>
    </div>
  );
};
export default EmailVerificationModel;

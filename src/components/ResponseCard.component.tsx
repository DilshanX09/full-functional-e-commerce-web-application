import { IoMdInformationCircleOutline } from "react-icons/io";

interface ResponseCardComponentProps {
     message: string | undefined;
     isError: boolean;
}

const ResponseCardComponent = ({ message, isError }: ResponseCardComponentProps) => {
     return (
          <p
               className={`${isError ? "text-red-500" : "text-green-500 bg-green-100 px-2 py-1.5"} text-[13px] mt-2 rounded-md font-inter-regular inline-flex items-center gap-2`}>
               {isError && <IoMdInformationCircleOutline className="text-lg" />}
               {message}
          </p>
     )
}

export default ResponseCardComponent;
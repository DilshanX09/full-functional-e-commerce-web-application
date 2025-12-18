import { IoMdInformationCircleOutline } from "react-icons/io";

interface ResponseCardComponentProps {
     message: string | undefined;
     isError: boolean;
     className?: string;
}

const ResponseCardComponent = ({ message, isError, className }: ResponseCardComponentProps) => {
     return (
          <p
               className={`${isError ? "text-red-500" : "text-green-400 bg-green-50 px-2 py-1.5 rounded-md"} ${className} text-[13px] my-2rounded-md font-inter-regular inline-flex items-center gap-2`}>
               {isError && <IoMdInformationCircleOutline className="text-lg" />}
               {message}
          </p>
     )
}

export default ResponseCardComponent;
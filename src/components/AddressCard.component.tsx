import type { UserAddress } from "../types/User.type";

interface AddressCardProps {
  address: UserAddress;
  index: number;
  className?: string;
  editable?: boolean;
  onEdit?: (addressId: number) => void;
}

const AddressCardComponent = ({
  address,
  index,
  onEdit,
  className,
  editable = true,
}: AddressCardProps) => {
  return (
    <div
      key={index}
      className={`p-4 rounded-lg ${className} ${
        address.isPrimary
          ? "border-2 border-black bg-gray-50"
          : "border border-gray-200"
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        {address.isPrimary ? (
          <span className="px-2.5 py-1.5 bg-black text-white text-[13px] font-inter-regular rounded">
            Default
          </span>
        ) : (
          <span className="py-1.5 text-gray-700 text-[13px] font-inter-regular rounded">
            Address {index + 1}
          </span>
        )}
        {editable && onEdit && (
          <button
            className="text-gray-500 font-inter-regular hover:text-gray-700 underline cursor-pointer"
            onClick={() => onEdit(address.id)}
          >
            Edit
          </button>
        )}
      </div>

      <p className="font-inter-medium text-[14px] text-gray-900 mt-3">
        {address.lineTwo ? address.lineTwo : address.lineOne}
      </p>
      <p className="text-gray-600 font-inter-regular text-[13px] mt-2">
        {address.lineOne}
        <br />
        {address.cityName}, {address.provinceName} {address.postalCode}
      </p>
      <p className="text-gray-600 font-inter-regular text-[13px] mt-2">
        Phone: {address.mobile}
      </p>
    </div>
  );
};

export default AddressCardComponent;

interface QuantityComponentProps {
     quantity?: number;
     onIncrease?: () => void;
     onDecrease?: () => void;
}

export default function QuantityComponent({ quantity = 1, onIncrease, onDecrease }: QuantityComponentProps) {
     return (
          <div className='flex items-center'>
               <button
                    onClick={onDecrease}
                    className="w-10 h-10 border border-gray-200 text-[15px] rounded-l-lg flex items-center justify-center cursor-pointer">-</button>
               <input
                    min="1"
                    disabled
                    value={quantity}
                    className="w-10 h-10 text-[14px] border-t border-b border-gray-200 text-center focus:outline-none"
               />
               <button
                    onClick={onIncrease}
                    className="w-10 h-10 border border-gray-200 text-[15px] rounded-r-lg flex items-center justify-center cursor-pointer">+</button>
          </div>
     )
}
interface FilterCheckboxProps {
     label: string;
     checked: boolean;
     onChange: () => void;
}

const FilterCheckbox = ({ label, checked, onChange }: FilterCheckboxProps) => {
     return (
          <div className="flex items-center gap-3 cursor-pointer" onClick={onChange}>
               <div
                    className={`size-[16px] rounded-sm border border-[gainsboro] flex items-center justify-center transition-colors ${checked ? 'bg-[#33363F]' : 'bg-neutral-100'
                         }`}
               >
                    {checked && (
                         <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12">
                              <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                         </svg>
                    )}
               </div>
               <p className="font-inter-regular text-[14px] text-black">{label}</p>
          </div>
     );
}

export default FilterCheckbox;
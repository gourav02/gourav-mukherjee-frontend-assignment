import { useState, useRef, useEffect } from 'react';
import checkIcon from '../icons/check.svg';
import chevronIcon from '../icons/chevron.svg';

interface CustomDropdownProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  icon?: string;
  placeholder?: string;
}

export const CustomDropdown = ({ value, options, onChange, icon, placeholder }: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors min-w-[200px]"
      >
        <div className="flex items-center gap-2">
          {icon && (
            <img src={icon} alt="" className="w-4 h-4" />
          )}
          <span className="text-gray-700">{value || placeholder}</span>
        </div>
        <img 
          src={chevronIcon} 
          alt="Dropdown arrow" 
          className={`w-4 h-4 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-[400px] overflow-y-auto">
          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSelect(option)}
              className={`w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors flex items-center justify-between ${
                value === option ? 'bg-gray-50' : ''
              }`}
            >
              <span className={`text-sm ${value === option ? 'font-medium text-gray-900' : 'text-gray-700'}`}>
                {option}
              </span>
              {value === option && (
                <img src={checkIcon} alt="Selected" className="w-4 h-4 text-blue-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

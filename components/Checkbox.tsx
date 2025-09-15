
import React from 'react';

interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ id, label, checked, onChange }) => {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 appearance-none border-2 border-yellow-400 cursor-pointer checked:bg-yellow-400"
      />
      <label htmlFor={id} className="ml-3 text-md cursor-pointer select-none">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;

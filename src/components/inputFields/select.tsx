"use client";

import React, { ChangeEvent } from "react";

interface Props {
  children: React.ReactNode;
  value: string;
  setValue: Function;
  label: string;
  isRequired?: boolean;
  id: string;
}

const SelectField: React.FC<Props> = ({
  children,
  value,
  setValue,
  label,
  isRequired = false,
  id,
}) => {
  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <div className="w-full">
      {/* <label htmlFor={id} className="text-sm font-medium text-grey_one-500">
        {label}
      </label> */}
      <select
        id={id}
        name={id}
        title={label}
        value={value}
        required={isRequired}
        onChange={(e) => setValue(e.target.value)}
        className="w-full p-4 rounded-[4px] mt-3 border-b border-gray-300 bg-gray-200/15 focus:border-b-2 focus:border-primary-500"
      >
        <option value={""} className=" text-gray-300">
          {label?.toUpperCase()}
        </option>
        {children}
      </select>
    </div>
  );
};

export default SelectField;

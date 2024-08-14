"use client";

import React, { ChangeEvent, useCallback } from "react";

interface Props {
  setValue: Function;
  label: string;
  isRequired: boolean;
  id: string;
  placeholder: string;
  name?: string;
}

const FileField: React.FC<Props> = ({
  setValue,
  label,
  isRequired,
  name,
  id,
  placeholder,
}) => {
  const addUpload = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files;
    setValue(uploadedFile);
  }, []);

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-grey_one-500">
        {label}
      </label>
      <input
        id={id}
        name={name}
        placeholder={placeholder}
        required={isRequired}
        type="file"
        accept="*"
        onChange={(e) => addUpload(e)}
        className="w-full p-4 rounded-[4px] mt-3 border-b border-gray-300 bg-gray-200/15 focus:border-b-2 focus:border-primary-500"
      />
    </div>
  );
};

export default FileField;

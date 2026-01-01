import React from "react";
import { useFormData } from "../../../context/FormContext";

export interface Step3Props {
  next: () => void;
  prev: () => void;
}

export const Step3Upload: React.FC<Step3Props> = ({ next, prev }) => {
  const { updateField } = useFormData();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;  // convert undefined → null
    updateField("file", file);
  };

  return (
    <>
      <input type="file" onChange={handleFileChange} />
      <button type="button" onClick={prev}>Back</button>
      <button type="button" onClick={next}>Next</button>
    </>
  );
};

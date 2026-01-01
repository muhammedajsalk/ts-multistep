import React from "react";
import { useFormData } from "../../../context/FormContext";

export interface Step4Props {
  prev: () => void;
}

const Step4Preview: React.FC<Step4Props> = ({ prev }) => {
  const { data } = useFormData();

  const submitAll = async () => {
    const form = new FormData();

    // append safely by checking type
    Object.entries(data).forEach(([key, value]) => {
      if (value instanceof File) {
        form.append(key, value);
      } else if (typeof value === "string") {
        form.append(key, value);
      } else if (value === null) {
        form.append(key, "");
      }
    });

    alert("Form Submitted (Check Network)");
  };

  return (
    <div>
      <pre>{JSON.stringify(data, null, 2)}</pre>

      <button type="button" onClick={prev}>
        Back
      </button>
      <button type="button" onClick={submitAll}>
        Submit
      </button>
    </div>
  );
};

export default Step4Preview;

import { yupResolver } from '@hookform/resolvers/yup';
import React from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form';
import * as Yup from "yup";
import { useFormData } from '../../../context/FormContext';

export interface step1Props {
  next: () => void;
  prev:()=>void;
}

interface Step2FormValues {
  address?: string;
  age: string;
}

const schema = Yup.object().shape({
  address: Yup.string().optional(),
  age: Yup.string().required("age is required"),
});

const Step2Address: React.FC<step1Props> = ({ next, prev }) => {
  const { data, updateField } = useFormData();

  const { register, handleSubmit, formState: { errors } } = useForm<Step2FormValues>({
    resolver: yupResolver(schema) as any,  // avoids resolver mismatch TS error
    defaultValues: data as Partial<Step2FormValues>
  });

  const onSubmit: SubmitHandler<Step2FormValues> = (values) => {
    updateField("address", values.address ?? "");
    updateField("age", values.age);
    next();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("address")} placeholder="address" />
      <p className="text-red-600">{errors.address?.message}</p>

      <input {...register("age")} placeholder="age" />
      <p className="text-red-600">{errors.age?.message}</p>

      <button type="submit">next</button>
    </form>
  );
};

export default Step2Address;

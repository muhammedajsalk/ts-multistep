import { yupResolver } from '@hookform/resolvers/yup'
import React from 'react'
import { useForm ,type SubmitHandler} from 'react-hook-form'
import * as Yup from "yup";
import { useFormData } from '../../../context/FormContext';

export interface step1Props{
  next:()=>void;
}

interface step1FormValues{
  name:string,
  email:string
}

const schema = Yup.object().shape({
  name: Yup.string().required("name is required"),
  email: Yup.string().email().required("email is required")
})



const Step1Basic:React.FC<step1Props>=({ next })=> {
  const { data, updateField } = useFormData()

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: data
  })

  const onSubmit:SubmitHandler<step1FormValues>=(values)=>{
    updateField("name",values.name);
    updateField("email",values.email);
    next()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} placeholder='Name'/>
       <p className="text-red-600">{errors.name?.message}</p>
      <input {...register('email')} placeholder='Email' />
      <p className="text-red-600">{errors.email?.message}</p>
      <button type="submit">Next</button>
    </form>
  )
}

export default Step1Basic
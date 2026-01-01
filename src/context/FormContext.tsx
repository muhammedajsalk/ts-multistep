import { createContext, useContext, useState, type ReactNode } from "react"

interface FormData{
  name:string,
  email:string,
  age:string,
  address:string,
  file:File|null
}

interface FormContextType{
    data:FormData,
    updateField:(key:keyof FormData,value:string|File|null)=>void
}

const FormContext = createContext<FormContextType|undefined>(undefined);

export const FormProvider = ({ children }:{children:ReactNode}) => {
    const [data, setData] = useState<FormData>({
        name: "",
        email: "",
        age: "",
        address: "",
        file: null
    })

    const updateField = (key: keyof FormData, value: string | File | null) => {
        setData(prev => ({...prev, [key]: value}))
}

return (
    <FormContext.Provider value={{ data, updateField }}>
        {children}
    </FormContext.Provider>
)
}

export const useFormData = () => {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("useFormData must be used inside FormProvider");
  return ctx;
};

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type FormInputProps = {
  name: string;
  type: string;
  label?: string;  //can be optional property
  defaultValue?: string;
  placeholder?: string;
}

const FormInput = (props: FormInputProps) => {
  const { name, type, label, defaultValue, placeholder } = props;
  return (
    <div className='mb-2 flex flex-col gap-1'>
      <Label htmlFor={name}> {label} </Label>

      <Input
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
      />
    </div>
  )
}

export default FormInput
import React from 'react'
import {useForm} from 'react-hook-form'
const useRegister = () => {
  const { control, handleSubmit, formState: { errors } } = useForm({})
  return {
    control,
    handleSubmit,
    errors
  };
}

export default useRegister
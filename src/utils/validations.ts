import * as yup from 'yup';

export const petFormSchema = yup.object({
  name: yup.string().required('Pet name is required'),

  breed: yup.string().required('Breed is required'),

  age: yup
    .string()
    .required('Age is required')
    .matches(/^[0-9]+$/, 'Age must be a number'),

  price: yup
    .string()
    .required('Price is required')
    .matches(/^[0-9]+$/, 'Price must be a number'),
});

export type PetFormErrors = {
  name: string;
  breed: string;
  age: string;
  price: string;
};

export const getValidationErrors = (
  error: yup.ValidationError,
): PetFormErrors => {
  const defaultErrors: PetFormErrors = {
    name: '',
    breed: '',
    age: '',
    price: '',
  };

  return error.inner.reduce((acc, curr) => {
    if (curr.path) {
      acc[curr.path as keyof PetFormErrors] = curr.message;
    }
    return acc;
  }, defaultErrors);
};

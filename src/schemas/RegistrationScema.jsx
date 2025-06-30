import * as Yup from "yup";
export const RegistrationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .max(10, "Password must be at most 10 characters")
    .required("Password is required"),
});
   
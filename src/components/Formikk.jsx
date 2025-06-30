import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { RegistrationSchema } from './../schemas/RegistrationScema';

const Formik = () => {
	const formik = useFormik({
		initialValues: { name: "", email: "", password: "" },
		RegistrationSchema,
		onSubmit: (values) => {
			handleSubmit(values)  
		},
	});

    const handleSubmit =(values) =>{
        console.log(values)
        formik.resetForm();
    }

	return (
		<form onSubmit={formik.handleSubmit} className="space-y-4">
			<div>
				<input
					type="text"
					name="name"
					placeholder="Name"
					value={formik.values.name}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
					className="border p-2 w-full"
				/>

				{formik.touched.name && formik.errors.name && (
					<p className="text-red-500">{formik.errors.name}</p>
				)}
			</div>
			<div>
				<input
					type="email"
					name="email"
					placeholder="Email"
					value={formik.values.email}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
					className="border p-2 w-full"
				/>
				{formik.touched.email && formik.errors.email && (
					<p className="text-red-500">{formik.errors.email}</p>
				)}
			</div>
			<div>
				<input
					type="password"
					name="password"
					placeholder="Password"
					value={formik.values.password}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
					className="border p-2 w-full"
				/>
				{formik.touched.password && formik.errors.password && (
					<p className="text-red-500">{formik.errors.password}</p>
				)}
			</div>
			<button type="submit" className="bg-blue-500 text-white p-2 w-full">
				Submit
			</button>
		</form>
	);
};

export default Formik;

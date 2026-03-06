import { useFormik } from "formik";
import * as yup from "yup";
import axios from "axios";
import type { FC } from "react";

interface LoginProps {
  onSuccess: (success: boolean) => void;
}

export const Login: FC<LoginProps> = (props) => {
  const { onSuccess } = props;
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: yup.object({
      email: yup.string().email("Invalid email").required(),
      password: yup.string().required("Password is required."),
    }),
    onSubmit: async (value) => {
      const tokens = await axios.post(
        "http://localhost:3000/auth/login",
        value,
      );
      localStorage.setItem("access_token", tokens.data.access_token);
      onSuccess(true);
    },
  });

  return (
    <form action="" onSubmit={formik.handleSubmit}>
      <label htmlFor="email">Email</label>
      <input
        type="email"
        name="email"
        id="email"
        style={{ marginLeft: "1rem", marginTop: "1rem" }}
        value={formik.values.email}
        onChange={formik.handleChange}
        aria-label="email"
      />
      <input
        type="password"
        name="password"
        id="password"
        style={{ marginLeft: "1rem", marginTop: "1rem" }}
        value={formik.values.password}
        onChange={formik.handleChange}
        aria-label="password"
      />

      <button type="submit" name="Submit" style={{ marginTop: "1rem" }}>
        Submit
      </button>
      {formik.errors.email && <h4>{formik.errors.email}</h4>}
      {formik.errors.password && <h4>{formik.errors.password}</h4>}
    </form>
  );
};

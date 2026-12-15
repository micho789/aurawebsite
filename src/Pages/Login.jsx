import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { useToken } from "../Context/TokenContext";

const labelCls = "mb-1 block px-2 text-sm font-bold text-gold-dark";
const inputCls = "field border-gold focus:border-gold-dark";

export default function Login() {
  const { login, isAuthenticated } = useToken();
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const from = useLocation().state?.from || "/";

  const formik = useFormik({
    initialValues: { email: "", password: "", remember: true },
    validationSchema: Yup.object({
      email: Yup.string().email("Enter a valid email").required("Email is required"),
      password: Yup.string().min(6, "Use at least 6 characters").required("Password is required"),
    }),
    onSubmit: (values) => {
      const result = login(values);
      if (!result.ok) return setError(result.message);
      toast.success(`Welcome back, ${result.user.name.split(" ")[0]}`);
      navigate(from, { replace: true });
    },
  });

  if (isAuthenticated && !formik.isSubmitting && !formik.submitCount) return <Navigate to="/" replace />;

  return (
    <section className="container-x grid place-items-center py-14 md:py-20">
      <Helmet><title>Login | Aura</title></Helmet>
      <form
        onSubmit={formik.handleSubmit}
        noValidate
        className="w-full max-w-md space-y-5 rounded-3xl border border-gold/70 bg-white p-8 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.6)] md:p-10"
      >
        <h1 className="text-4xl text-gold">Login</h1>
        {error && <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}

        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input id="email" type="email" autoComplete="email" className={inputCls} {...formik.getFieldProps("email")} />
          {formik.touched.email && formik.errors.email && <p className="field-error">{formik.errors.email}</p>}
        </div>

        <div>
          <label htmlFor="password" className={labelCls}>Password</label>
          <div className="relative">
            <input id="password" type={show ? "text" : "password"} autoComplete="current-password" className={`${inputCls} pr-12`} {...formik.getFieldProps("password")} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-4 text-muted">
              {show ? <HiEyeOff size={20} /> : <HiEye size={20} />}
            </button>
          </div>
          {formik.touched.password && formik.errors.password && <p className="field-error">{formik.errors.password}</p>}
        </div>

        <div className="flex items-center justify-between gap-3 px-2 text-sm">
          <label className="flex cursor-pointer items-center gap-2 font-medium text-gold-dark">
            <input
              type="checkbox"
              name="remember"
              checked={formik.values.remember}
              onChange={formik.handleChange}
              className="h-4 w-4 cursor-pointer rounded border-gold text-gold accent-gold focus:ring-gold-dark focus:ring-offset-0"
            />
            Keep me signed in
          </label>
          <Link to="/forget-password" className="text-gold-dark hover:underline">Forgot password?</Link>
        </div>

        <button type="submit" className="btn-gold text-white w-full">Login</button>
        <p className="text-center text-sm text-muted">New to Aura? <Link to="/register" className="font-medium text-gold-dark underline">Create an account</Link></p>
      </form>
    </section>
  );
}
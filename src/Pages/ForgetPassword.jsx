import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useToken } from "../Context/TokenContext";

const labelCls = "mb-1 block px-2 text-sm font-bold text-gold-dark";
const inputCls = "field border-gold focus:border-gold-dark";

export default function ForgetPassword() {
  const { resetPassword } = useToken();
  const [sent, setSent] = useState("");

  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({ email: Yup.string().email("Enter a valid email").required("Email is required") }),
    onSubmit: ({ email }) => {
      resetPassword(email); // simulated: same message whether or not the account exists
      setSent(email);
      toast.success("Reset link sent (simulated)");
    },
  });

  return (
    <section className="container-x grid place-items-center py-14 md:py-20">
      <Helmet><title>Reset password | Aura</title></Helmet>
      <div className="w-full max-w-md space-y-5 rounded-3xl border border-gold/70 bg-white p-8 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.6)] md:p-10">
        <h1 className="text-4xl text-gold-dark">Reset your password</h1>
        {sent ? (
          <>
            <p>If an account exists for <strong className="text-gold-dark">{sent}</strong>, a reset link is on its way. This is a demo, so no email is sent.</p>
            <Link to="/login" className="btn-dark w-full">Back to login</Link>
          </>
        ) : (
          <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
            <p className="text-muted">Enter your email and we will send you a reset link.</p>
            <div>
              <label htmlFor="email" className={labelCls}>Email</label>
              <input id="email" type="email" autoComplete="email" className={inputCls} {...formik.getFieldProps("email")} />
              {formik.touched.email && formik.errors.email && <p className="field-error">{formik.errors.email}</p>}
            </div>
            <button type="submit" className="btn-gold text-white w-full">Send reset link</button>
            <Link to="/login" className="block text-center text-sm font-medium text-gold-dark hover:underline">Back to login</Link>
          </form>
        )}
      </div>
    </section>
  );
}
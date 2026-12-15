import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { HiEye, HiEyeOff, HiChevronDown } from "react-icons/hi";
import { useToken } from "../Context/TokenContext";

const today = new Date().toISOString().split("T")[0];
const genders = ["Male", "Female"];

export default function Register() {
  const { register } = useToken();
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { firstName: "", lastName: "", email: "", phone: "", gender: "", dob: "", password: "", confirm: "" },
    validationSchema: Yup.object({
      firstName: Yup.string().trim().min(2, "Enter your first name").required("First name is required"),
      lastName: Yup.string().trim().min(2, "Enter your last name").required("Last name is required"),
      email: Yup.string().email("Enter a valid email").required("Email is required"),
      phone: Yup.string().matches(/^\+?[0-9\s-]{8,15}$/, "Enter a valid phone number").required("Phone number is required"),
      gender: Yup.string().oneOf(genders, "Select your gender").required("Select your gender"),
      dob: Yup.date()
        .typeError("Enter a valid date")
        .max(new Date(), "Date of birth cannot be in the future")
        .min(new Date("1900-01-01"), "Enter a valid date")
        .required("Date of birth is required"),
      password: Yup.string().min(6, "Use at least 6 characters").matches(/[A-Za-z]/, "Include a letter").matches(/[0-9]/, "Include a number").required("Password is required"),
      confirm: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Confirm your password"),
    }),
    onSubmit: ({ firstName, lastName, email, phone, gender, dob, password }) => {
      const result = register({
        // "name" is kept so the rest of the app (Navbar, orders...) keeps working
        name: `${firstName.trim()} ${lastName.trim()}`,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email,
        phone: phone.trim(),
        gender,
        dob,
        password,
      });
      if (!result.ok) return setError(result.message);
      toast.success("Account created. Please log in.");
      navigate("/login");
    },
  });

  const err = (name) => formik.touched[name] && formik.errors[name] && <p className="field-error">{formik.errors[name]}</p>;

  // plain function (not a component) so inputs keep focus while typing
  const field = ({ name, label, type = "text", auto, children }) => (
    <div>
      <label htmlFor={name} className="mb-1 block px-2 text-sm font-bold text-gold-dark">{label}</label>
      <div className="relative">
        <input id={name} type={type} autoComplete={auto} className="field border-gold pr-12 focus:border-gold-dark" {...formik.getFieldProps(name)} {...(name === "dob" ? { max: today } : {})} />
        {children}
      </div>
      {err(name)}
    </div>
  );

  const eye = (
    <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide passwords" : "Show passwords"} className="absolute inset-y-0 right-4 text-muted">
      {show ? <HiEyeOff size={20} /> : <HiEye size={20} />}
    </button>
  );

  return (
    <section className="container-x grid place-items-center mb-3">
      <Helmet><title>Create account | Aura</title></Helmet>
      <form onSubmit={formik.handleSubmit} noValidate className="w-full max-w-lg space-y-5 rounded-3xl border border-gold/70 bg-white p-8 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.6)] md:p-10">
        <h1 className="text-4xl text-gold-dark">Create your account</h1>
        {error && <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}

        <div className="grid gap-5 sm:grid-cols-2">
          {field({ name: "firstName", label: "First name", auto: "given-name" })}
          {field({ name: "lastName", label: "Last name", auto: "family-name" })}
        </div>

        {field({ name: "email", label: "Email", type: "email", auto: "email" })}
        {field({ name: "phone", label: "Phone number", type: "tel", auto: "tel" })}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="gender" className="mb-1 block px-2 text-sm font-bold text-gold-dark">Gender</label>
            <div className="relative">
              <select id="gender" className="field appearance-none border-gold bg-none pr-12 focus:border-gold-dark" {...formik.getFieldProps("gender")}>
                <option value="">Select gender</option>
                {genders.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            {err("gender")}
          </div>
          {field({ name: "dob", label: "Date of birth", type: "date", auto: "bday" })}
        </div>

        {field({ name: "password", label: "Password", type: show ? "text" : "password", auto: "new-password", children: eye })}
        {field({ name: "confirm", label: "Confirm password", type: show ? "text" : "password", auto: "new-password", children: eye })}

        <button type="submit" className="btn-gold w-full text-white">Create account</button>
        <p className="text-center text-sm text-muted">Already registered? <Link to="/login" className="text-gold-dark underline">Login</Link></p>
      </form>
    </section>
  );
}
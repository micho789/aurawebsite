import { Helmet } from "react-helmet";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useCart, saveOrder } from "../Context/CartContext";
import { useToken } from "../Context/TokenContext";
import { money } from "../Components/ProductItem";

const governorates = [
  "Cairo", "Giza", "Alexandria", "Qalyubia", "Port Said", "Suez", "Dakahlia", "Sharqia", "Gharbia", "Monufia",
  "Beheira", "Kafr El Sheikh", "Damietta", "Ismailia", "Fayoum", "Beni Suef", "Minya", "Assiut", "Sohag", "Qena",
  "Luxor", "Aswan", "Red Sea", "New Valley", "Matrouh", "North Sinai", "South Sinai",
];

const phoneRule = /^[+]?[0-9\s-]{8,15}$/;

const schema = Yup.object({
  country: Yup.string().oneOf(["Egypt"]).required(),
  firstName: Yup.string().trim().min(2, "Enter your first name").required("First name is required"),
  lastName: Yup.string().trim().min(2, "Enter your last name").required("Last name is required"),
  address: Yup.string().trim().min(8, "Enter your full street address").required("Address is required"),
  apartment: Yup.string().trim(),
  governorate: Yup.string().oneOf(governorates, "Select your governorate").required("Select your governorate"),
  phone: Yup.string().matches(phoneRule, "Enter a valid phone number").required("Phone number is required"),
  whatsapp: Yup.string().matches(phoneRule, "Enter a valid WhatsApp number").required("WhatsApp number is required"),
  payment: Yup.string().oneOf(["Cash on Delivery", "Card"]).required(),
  cardNumber: Yup.string().when("payment", { is: "Card", then: (s) => s.matches(/^[0-9\s]{16,19}$/, "Enter a 16-digit card number").required("Card number is required") }),
});

// No visible labels: the hint lives inside the input (placeholder). A screen-reader-only label keeps it accessible.
const Field = ({ formik, name, placeholder, type = "text", ...rest }) => {
  const error = formik.touched[name] && formik.errors[name];
  return (
    <div>
      <label htmlFor={name} className="sr-only">{placeholder}</label>
      <input id={name} type={type} placeholder={placeholder} className="field border-gold focus:border-gold-dark" {...formik.getFieldProps(name)} {...rest} aria-invalid={Boolean(error)} />
      {error && <p className="field-error">{formik.errors[name]}</p>}
    </div>
  );
};

const Select = ({ formik, name, placeholder, options }) => {
  const error = formik.touched[name] && formik.errors[name];
  const empty = !formik.values[name];
  return (
    <div>
      <label htmlFor={name} className="sr-only">{placeholder}</label>
      <select id={name} className={`field border-gold focus:border-gold-dark ${empty ? "text-muted" : "text-ink"}`} {...formik.getFieldProps(name)} aria-invalid={Boolean(error)}>
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((o) => <option key={o} value={o} className="text-ink">{o}</option>)}
      </select>
      {error && <p className="field-error">{formik.errors[name]}</p>}
    </div>
  );
};

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const { user } = useToken();
  const navigate = useNavigate();

  const [nameFirst = "", ...nameRest] = (user?.name || "").split(" ");

  const formik = useFormik({
    initialValues: {
      country: "Egypt",
      firstName: user?.firstName || nameFirst,
      lastName: user?.lastName || nameRest.join(" "),
      address: "",
      apartment: "",
      governorate: "",
      phone: user?.phone || "",
      whatsapp: "",
      payment: "Cash on Delivery",
      cardNumber: "",
    },
    validationSchema: schema,
    onSubmit: (v, { setSubmitting }) => {
      const order = {
        id: `AU-${Date.now().toString().slice(-8)}`,
        date: new Date().toISOString(),
        items: items.map(({ id, name, brand, image, price, size, quantity }) => ({ id, name, brand, image, price, size, quantity })),
        total, payment: v.payment, status: "Pending",
        customer: {
          fullName: `${v.firstName.trim()} ${v.lastName.trim()}`,
          firstName: v.firstName.trim(),
          lastName: v.lastName.trim(),
          email: user.email,
          phone: v.phone,
          whatsapp: v.whatsapp,
          country: v.country,
          governorate: v.governorate,
          city: v.governorate, // kept so existing order screens that read "city" still work
          address: v.address,
          apartment: v.apartment.trim(),
        },
      };
      try {
        saveOrder(user.email, order);
        clearCart();
        toast.success(`Order ${order.id} placed. Thank you!`);
        navigate("/orders", { replace: true });
      } catch {
        toast.error("We could not save your order. Please try again.");
        setSubmitting(false);
      }
    },
  });

  if (!items.length && !formik.isSubmitting && !formik.submitCount) return <Navigate to="/cart" replace />;

  const card = "rounded-3xl border border-gold/30 bg-white p-5 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.25)] lg:p-8";

  return (
    <section className="container-x py-10 ">
      <Helmet><title>Checkout | Aura</title></Helmet>
      <h1 className="text-4xl md:text-5xl text-gold-dark">Checkout</h1>
      <form onSubmit={formik.handleSubmit} noValidate className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className={`space-y-4 ${card}`}>
          <h2 className="text-2xl text-gold-dark">Delivery information</h2>

          <Select formik={formik} name="country" options={["Egypt"]} />

          <div className="grid gap-4 lg:grid-cols-2">
            <Field formik={formik} name="firstName" placeholder="First name" autoComplete="given-name" />
            <Field formik={formik} name="lastName" placeholder="Last name" autoComplete="family-name" />
          </div>

          <Field formik={formik} name="address" placeholder="Address" autoComplete="address-line1" />
          <Field formik={formik} name="apartment" placeholder="Apartment, suite, etc. (optional)" autoComplete="address-line2" />

          <Select formik={formik} name="governorate" placeholder="Governorate" options={governorates} />

          <div className="grid gap-4 lg:grid-cols-2">
            <Field formik={formik} name="phone" placeholder="Phone number" type="tel" autoComplete="tel" />
            <Field formik={formik} name="whatsapp" placeholder="WhatsApp number" type="tel" />
          </div>

          <fieldset className="pt-2">
            <legend className="mb-2 px-2 text-sm font-bold text-gold-dark">Payment method</legend>
            <div className="flex flex-wrap gap-3">
              {["Cash on Delivery", "Card"].map((m) => (
                <label key={m} className={`flex cursor-pointer items-center gap-2 rounded-full border px-5 py-3 text-sm transition ${formik.values.payment === m ? "border-gold bg-gold/10 text-ink" : "border-gold/40 text-ink hover:bg-gold/5"}`}>
                  <input type="radio" name="payment" value={m} checked={formik.values.payment === m} onChange={formik.handleChange} className="h-4 w-4 border-gold text-gold accent-gold focus:ring-gold-dark focus:ring-offset-0" />
                  {m === "Card" ? "Card (simulation)" : m}
                </label>
              ))}
            </div>
          </fieldset>
          {formik.values.payment === "Card" && <Field formik={formik} name="cardNumber" placeholder="Card number (demo, no charge): 4242 4242 4242 4242" inputMode="numeric" />}
        </div>

        <aside className={`self-start ${card}`}>
          <h2 className="text-2xl">Order summary</h2>
          <ul className="mt-4 divide-y divide-gold/20 text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-3 py-2"><span>{i.name} ({i.size}) × {i.quantity}</span><span className="font-medium text-gold-dark">{money(i.price * i.quantity)}</span></li>
            ))}
          </ul>
          <dl className="mt-3 space-y-2 border-t border-gold/30 pt-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? money(shipping) : "Free"}</dd></div>
            <div className="flex justify-between text-base font-medium text-gold-dark"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>
          <button type="submit" disabled={formik.isSubmitting} className="btn mt-5 w-full bg-gold text-white hover:bg-gold-dark">Place order</button>
          <Link to="/cart" className="mt-3 block text-center text-sm font-medium text-gold-dark hover:underline">Back to cart</Link>
        </aside>
      </form>
    </section>
  );
}
import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[A-Za-z0-9_]+$/;
const NAME_PATTERN = /^[A-Za-z\s]+$/;
const MOBILE_PATTERN = /^\d{10}$/;

const FIELDS = [
  { name: "name", label: "Name", type: "text" },
  { name: "username", label: "UserName", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "mobile", label: "Mobile", type: "tel" },
];

const validate = (formData, consent) => {
  const errors = {};

  if (!formData.name.trim()) {
    errors.name = "Field is required";
  } else if (!NAME_PATTERN.test(formData.name.trim())) {
    errors.name = "Name should contain only letters and spaces.";
  }

  if (!formData.username.trim()) {
    errors.username = "Field is required";
  } else if (/\s/.test(formData.username)) {
    errors.username = "Username cannot contain whitespace.";
  } else if (!USERNAME_PATTERN.test(formData.username)) {
    errors.username = "Letters, numbers, and underscores only.";
  }

  if (!formData.email.trim()) {
    errors.email = "Field is required";
  } else if (!EMAIL_PATTERN.test(formData.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!formData.mobile.trim()) {
    errors.mobile = "Field is required";
  } else if (!MOBILE_PATTERN.test(formData.mobile)) {
    errors.mobile = "Mobile number must be exactly 10 digits.";
  }

  if (!consent) {
    errors.consent = "Check this box if you want to proceed";
  }

  return errors;
};

const RegistrationForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(formData, consent));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData, consent);
    setErrors(validationErrors);
    setTouched({ name: true, username: true, email: true, mobile: true });
    if (Object.keys(validationErrors).length === 0) {
      onSuccess(formData);
    }
  };

  const inputClass = (name) =>
    `w-full rounded-md border bg-surface-card px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:ring-2 ${
      touched[name] && errors[name]
        ? "border-red-500 focus:ring-red-500/20"
        : "border-surface-border focus:ring-brand-500/30 focus:border-brand-500"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {FIELDS.map(({ name, label, type }) => (
        <div key={name}>
          <input
            id={name}
            type={type}
            placeholder={label}
            value={formData[name]}
            onChange={handleChange(name)}
            onBlur={handleBlur(name)}
            className={inputClass(name)}
          />
          {touched[name] && errors[name] && (
            <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
          )}
        </div>
      ))}

      <div>
        <label className="flex items-start gap-2 text-xs text-white/60">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (touched.name) setErrors(validate(formData, e.target.checked));
            }}
            className="mt-0.5 h-3.5 w-3.5 rounded border-surface-border bg-surface-card accent-brand-500"
          />
          Share my registration data with Superapp
        </label>
        {touched.name && errors.consent && (
          <p className="mt-1 text-xs text-red-500">{errors.consent}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-brand-500 py-2.5 text-sm font-bold uppercase tracking-wide text-black transition hover:bg-brand-400 active:scale-[0.99]"
      >
        Sign Up
      </button>

      <p className="text-center text-[12px] leading-relaxed text-white/40">
        By clicking on Sign up, you agree to Superapp{" "}
        <span className="text-brand-400">Terms and Conditions of Use</span>
        <br />
        To learn more about how Superapp collects, uses, shares and protects your
        personal data please head Superapp{" "}
        <span className="text-brand-400">Privacy Policy</span>
      </p>
    </form>
  );
};

export default RegistrationForm;
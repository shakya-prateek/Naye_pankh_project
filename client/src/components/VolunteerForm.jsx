import { useState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import api from "../lib/api.js";

const interests = [
  "Education",
  "Fundraising",
  "Social Media",
  "Event Management",
  "Content Writing",
  "Technical Support",
];
const availabilities = ["Weekdays", "Weekends", "Flexible"];
const initialForm = {
  name: "",
  email: "",
  phone: "",
  city: "",
  college: "",
  interest: "",
  availability: "",
  message: "",
};

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email.";
  }
  if (!/^[+]?[\d\s()-]{7,20}$/.test(form.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!form.city.trim()) errors.city = "City is required.";
  if (!form.college.trim()) errors.college = "This field is required.";
  if (!form.interest) errors.interest = "Please select an interest.";
  if (!form.availability) {
    errors.availability = "Please select your availability.";
  }
  if (form.message.trim().length < 10) {
    errors.message = "Please share at least 10 characters.";
  }
  return errors;
}

export default function VolunteerForm({ onToast }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post("/volunteers/register", form);
      setForm(initialForm);
      setErrors({});
      onToast({ type: "success", message: data.message });
    } catch (error) {
      setErrors(error.response?.data?.errors || {});
      onToast({
        type: "error",
        message:
          error.response?.data?.message ||
          "We could not submit your application. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (name) =>
    `field-input ${errors[name] ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`;

  return (
    <form
      onSubmit={submit}
      noValidate
      className="volunteer-form grid gap-x-8 gap-y-6 sm:grid-cols-2"
    >
      <div>
        <label className="field-label" htmlFor="name">
          Full name
        </label>
        <input
          className={fieldClass("name")}
          id="name"
          name="name"
          value={form.name}
          onChange={update}
          placeholder="Your full name"
        />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor="email">
          Email address
        </label>
        <input
          className={fieldClass("email")}
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          placeholder="you@example.com"
        />
        {errors.email && <p className="field-error">{errors.email}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor="phone">
          Phone number
        </label>
        <input
          className={fieldClass("phone")}
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={update}
          placeholder="+91 98765 43210"
        />
        {errors.phone && <p className="field-error">{errors.phone}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor="city">
          City
        </label>
        <input
          className={fieldClass("city")}
          id="city"
          name="city"
          value={form.city}
          onChange={update}
          placeholder="Your city"
        />
        {errors.city && <p className="field-error">{errors.city}</p>}
      </div>
      <div className="sm:col-span-2">
        <label className="field-label" htmlFor="college">
          College or organization
        </label>
        <input
          className={fieldClass("college")}
          id="college"
          name="college"
          value={form.college}
          onChange={update}
          placeholder="Where do you study or work?"
        />
        {errors.college && <p className="field-error">{errors.college}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor="interest">
          Area of interest
        </label>
        <select
          className={fieldClass("interest")}
          id="interest"
          name="interest"
          value={form.interest}
          onChange={update}
        >
          <option value="">Select an area</option>
          {interests.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errors.interest && <p className="field-error">{errors.interest}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor="availability">
          Availability
        </label>
        <select
          className={fieldClass("availability")}
          id="availability"
          name="availability"
          value={form.availability}
          onChange={update}
        >
          <option value="">Select availability</option>
          {availabilities.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errors.availability && (
          <p className="field-error">{errors.availability}</p>
        )}
      </div>
      <div className="sm:col-span-2">
        <div className="mb-2 flex items-center justify-between gap-3">
          <label className="field-label mb-0" htmlFor="message">
            Why do you want to volunteer?
          </label>
          <span className="text-xs text-slate-400">
            {form.message.length}/1000
          </span>
        </div>
        <textarea
          className={`${fieldClass("message")} min-h-32 resize-y`}
          id="message"
          name="message"
          maxLength={1000}
          value={form.message}
          onChange={update}
          placeholder="Tell us what inspires you and how you would like to contribute..."
        />
        {errors.message && <p className="field-error">{errors.message}</p>}
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <LoaderCircle className="animate-spin" size={18} />
          ) : (
            <Send size={17} />
          )}
          {submitting ? "Submitting application..." : "Submit application"}
        </button>
      </div>
    </form>
  );
}

import {
  AVAILABILITIES,
  INTERESTS,
  STATUSES,
} from "../constants/volunteer.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[\d\s()-]{7,20}$/;

const clean = (value) => (typeof value === "string" ? value.trim() : "");

export function validateVolunteer(payload) {
  const volunteer = {
    name: clean(payload.name),
    email: clean(payload.email).toLowerCase(),
    phone: clean(payload.phone),
    city: clean(payload.city),
    college: clean(payload.college),
    interest: clean(payload.interest),
    availability: clean(payload.availability),
    message: clean(payload.message),
  };
  const errors = {};

  if (volunteer.name.length < 2 || volunteer.name.length > 80) {
    errors.name = "Name must be between 2 and 80 characters.";
  }
  if (!emailPattern.test(volunteer.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!phonePattern.test(volunteer.phone)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!volunteer.city || volunteer.city.length > 80) {
    errors.city = "City is required and must be under 80 characters.";
  }
  if (!volunteer.college || volunteer.college.length > 120) {
    errors.college = "College or organization is required.";
  }
  if (!INTERESTS.includes(volunteer.interest)) {
    errors.interest = "Choose a valid area of interest.";
  }
  if (!AVAILABILITIES.includes(volunteer.availability)) {
    errors.availability = "Choose a valid availability.";
  }
  if (volunteer.message.length < 10 || volunteer.message.length > 1000) {
    errors.message = "Message must be between 10 and 1000 characters.";
  }

  return { volunteer, errors };
}

export function isValidStatus(status) {
  return STATUSES.includes(status);
}

export function isValidEmail(email) {
  return emailPattern.test(clean(email));
}

import Volunteer from "../models/Volunteer.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  isValidStatus,
  validateVolunteer,
} from "../utils/validators.js";

export const registerVolunteer = asyncHandler(async (req, res) => {
  const { volunteer, errors } = validateVolunteer(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({
      message: "Please correct the highlighted fields.",
      errors,
    });
  }

  const created = await Volunteer.create(volunteer);
  res.status(201).json({
    message: "Thank you! Your volunteer application has been received.",
    volunteer: created,
  });
});

export const getVolunteers = asyncHandler(async (req, res) => {
  const {
    search = "",
    interest = "",
    availability = "",
    status = "",
    page = "1",
    limit = "50",
  } = req.query;
  const query = {};

  if (search.trim()) {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    query.$or = [
      { name: { $regex: escaped, $options: "i" } },
      { city: { $regex: escaped, $options: "i" } },
      { interest: { $regex: escaped, $options: "i" } },
    ];
  }
  if (interest) query.interest = interest;
  if (availability) query.availability = availability;
  if (status) query.status = status;

  const pageNumber = Math.max(Number.parseInt(page, 10) || 1, 1);
  const pageSize = Math.min(Math.max(Number.parseInt(limit, 10) || 50, 1), 100);
  const [volunteers, total, statusCounts] = await Promise.all([
    Volunteer.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize),
    Volunteer.countDocuments(query),
    Volunteer.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  const stats = { total: 0, pending: 0, selected: 0, rejected: 0 };
  statusCounts.forEach(({ _id, count }) => {
    stats[_id.toLowerCase()] = count;
    stats.total += count;
  });

  res.json({
    volunteers,
    stats,
    pagination: {
      page: pageNumber,
      pages: Math.ceil(total / pageSize),
      total,
    },
  });
});

export const getVolunteerById = asyncHandler(async (req, res) => {
  const volunteer = await Volunteer.findById(req.params.id);
  if (!volunteer) {
    return res.status(404).json({ message: "Volunteer not found." });
  }
  res.json({ volunteer });
});

export const updateVolunteerStatus = asyncHandler(async (req, res) => {
  const status = String(req.body.status || "");
  if (!isValidStatus(status)) {
    return res.status(400).json({ message: "Choose a valid status." });
  }

  const volunteer = await Volunteer.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );
  if (!volunteer) {
    return res.status(404).json({ message: "Volunteer not found." });
  }

  res.json({ message: "Volunteer status updated.", volunteer });
});

export const deleteVolunteer = asyncHandler(async (req, res) => {
  const volunteer = await Volunteer.findByIdAndDelete(req.params.id);
  if (!volunteer) {
    return res.status(404).json({ message: "Volunteer not found." });
  }
  res.json({ message: "Volunteer record deleted." });
});

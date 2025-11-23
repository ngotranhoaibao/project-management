import Member from "../models/member.model.js";
import { success, sendError } from "../utils/response.js";
import { validationResult } from "express-validator";
import { validateMemberNotFound } from "../services/member.service.js";
const EMAIL_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
export const getAllMember = async (req, res) => {
  try {
    const members = await Member.find();
    return success(res, "Members fetched successfully", members);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", 500, error.errorCode || null);
  }
};

export const getMemberById = async (req, res) => {
  try {
    const member = await validateMemberNotFound(req.params.id);
    return success(res, "Member fetched successfully", member);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", error.status || 500, error.errorCode || null);
  }
};

export const createMember = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, "Validation errors", 400, errors.array());
    }

    if (!EMAIL_REGEX.test(req.body.email)) {
      return sendError(res, "Email is invalid", 400, "EMAIL_IS_INVALID");
    }

    const member = await Member.create(req.body);
    return success(res, "Member created successfully", member);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", error.status || 500, error.errorCode || null);
  }
};

export const updateMember = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, "Validation errors", 400, errors.array());
    }

    const member = await validateMemberNotFound(req.params.id);
    await member.updateOne(req.body);
    return success(res, "Member updated successfully", member);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", error.status || 500, error.errorCode || null);
  }
};

export const deleteMember = async (req, res) => {
  try {
    const member = await validateMemberNotFound(req.params.id);
    await member.deleteOne();
    return success(res, "Member deleted successfully", member);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", error.status || 500, error.errorCode || null);
  }
};

import { validationResult } from "express-validator";
import Project from "../models/project.model.js";
import { success, sendError } from "../utils/response.js";
import {
  createProjectService,
  updateProjectService,
  ensureProjectExists,
} from "../services/project.service.js";

export const getAllProject = async (req, res) => {
  try {
    const project = await Project.find(); 
    return success(res, "Project fetched successfully", project);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", 500);
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await ensureProjectExists(req.params.id);
    return success(res, "Project fetched successfully", project);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", error.status || 500, error.errorCode || null);
  }
};

export const createProject = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, "Validation failed", 400, errors.array());
    }

    const project = await createProjectService(req.body);
    res.status(201);
    return success(res, "Project created successfully", project);
  } catch (err) {
    return sendError(res, err.message || "Internal server error", err.status || 500, err.errorCode || null);
  }
};

export const updateProject = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, "Validation failed", 400, errors.array());
    }

    const project = await updateProjectService(req.params.id, req.body);
    return success(res, "Project updated successfully", project);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", error.status || 500, error.errorCode || null);
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await ensureProjectExists(req.params.id);
    await Project.findByIdAndDelete(project._id); 
    return success(res, "Project deleted successfully", project);
  } catch (error) {
    return sendError(res, error.message || "Internal server error", error.status || 500, error.errorCode || null);
  }
};
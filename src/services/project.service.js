import mongoose from "mongoose";
import Project from "../models/project.model.js";
import Member from "../models/member.model.js";

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const ensureProjectExists = async (id) => {
  if (!isValidObjectId(id))
    throw { status: 400, message: "Invalid ID", errorCode: "ID_INVALID" };
  const project = await Project.findById(id);
  if (!project)
    throw { status: 404, message: "Project not found", errorCode: "PROJECT_NOT_FOUND" };
  return project;
};

export const ensureOwnerExists = async (ownerId) => {
  if (!isValidObjectId(ownerId))
    throw { status: 400, message: "Invalid ID", errorCode: "ID_INVALID" };
  const owner = await Member.findById(ownerId);
  if (!owner)
    throw { status: 400, message: "Owner not exist", errorCode: "OWNER_NOT_FOUND" };
  return owner;
};

export const ensureMemberExists = async (memberId) => {
  if (!isValidObjectId(memberId))
    throw { status: 400, message: "Invalid ID", errorCode: "ID_INVALID" };
  const member = await Member.findById(memberId);
  if (!member)
    throw { status: 404, message: "Member not found", errorCode: "MEMBER_NOT_FOUND" };
  return member;
};

export const ensureMembersExistAndNoDuplicates = async (memberIds = [], ownerId) => {
  if (!Array.isArray(memberIds)) return;

  const ids = memberIds.map(String);

  if (ids.includes(String(ownerId)))
    throw { status: 400, message: "Removing owner as member", errorCode: "OWNER_CANNOT_BE_REMOVED" };

  const hasDuplicate = ids.length !== new Set(ids).size;
  if (hasDuplicate)
    throw { status: 400, message: "Duplicate member", errorCode: "MEMBER_DUPLICATED" };

  for (const mId of ids) {
    await ensureMemberExists(mId);
  }
};
export const validateDescriptionLessThan500 = (description) => {
  if (description && description.length > 500) {
    throw {
      status: 400,
      message: "Description too long",
      errorCode: "DESCRIPTION_TOO_LONG",
    };
  }
};
export const createProjectService = async (data) => {
  if (!data.owner)
    throw { status: 400, message: "Owner not exist", errorCode: "OWNER_NOT_FOUND" };

  await ensureOwnerExists(data.owner);

  if (data.members) await ensureMembersExistAndNoDuplicates(data.members, data.owner);

  validateDescriptionLessThan500(data.description); 

  const project = await Project.create(data);
  return project;
};

export const updateProjectService = async (projectId, data) => {
  const project = await ensureProjectExists(projectId);

  if (data.owner) await ensureOwnerExists(data.owner);

  if (data.members) await ensureMembersExistAndNoDuplicates(data.members, project.owner);

  validateDescriptionLessThan500(data.description);

  const updated = await Project.findByIdAndUpdate(projectId, data, { new: true, runValidators: true });
  return updated;
};


import Member from "../models/member.model.js";
export const validateMemberNotFound = async (memberId) => {
  if (!memberId) throw { status: 400, message: "Invalid ID", errorCode: "ID_INVALID" };
  const member = await Member.findById(memberId);
  if (!member) throw { status: 404, message: "Member not found", errorCode: "MEMBER_NOT_FOUND" };
  return member;
};

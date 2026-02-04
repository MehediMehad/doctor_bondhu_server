import prisma from '../../libs/prisma';
import type { TCreateUserPayload } from './user.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';

const createUser = async (payload: TCreateUserPayload) => {
  // TODO: implement create logic here
  // const result = await prisma.user.create({ data: payload });
  // return result;
};

export const UserServices = {
  createUser,
};
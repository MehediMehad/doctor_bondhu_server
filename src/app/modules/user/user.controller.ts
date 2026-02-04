import type { Request, Response } from 'express';
import httpStatus from 'http-status';

import { UserServices } from './user.service';
import catchAsync from '../../helpers/catchAsync';
import sendResponse from '../../utils/sendResponse';

const createUserIntoDB = catchAsync(async (req: Request, res: Response) => {
  const body = req.body;
  const result = await UserServices.createUser(body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'User created successfully',
    data: result,
  });
});

export const UserControllers = {
  createUserIntoDB,
};
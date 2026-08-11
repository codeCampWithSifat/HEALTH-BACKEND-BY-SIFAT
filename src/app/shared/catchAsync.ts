/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextFunction, Request, RequestHandler, Response } from "express";

export const catchAsync = (fn: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      fn(req, res, next);
    } catch (error: any) {
      console.error(error);
      // res.status(500).json({
      //   success: false,
      //   message: "Catch Async Error By Shared Folder",
      //   error: error.message,
      // });

      next(error);
    }
  };
};

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextFunction, Request, Response } from "express";
import { envVars } from "../config/env";
import status from "http-status";
import z from "zod";
import { TErrorResponse, TErrorSources } from "../interfaces/error.interface";
import { handleZodError } from "../errorHelpers/handleZodError";
import AppError from "../errorHelpers/AppError";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (envVars.NODE_DEV === "development") {
    console.log("Error From Global Error Handler", err);
  }

  let errorSources: TErrorSources[] = [];
  let statusCode: number = status.INTERNAL_SERVER_ERROR;
  let message: string = "Internal Server Error";
  let stack: string | undefined = undefined;

  if (err instanceof z.ZodError) {
    // statusCode = status.BAD_REQUEST;
    // message = "Zod Validation Error";
    // err.issues.forEach((issue) => {
    //   errorSources.push({
    //     path: issue.path.join(" => ") || "Zod Unknown Issue",
    //     message: issue.message,
    //   });
    // });

    const simplifiedError = handleZodError(err);
    statusCode = simplifiedError.statusCode as number;
    message = simplifiedError.message;
    errorSources = [...simplifiedError.errorSources];
  } else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    stack = err.stack;
    errorSources = [
      {
        path: "App Error has done",
        message: err.message,
      },
    ];
  } else if (err instanceof Error) {
    // this error handler always in the last baby
    statusCode = status.INTERNAL_SERVER_ERROR;
    message = err.message;
    stack = err.stack;

    errorSources = [
      {
        path: "JavaScript Error Instance",
        message: err.message,
      },
    ];
  }

  const errorResponse: TErrorResponse = {
    success: false,
    message: message,
    errorSources,
    stack: envVars.NODE_DEV === "development" ? stack : undefined,
    error: envVars.NODE_DEV === "development" ? err.message : undefined,
  };

  res.status(500).json(errorResponse);
};

import { Request, Response } from "express";
import { SpecialtyService } from "./specialty.service";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";

const createSpecialty = async (req: Request, res: Response) => {
  const payload = req.body;

  const result = await SpecialtyService.createSpeialty(payload);

  res.status(201).json({
    success: true,
    message: "Specialty Created Successfully",
    data: result,
  });
};

// const getAllSpecialties = async (req: Request, res: Response) => {
//   try {
//     const result = await SpecialtyService.getAllSpecialties();

//     res.status(201).json({
//       success: true,
//       message: "Specialty Get All Successfully",
//       data: result,
//     });
//   } catch (error) {
//     console.error("Specialty Error", error);
//     res.status(500).json({
//       success: false,
//       message: "Get All Speciaties Error",
//       error: error,
//     });
//   }
// };

const getAllSpecialties = catchAsync(async (req: Request, res: Response) => {
  const result = await SpecialtyService.getAllSpecialties();

  //   res.status(200).json({
  //     success: true,
  //     message: "Specialties Fetched Successfully",
  //     data: result,
  //   });

  sendResponse(res, {
    httpStatusCode: status.OK,
    success: true,
    message: "Get All Specialties Successfully",
    data: result,
  });
});

const deleteSpecialty = async (req: Request, res: Response) => {
  try {
    const result = await SpecialtyService.deleteSpecialty(
      req.params.id as string,
    );

    res.status(200).json({
      success: true,
      message: "Delete Specialty Successfully",
      data: result,
    });
  } catch (error) {
    console.error("Specialty Error", error);
    res.status(500).json({
      success: false,
      message: "Get All Speciaties Error",
      error: error,
    });
  }
};

export const SpecialtyController = {
  createSpecialty,
  getAllSpecialties,
  deleteSpecialty,
};

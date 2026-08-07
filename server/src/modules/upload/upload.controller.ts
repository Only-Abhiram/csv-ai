import { Request, Response } from "express";

export const uploadCsv = async (
  req: Request,
  res: Response
) => {
  console.log(req.file);

  return res.json({
    success: true,
    file: req.file,
  });
};
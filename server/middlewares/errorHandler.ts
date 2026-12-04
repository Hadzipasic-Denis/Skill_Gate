import { Request, Response, NextFunction } from "express";

const errorHandler = (
  err: Error & { statusCode?: number },
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log(err);

  res
    .status(err.statusCode || 500)
    .send(
      err.statusCode && err.message ? err.message : "Something went wrong!",
    );
};

export default errorHandler;

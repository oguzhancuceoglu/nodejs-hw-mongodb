
import createHttpError from 'http-errors';

export const validateBody = (schema) => {
  return async (req, res, next) => {
    try {
      const dataToValidate = { ...req.body };

      
      if (req.file && Object.keys(dataToValidate).length === 0) {
        return next();
      }

      const validatedData = await schema.validateAsync(dataToValidate, {
        abortEarly: false,
      });

      req.body = validatedData;
      next();
    } catch (err) {
  console.log('VALIDATION ERROR:', err.details);
  const error = createHttpError(400, 'Bad Request', {
    errors: err.details,
  });
  next(error);
}
  };
};

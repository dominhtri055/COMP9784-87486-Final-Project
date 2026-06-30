export const notFoundMiddleware = (req, res) => {
  return res.status(401).json({
    message: `${req.originalUrl} does not exists.`
  });
};
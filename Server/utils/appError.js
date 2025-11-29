
class AppError extends Error {
  constructor(message , statusText , statusCode) {
    super()
    this.message = message;
    this.statusText = statusText;
    this.statusCode = statusCode;
  }
}

module.exports = AppError
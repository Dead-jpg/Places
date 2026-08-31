class HttpError extends Error {
  // why extend
  constructor(message, errorcode) {
    super(message);
    this.code = errorcode;
  }
}
export default HttpError;

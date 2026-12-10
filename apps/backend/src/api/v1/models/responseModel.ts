// The JSON shape we send back to React.
export function successResponse(data: unknown, message: string) {
  return {
    status: "success",
    data: data,
    message: message,
  };
}

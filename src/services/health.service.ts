export function getHealthStatus() {
  return {
    status: "OK",
    message: "Task Management API is healthy",
    timestamp: new Date().toISOString()
  };
}
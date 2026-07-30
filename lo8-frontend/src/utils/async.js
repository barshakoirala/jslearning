/**
 * Run an async function and map failures to a consistent Error.
 * Useful for UI handlers that await API calls.
 */
export async function runAsync(task) {
  try {
    return await task();
  } catch (error) {
    if (error?.name === "AbortError") {
      const aborted = new Error("Request cancelled");
      aborted.name = "AbortError";
      aborted.isAbort = true;
      throw aborted;
    }

    throw error instanceof Error
      ? error
      : new Error(String(error?.message || error || "Request failed"));
  }
}

export function isAbortError(error) {
  return Boolean(error?.isAbort || error?.name === "AbortError");
}

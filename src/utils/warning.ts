const warning = (condition: boolean, message: string): void => {
  if (condition) {
    return;
  }

  // Log the warning if the console API is available.
  console?.error?.(message);

  // Throw and immediately catch an error to capture a stack trace without disrupting execution.
  try {
    throw new Error(message);
  } catch {}
};

export default warning;
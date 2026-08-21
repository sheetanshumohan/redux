// src/features/counter/counterAPI.ts

// A mock function to mimic making an async request for data
export const fetchCount = async (amount: number = 1): Promise<{ data: number }> => {
  return new Promise(resolve =>
    setTimeout(() => resolve({ data: amount }), 500)
  );
};
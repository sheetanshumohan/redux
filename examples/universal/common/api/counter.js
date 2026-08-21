// src/features/counter/counterAPI.ts

export const fetchCounter = async (): Promise<number> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getRandomInt(1, 100));
    }, 500);
  });
};

const getRandomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min)) + min;
};
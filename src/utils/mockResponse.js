export const cloneData = (value) => {
  if (value === undefined) {
    return undefined;
  }

  return JSON.parse(JSON.stringify(value));
};

export const resolveMockData = (value, delay = 120) =>
  new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(cloneData(value));
    }, delay);
  });

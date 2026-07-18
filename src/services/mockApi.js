export function saveDraftToServer(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.3;

      if (success) {
        resolve(data);
      } else {
        reject(new Error("Server Error"));
      }
    }, 1500);
  });
}

// This service handles the communication between the frontend and the "Database/Bucket"
// UPDATED: Optimized for "Serverless" / "Local Demo" mode.
// Images are converted to Base64 strings and stored locally in the browser/app state.

export const uploadFile = async (file: File): Promise<string> => {
  // Directly process file locally without attempting server upload.
  // This prevents hanging on "Processing..." when the backend is not running.
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
};

export const syncDataToCloud = async (key: string, data: any) => {
  // Persist to localStorage as the "Local Database"
  localStorage.setItem(key, JSON.stringify(data));
};

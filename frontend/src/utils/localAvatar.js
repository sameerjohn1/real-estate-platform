const keyFor = (userId) => `profilePic:${userId || "me"}`;

export const getLocalAvatar = (userId) => {
  try {
    return localStorage.getItem(keyFor(userId));
  } catch {
    return null;
  }
};

export const setLocalAvatar = (userId, dataUrl) => {
  try {
    localStorage.setItem(keyFor(userId), dataUrl);
  } catch {
    return false;
  }
  return true;
};

export const removeLocalAvatar = (userId) => {
  try {
    localStorage.removeItem(keyFor(userId));
  } catch {
    return false;
  }
  return true;
};

export const resizeImageToDataUrl = (file, maxSize = 256) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas is not supported."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

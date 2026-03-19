const TARGET_CONTENT_TYPE = "image/avif";

export const resizeImage = async (file: File) => {
  const src = URL.createObjectURL(file);
  const image = new Image();
  image.src = src;

  await new Promise((resolve, reject) => {
    image.onload = () => resolve(null);
    image.onerror = (e) => reject(e);
  });

  const width = Math.min(image.width, 1000);
  const resizedBitmap = await createImageBitmap(image, {
    resizeWidth: width,
  });
  const canvas = new OffscreenCanvas(resizedBitmap.width, resizedBitmap.height);
  canvas.getContext("bitmaprenderer")?.transferFromImageBitmap(resizedBitmap);

  const blob = await canvas.convertToBlob({
    type: TARGET_CONTENT_TYPE,
    quality: 0.9,
  });
  URL.revokeObjectURL(src);

  return new File([blob], file.name, { type: TARGET_CONTENT_TYPE });
};

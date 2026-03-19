export const getFileChecksum = async (file: File) => {
  const arrayBuffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer);
  const hashArray = new Uint8Array(hashBuffer);
  const checksum = btoa(String.fromCharCode(...hashArray));

  return checksum;
};

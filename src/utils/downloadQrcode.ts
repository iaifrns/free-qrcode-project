export const downloadQRCode = (qrCodeDataUrl: string, fileName: string) => {
  const link = document.createElement("a");
  link.href = qrCodeDataUrl;
  link.download = fileName;
  link.click();
};

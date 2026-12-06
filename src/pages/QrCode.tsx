import { useState } from "react";
import { generateQRCode } from "../utils/qrcode";
import { downloadQRCode } from "../utils/downloadQrcode";

function App() {
  const [link, setLink] = useState<string>("");
  const [qrCode, setQrCode] = useState<string | null>(null);

  const handleGenerateQRCode = async () => {
    const qrCodeDataUrl = await generateQRCode(link);
    setQrCode(qrCodeDataUrl);
  };

  return (
    <div className="w-full flex justify-center items-center h-screen">
      <div className="flex flex-col items-center justify-center min-w-66">
        <div className="flex flex-col gap-1 justify-start items-start w-full">
          <p>Enter the Link here:</p>
          <input
            type="text"
            className="border-2 rounded-md p-1 w-full"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>
        <button
          className="border rounded-md w-full mt-3 p-2 bg-blue-400 text-black"
          onClick={handleGenerateQRCode}
        >
          Generate
        </button>

        {qrCode && (
          <div className="mt-3 flex flex-col gap-3">
            <div className="flex gap-1 items-start">
              <img src={qrCode} alt="QR Code" />
              <button
                className="font-bold cursor-pointer"
                onClick={() => {
                  setQrCode(null);
                  setLink("");
                }}
              >
                X
              </button>
            </div>
            <button
              className="w-full bg-green-500 text-black p-2"
              onClick={() => downloadQRCode(qrCode, `${link}.png`)}
            >
              Download
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

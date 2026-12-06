import { useEffect, useState } from "react";
import Header from "./components/Header";
import QrcodeImage from "./components/QrcodeImage";
import QrCodeSelector from "./components/QrCodeSelector";
import { generateQRCode } from "../utils/qrcode";

const HomePage = () => {
  const [qrcodeString, setQrcodeString] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [qrCode, setQrCode] = useState<string | null>(null);

  const handleGenerateQrcode = async () => {
    setLoading(true);
    try {
      const qrCode = await generateQRCode(qrcodeString);
      setQrCode(qrCode);
    } catch (error) {
      console.error("Error generating QR code:", error);
      alert("Error generating QR code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (qrcodeString.length > 0) {
      handleGenerateQrcode();
    } else {
      setQrCode(null); // Clear the QR code when the input is empty
    }
  }, [qrcodeString]);

  return (
    <div className="flex flex-col w-full">
      <Header />
      <div className="w-full flex justify-center items-center mt-10">
        <p className="text-3xl font-bold max-md:text2xl max-md:text-center max-md:px-4">
          Create Different Types of QR Codes,{" "}
          <span className="text-secondary">All for Free.</span>
        </p>
      </div>
      <div className="flex justify-center items-center w-full mt-10">
        <div className="flex relative container gap-8 max-md:flex-col max-md:gap-4">
          <QrCodeSelector setQrcodeString={setQrcodeString} />
          <QrcodeImage loading={loading} qrcode={qrCode} />
        </div>
      </div>
      <div className="bg-gray-100 p-4 flex justify-center items-center mt-10">
        <p className="text-muted text-sm">
          Made with ❤️ by{" "}
          <a href="" className="text-primary font-semibold">
            Willscom
          </a>
        </p>
      </div>
    </div>
  );
};

export default HomePage;

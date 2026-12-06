import { downloadQRCode } from "../../utils/downloadQrcode";

const QrcodeImage = ({
  loading,
  qrcode,
}: {
  loading: boolean;
  qrcode: string | null;
}) => {
  return (
    <div className="flex flex-col sticky top-0 gap-4 md:w-1/4 max-md:w-full border p-4 shadow-md border-border h-fit rounded-lg">
      {qrcode && !loading && qrcode.length > 0 ? (
        <img src={qrcode} alt="free qrcode" className="w-full" />
      ) : (
        <div className="relative grid grid-cols-2 gap-8">
          <div className="h-30 flex-1 border-t-6 border-l-6 rounded-tl-4xl"></div>
          <div className="h-30 flex-1 border-t-6 border-r-6 rounded-tr-4xl"></div>
          <div className="h-30 flex-1 border-b-6 border-l-6 rounded-bl-4xl"></div>
          <div className="h-30 flex-1 border-b-6 border-r-6 rounded-br-4xl"></div>
          <div className="absolute h-full w-full flex justify-center items-center">
            {loading ? (
              <p className="animate-pulse">loading ...</p>
            ) : (
              qrcode == null && (
                <div className="h-50 w-3/4 p-3 border-2 text-center flex justify-center items-center rounded-lg">
                  <p className="font-bold text-5xl text-center">QR Code</p>
                </div>
              )
            )}
          </div>
        </div>
      )}
      <button
        className="p-4 bg-primary rounded-md font-semibold text-white disabled:bg-gray-400"
        disabled={!qrcode || loading}
        onClick={() => {
          if (qrcode) {
            downloadQRCode(qrcode, "free_qrcode.png");
          }
        }}
      >
        Download QrCode
      </button>
    </div>
  );
};

export default QrcodeImage;

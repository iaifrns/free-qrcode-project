import { useState, type ComponentType } from "react";
import { qrcodeTypes } from "../../constants/qrcodeTypes";

const QrCodeSelector = ({setQrcodeString} : {setQrcodeString: (e:string)=>void}) => {
  const [active, setActive] = useState<string>(
    qrcodeTypes[0].id + qrcodeTypes[0].name,
  );

  const [InputComponent, setInputComponent] = useState<ComponentType<{setQrcodeString: (e:string)=>void}>>(
    () => qrcodeTypes[0].component,
  );

  const handleActive = (id: number, name: string) => {
    setActive(id + name);
    setQrcodeString(""); // Reset the QR code string when switching types
    setInputComponent(
      () =>
        qrcodeTypes.find((type) => type.id === id)?.component ||
        qrcodeTypes[0].component,
    );
  };

  return (
    <div className="flex flex-col gap-4 md:w-3/4 w-full border p-4 shadow-md border-border">
      <div className="flex flex-col gap-2 w-full">
        <InputComponent setQrcodeString={setQrcodeString} />

        <div className="mt-5 p-0 flex items-center justify-center">
          <div className="flex-1 h-1 bg-primary rounded-l-lg"></div>
          <div className="px-4 border border-primary rounded-full py-1">
            <p>Or select another type of QR code</p>
          </div>
          <div className="flex-1 h-1 bg-primary rounded-r-lg"></div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-5">
          {qrcodeTypes.map((type) => (
            <div
              className={`flex flex-col gap-2 border border-gray-300 p-2 rounded-md hover:bg-gray-100 cursor-pointer ${active === type.id + type.name ? "bg-gray-100 border-secondary" : ""}`}
              key={type.id + type.name}
              onClick={() => handleActive(type.id, type.name)}
            >
              <p className="font-bold">{type.name}</p>
              <p className="text-muted text-sm">{type.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QrCodeSelector;

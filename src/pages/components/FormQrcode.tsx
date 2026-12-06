import { parsePhoneNumberFromString } from "libphonenumber-js";
import { useEffect, useMemo, useState } from "react";
import type { photonFeature } from "../../types/photon";
import { searchAddresses } from "../../utils/searchAddress";

export const UrlInput = ({
  setQrcodeString,
}: {
  setQrcodeString: (e: string) => void;
}) => {
  const [url, setUrl] = useState<string>("");
  const isValidUrl = useMemo(() => {
    try {
      new URL(url);
      return true;
    } catch (error) {
      return false;
    }
  }, [url]);

  const handleGenerateQrcode = () => {
    if (isValidUrl) {
      setQrcodeString(url);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <p>Website Url:</p>
      <div className="flex gap-2 max-md:flex-col max-md:gap-2">
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-4/5"
          placeholder="Enter your website url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          className="p-2 rounded-md bg-primary text-white disabled:bg-gray-400"
          disabled={!isValidUrl}
          onClick={handleGenerateQrcode}
        >
          Generate Qrcode
        </button>
      </div>
      {!isValidUrl && url.length > 0 && (
        <p className="text-red-400 text-sm font-semibold pl-2">
          please enter a valid url
        </p>
      )}
    </div>
  );
};

export const PlainTextInput = ({
  setQrcodeString,
}: {
  setQrcodeString: (e: string) => void;
}) => {
  const [text, setText] = useState<string>("");
  return (
    <div className="flex flex-col gap-2 w-full">
      <p>Plain Text:</p>
      <div className="flex gap-2 flex-col max-md:gap-2">
        <textarea
          className="border border-border p-2 rounded-md md:w-full h-20"
          placeholder="Enter your plain text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="p-2 rounded-md bg-primary text-white disabled:bg-gray-400"
          disabled={text.length === 0}
          onClick={() => setQrcodeString(text)}
        >
          Generate Qrcode
        </button>
      </div>
    </div>
  );
};

export const EmailInput = ({
  setQrcodeString,
}: {
  setQrcodeString: (e: string) => void;
}) => {
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const isValidEmail = useMemo(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, [email]);

  const handleGenerateQrcode = () => {
    if (isValidEmail) {
      const emailData = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      setQrcodeString(emailData);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex gap-2 flex-col max-md:gap-2">
        <p>Email Address:</p>
        <input
          type="email"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {!isValidEmail && email.length > 0 && (
          <p className="text-red-400 text-sm font-semibold pl-2">
            Please enter a valid email address
          </p>
        )}
      </div>
      <div className="flex gap-2 flex-col max-md:gap-2">
        <p>Subjet (optional):</p>
        <input
          type="email"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter your email address"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-col max-md:gap-2">
        <p>Message (optional):</p>
        <input
          type="email"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter your email address"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button
        className="p-2 rounded-md bg-primary text-white disabled:bg-gray-400"
        disabled={!isValidEmail}
        onClick={handleGenerateQrcode}
      >
        Generate Qrcode
      </button>
    </div>
  );
};

export const PhoneNumberInput = ({
  setQrcodeString,
}: {
  setQrcodeString: (e: string) => void;
}) => {
  const [phoneNumber, setPhoneNumber] = useState<string>("");

  const isValidPhoneNumber = useMemo(() => {
    if (phoneNumber.trim() === "") {
      return false;
    }
    const parsedNumber = parsePhoneNumberFromString(phoneNumber);
    return parsedNumber ? parsedNumber.isValid() : false;
  }, [phoneNumber]);

  const handleGenerateQrcode = () => {
    if (isValidPhoneNumber) {
      setQrcodeString(`tel:${phoneNumber.replace(/\s+/g, "")}`); // Remove spaces from the phone number
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <p>Phone Number:</p>
      <div className="flex gap-2 max-md:flex-col max-md:gap-2">
        <div className="flex flex-col gap-2 md:w-4/5">
          <input
            type="tel"
            className="border border-border p-2 rounded-md md:w-full"
            placeholder="Enter your phone number eg +4434567890"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          {!isValidPhoneNumber && phoneNumber.length > 0 && (
            <p className="text-red-400 text-sm font-semibold">
              Enter a valide phone number with country code eg: +4434567890
            </p>
          )}
        </div>
        <button
          className="p-2 rounded-md bg-primary text-white disabled:bg-gray-400"
          disabled={!isValidPhoneNumber}
          onClick={handleGenerateQrcode}
        >
          Generate Qrcode
        </button>
      </div>
    </div>
  );
};

export const WifiInput = ({
  setQrcodeString,
}: {
  setQrcodeString: (e: string) => void;
}) => {
  const [wifiName, setWifiName] = useState<string>("");
  const [wifiPassword, setWifiPassword] = useState<string>("");
  const [wifiSecurityType, setWifiSecurityType] = useState<string>("WPA");

  const handleGenerateQrcode = () => {
    if (wifiName.trim() !== "") {
      const wifiData = `WIFI:T:${wifiSecurityType};S:${wifiName};P:${wifiPassword};;`;
      setQrcodeString(wifiData);
    } else {
      alert("Wi-Fi Name is required to generate QR code.");
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex gap-2 flex-col">
        <p>Wi-Fi Name:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter your Wi-Fi credentials"
          value={wifiName}
          onChange={(e) => setWifiName(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-col">
        <p>Wi-Fi Password:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter your Wi-Fi credentials"
          value={wifiPassword}
          onChange={(e) => setWifiPassword(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-col">
        <p>Wi-Fi Security Type:</p>
        <select
          className="border border-border p-2 rounded-md md:w-full"
          value={wifiSecurityType}
          onChange={(e) => setWifiSecurityType(e.target.value)}
        >
          <option value="WPA">WPA</option>
          <option value="WEP">WEP</option>
          <option value="None">None</option>
        </select>
      </div>
      <button
        className="p-2 rounded-md bg-primary text-white"
        onClick={handleGenerateQrcode}
      >
        Generate Qrcode
      </button>
    </div>
  );
};

export const SmsInput = ({
  setQrcodeString,
}: {
  setQrcodeString: (e: string) => void;
}) => {
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const isValidPhoneNumber = useMemo(() => {
    if (phoneNumber.trim() === "") {
      return false;
    }
    const parsedNumber = parsePhoneNumberFromString(phoneNumber);
    return parsedNumber ? parsedNumber.isValid() : false;
  }, [phoneNumber]);

  const handleGenerateQrcode = () => {
    if (isValidPhoneNumber && message.trim() !== "") {
      const smsData = `SMSTO:${phoneNumber}:${message}`;
      setQrcodeString(smsData);
    } else {
      alert(
        "Please enter a valid phone number and message to generate QR code.",
      );
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex gap-2 flex-col">
        <p>Phone Number:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter the phone number to send the SMS to"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        {!isValidPhoneNumber && phoneNumber.length > 0 && (
          <p className="text-red-400 text-sm font-semibold pl-2">
            Enter a valid phone number with country code eg: +4434567890
          </p>
        )}
      </div>
      <div className="flex gap-2 flex-col">
        <p>Message:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter your SMS message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button
        className="p-2 rounded-md bg-primary text-white disabled:bg-gray-400"
        disabled={!isValidPhoneNumber}
        onClick={handleGenerateQrcode}
      >
        Generate Qrcode
      </button>
    </div>
  );
};

export const LocationInput = ({
  setQrcodeString,
}: {
  setQrcodeString: (e: string) => void;
}) => {
  const [country, setCountry] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [street, setStreet] = useState<string>("");
  const [buildingNumber, setBuildingNumber] = useState<string>("");
  const [postcode, setPostcode] = useState<string>("");

  const [query, setQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const [photonResponse, setPhotonResponse] = useState<photonFeature[] | null>(
    [],
  );

  const handleSearchLocation = async () => {
    try {
      setLoading(true);
      const data = await searchAddresses(query);
      setPhotonResponse(data);
    } catch (error) {
      console.error("Error searching for addresses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSetAddress = (feature: photonFeature) => {
    setCountry(feature.properties.country || "");
    setCity(feature.properties.city || "");
    setStreet(feature.properties.street || "");
    setBuildingNumber(feature.properties.housenumber || "");
    setPostcode(feature.properties.postcode || "");
    setQuery(""); // Clear the search query after selecting an address
  };

  const handleGenerateQrcode = () => {
    if (country.trim() !== "" && city.trim() !== "") {
      const queryString = `${street} ${buildingNumber}, ${city}, ${postcode}, ${country}`;

      setQrcodeString(
        `https://www.google.com/maps/search/?api=1&query=?${queryString.toString()}`,
      );
    } else {
      alert("Country and City are required to generate QR code.");
    }
  };

  useEffect(() => {
    handleSearchLocation();
  }, [query]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col">
        <p className="mb-2">Search Location:</p>
        <input
          type="text"
          className={`border p-2 rounded-t-md md:w-full ${query.length > 0 ? "rounded-b-none" : "rounded-b-md"}`}
          placeholder="Search for a location"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query.length > 0 && (
          <div className="border rounded-b-md p-2 flex flex-col gap-2">
            {loading ? (
              <p className="animate-pulse">Loading...</p>
            ) : photonResponse && photonResponse.length > 0 ? (
              photonResponse.map((feature, index) => (
                <div
                  key={index}
                  className="p-2 border rounded-md hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleSetAddress(feature)}
                >
                  <p className="font-semibold">
                    {feature.properties.name || "Unknown Location"}
                  </p>
                  <p className="text-muted text-sm">
                    {feature.properties.street || ""}{" "}
                    {feature.properties.housenumber || ""},{" "}
                    {feature.properties.city || ""},{" "}
                    {feature.properties.postcode || ""},{" "}
                    {feature.properties.country || ""}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-muted text-sm">No results found</p>
            )}
          </div>
        )}
      </div>
      <div className="flex items-center w-full">
        <div className="h-1 flex-1 bg-black"></div>
        <p className="text-muted text-sm p-2 px-4 border rounded-4xl">
          OR Enter Manually
        </p>
        <div className="h-1 flex-1 bg-black"></div>
      </div>
      <div className="flex gap-2 flex-col">
        <p>Street Name:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter the street name"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-col">
        <p>Building / House Number:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter the building/house number"
          value={buildingNumber}
          onChange={(e) => setBuildingNumber(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-col">
        <p>City / Town:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter the city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-col">
        <p>Postcode / ZIP code</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter the postcode / ZIP code"
          value={postcode}
          onChange={(e) => setPostcode(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-col">
        <p>Country:</p>
        <input
          type="text"
          className="border border-border p-2 rounded-md md:w-full"
          placeholder="Enter the country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
      </div>
      <button
        className="p-2 rounded-md bg-primary text-white"
        onClick={handleGenerateQrcode}
      >
        Generate Qrcode
      </button>
    </div>
  );
};

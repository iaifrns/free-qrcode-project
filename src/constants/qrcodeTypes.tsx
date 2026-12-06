import {
  EmailInput,
  LocationInput,
  PhoneNumberInput,
  PlainTextInput,
  SmsInput,
  UrlInput,
  WifiInput,
} from "../pages/components/FormQrcode";
import type { QrcodeType } from "../types/qrcodeTypes";

export const qrcodeTypes: QrcodeType[] = [
  {
    id: 1,
    name: "Website URL",
    description: "Generate a QR code for a website URL.",
    component: UrlInput,
  },
  {
    id: 2,
    name: "Plan Text",
    description: "Generate a QR code for plain text.",
    component: PlainTextInput,
  },
  {
    id: 3,
    name: "Email",
    description: "Generate a QR code for an email address.",
    component: EmailInput,
  },
  {
    id: 4,
    name: "Phone Number",
    description: "Generate a QR code for a phone number.",
    component: PhoneNumberInput,
  },
  {
    id: 5,
    name: "Wi-Fi",
    description: "Generate a QR code for Wi-Fi credentials.",
    component: WifiInput,
  },
  {
    id: 6,
    name: "SMS",
    description: "Generate a QR code for an SMS message.",
    component: SmsInput,
  },
  {
    id: 7,
    name: "Location",
    description: "Generate a QR code for a location.",
    component: LocationInput,
  },
];

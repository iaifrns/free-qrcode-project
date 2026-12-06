import type {ComponentType} from "react";

export interface QrcodeType {
  id: number;
  name: string;
  description: string;
  component: ComponentType<{setQrcodeString: (e:string)=>void}>;
}
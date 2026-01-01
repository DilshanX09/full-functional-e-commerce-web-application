import { Zoom } from "react-toastify";

interface AlertToastOptions {
  position:
    | "bottom-right"
    | "bottom-left"
    | "top-right"
    | "top-left"
    | "top-center"
    | "bottom-center";
  autoClose: number;
  hideProgressBar: boolean;
  closeOnClick: boolean;
  pauseOnHover: boolean;
  draggable: boolean;
  theme: "light" | "dark";
  transition: typeof Zoom;
  className?: string;
}

export const toastComponentOptions: AlertToastOptions = {
  position: "bottom-right" as const,
  autoClose: 2000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: true,
  theme: "light" as const,
  transition: Zoom,
  className: "font-inter-medium text-sm",
};

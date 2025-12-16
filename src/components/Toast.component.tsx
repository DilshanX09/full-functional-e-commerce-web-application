import { ToastContainer, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ToastComponentProps {
     position?: "bottom-right" | "bottom-left" | "top-right" | "top-left" | "top-center" | "bottom-center",
     autoCloseDuration?: number,
     theme?: "white" | "dark",
}

const ToastComponent: React.FC<ToastComponentProps> = ({ position = "bottom-right", autoCloseDuration = 2000, theme = "dark" }) => {
     return (
          <ToastContainer
               position={position}
               autoClose={autoCloseDuration}
               newestOnTop={true}
               closeOnClick
               rtl={false}
               pauseOnFocusLoss
               draggable
               pauseOnHover
               theme={theme}
               transition={Zoom}
               style={{
                    position: 'fixed',
                    bottom: '5px',
                    right: '5px',
               }}
          />
     );
};

export default ToastComponent;
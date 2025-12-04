import { ToastContainer, Zoom } from "react-toastify";

const ToastComponent = () => {
     return <ToastContainer
          position="bottom-right"
          autoClose={2000}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Zoom}
     />;
}

export default ToastComponent;
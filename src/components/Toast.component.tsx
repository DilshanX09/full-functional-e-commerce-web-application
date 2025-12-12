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
          className={"fixed bottom-0 right-2"}
     />;
}

export default ToastComponent;
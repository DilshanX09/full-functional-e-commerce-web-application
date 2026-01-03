declare global {
  export interface Window {
    payhere: PayHere;
  }
}

interface PayHere {
  startPayment: (paymentInformation: unknown) => void;
  onCompleted: (orderId: string) => void;
  onDismissed: () => void;
  onError: (error: unknown) => void;
}

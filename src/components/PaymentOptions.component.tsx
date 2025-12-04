import ApplePay from '../assets/payment-methods/ApplePay.jpg';
import Bitcoin from '../assets/payment-methods/Bitcoin.jpg';
import GooglePay from '../assets/payment-methods/GooglePay.jpg';
import Mastercard from '../assets/payment-methods/Mastercard.jpg';
import PayPal from '../assets/payment-methods/PayPal.jpg';
import Stripe from '../assets/payment-methods/Stripe.jpg';
import Visa from '../assets/payment-methods/Visa.jpg';


const PaymentOptionsComponent = ({ className = "" }: { className?: string }) => {
     return (
          <div className={`flex flex-wrap gap-3 justify-start items-center mt-2 ${className}`}>
               <img src={Visa} alt="Visa" className="h-8 object-contain" />
               <img src={Mastercard} alt="Mastercard" className="h-8 object-contain" />
               <img src={PayPal} alt="PayPal" className="h-8 object-contain" />
               <img src={Stripe} alt="Stripe" className="h-8 object-contain" />
               <img src={ApplePay} alt="Apple Pay" className="h-8 object-contain" />
               <img src={GooglePay} alt="Google Pay" className="h-8 object-contain" />
               <img src={Bitcoin} alt="Bitcoin" className="h-8 object-contain" />
          </div>
     );
}

export default PaymentOptionsComponent;
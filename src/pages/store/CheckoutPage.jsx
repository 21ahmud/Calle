import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CartContext, AuthContext } from '@/App';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from "@/components/ui/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  CreditCard, 
  Lock, 
  ShoppingBag, 
  Truck, 
  User as UserIcon, 
  ChevronLeft,
  Wallet,
  DollarSign 
} from 'lucide-react';
import { db } from '@/lib/firebase-config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const CheckoutPage = () => {
  const { cart, clearCart } = useContext(CartContext);
  const { currentUser } = useContext(AuthContext);
  const { toast } = useToast();
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState('contact');
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [formData, setFormData] = useState({
    email: currentUser?.email || '',
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    shippingMethod: 'standard',
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    notes: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = formData.shippingMethod === 'express' ? 20 : (subtotal > 50 || subtotal === 0 ? 0 : 10);
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  
  const handleShippingChange = (value) => {
    setFormData({...formData, shippingMethod: value});
  };

  const validateContactInfo = () => {
    if (!formData.email || !formData.name || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all contact information",
        variant: "destructive",
      });
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return false;
    }
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      toast({
        title: "Invalid Phone",
        description: "Please enter a valid phone number",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  const validateShippingInfo = () => {
    if (!formData.address || !formData.city || !formData.postalCode || !formData.country) {
      toast({
        title: "Missing Information",
        description: "Please fill in all shipping information",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  const validatePaymentInfo = () => {
    if (paymentMethod === 'credit-card') {
      if (!formData.cardName || !formData.cardNumber || !formData.expiryDate || !formData.cvv) {
        toast({
          title: "Missing Information",
          description: "Please fill in all payment information",
          variant: "destructive",
        });
        return false;
      }
      if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
        toast({
          title: "Invalid Card",
          description: "Please enter a valid 16-digit card number",
          variant: "destructive",
        });
        return false;
      }
      if (formData.cvv.length !== 3) {
        toast({
          title: "Invalid CVV",
          description: "Please enter a valid 3-digit CVV",
          variant: "destructive",
        });
        return false;
      }
    }
    return true;
  };

  const createOrder = async () => {
    try {
      setProcessing(true);

      if (!currentUser?.uid) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to place an order.",
          variant: "destructive",
        });
        navigate('/login');
        return;
      }

      const orderItems = cart.map(item => ({
        id: item.id || Date.now().toString(),
        name: item.name || 'Unnamed Product',
        price: item.price || 0,
        quantity: item.quantity || 1,
        image: item.image || item.imageUrl || item.images?.[0] || "https://images.unsplash.com/photo-1614701535063-a993d682ff63",
        selectedColor: item.selectedColor || item.color || '',
        selectedSize: item.selectedSize || item.size || ''
      }));

      const orderData = {
        userId: currentUser.uid,
        customerName: formData.name.trim(),
        customerEmail: formData.email.trim(),
        customerPhone: formData.phone.trim(),
        shippingAddress: {
          address: formData.address.trim(),
          city: formData.city.trim(),
          postalCode: formData.postalCode.trim(),
          country: formData.country.trim()
        },
        shippingMethod: formData.shippingMethod,
        items: orderItems,
        subtotal: Number(subtotal.toFixed(2)),
        shipping: Number(shippingCost.toFixed(2)),
        tax: Number(tax.toFixed(2)),
        total: Number(total.toFixed(2)),
        paymentMethod: paymentMethod === 'credit-card' ? 'Credit Card' : 'Cash on Delivery',
        paymentStatus: paymentMethod === 'credit-card' ? 'paid' : 'pending',
        cardLastFour: paymentMethod === 'credit-card' ? formData.cardNumber.slice(-4) : '',
        status: 'pending',
        trackingNumber: '',
        notes: formData.notes?.trim() || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const requiredFields = [
        'customerName', 'customerEmail', 'customerPhone',
        'shippingAddress', 'items', 'subtotal', 'total'
      ];
      
      for (const field of requiredFields) {
        if (!orderData[field]) {
          throw new Error(`Missing required field: ${field}`);
        }
      }

      const docRef = await addDoc(collection(db, 'orders'), orderData);
      
      toast({
        title: "Order Placed Successfully!",
        description: `Your order #${docRef.id.slice(0, 8)} has been confirmed. ${
          paymentMethod === 'cash' ? 'Please have cash ready for delivery.' : 'Check your email for details.'
        }`,
        className: "bg-black text-white dark:bg-white dark:text-black",
        duration: 5000,
      });
      
      clearCart();
      navigate('/orders');
    } catch (error) {
      console.error('Error creating order:', error);
      toast({
        title: "Order Failed",
        description: error.message || "There was an error processing your order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleSubmitStep = (step) => {
    if (step === 'contact') {
      if (validateContactInfo()) {
        setActiveStep('shipping');
      }
    } else if (step === 'shipping') {
      if (validateShippingInfo()) {
        setActiveStep('payment');
      }
    } else if (step === 'payment') {
      if (validatePaymentInfo()) {
        createOrder();
      }
    }
  };

  const inputField = (id, label, type = 'text', placeholder = '', required = true) => (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-light text-gray-700 dark:text-gray-300 tracking-wide">
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      <Input 
        id={id} 
        type={type} 
        placeholder={placeholder} 
        value={formData[id]} 
        onChange={handleChange} 
        required={required}
        className="py-6 font-light border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white" 
      />
    </div>
  );

  if (cart.length === 0) {
    return (
      <div className="container-max mx-auto section-padding-x section-padding-y min-h-[60vh] flex flex-col items-center justify-center">
        <ShoppingBag className="h-20 w-20 text-gray-300 dark:text-gray-700 mb-6" />
        <h1 className="text-2xl font-light text-black dark:text-white mb-3 tracking-tight">Your cart is empty</h1>
        <p className="text-sm font-light text-gray-600 dark:text-gray-400 mb-8">Please add items to your cart before proceeding to checkout.</p>
        <Button asChild className="bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6">
          <Link to="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-black min-h-screen section-padding-x section-padding-y">
      <div className="container-max mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <Link to="/cart" className="inline-flex items-center text-sm font-light text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-6 transition-colors">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Cart
          </Link>
          <h1 className="text-4xl md:text-5xl font-light text-black dark:text-white mb-3 tracking-tight">Checkout</h1>
          <p className="text-sm font-light text-gray-600 dark:text-gray-400 tracking-wide">Complete your purchase</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            <Accordion type="single" collapsible value={activeStep} onValueChange={setActiveStep} className="w-full space-y-4">
              <AccordionItem value="contact" className="border border-gray-200 dark:border-gray-800 rounded-lg px-6 py-2">
                <AccordionTrigger className="text-lg font-light hover:no-underline text-black dark:text-white tracking-tight">
                  <div className="flex items-center gap-3">
                    <UserIcon className="h-5 w-5 text-gray-400"/>
                    Contact Information
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-6 space-y-4">
                  {inputField('email', 'Email Address', 'email', 'you@example.com')}
                  {inputField('name', 'Full Name', 'text', 'Ahmed Mohammed')}
                  {inputField('phone', 'Phone Number', 'tel', '+201111111111')}
                  <Button 
                    onClick={() => handleSubmitStep('contact')} 
                    className="w-full bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6 mt-6"
                  >
                    Continue to Shipping
                  </Button>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="shipping" className="border border-gray-200 dark:border-gray-800 rounded-lg px-6 py-2">
                <AccordionTrigger className="text-lg font-light hover:no-underline text-black dark:text-white tracking-tight">
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-gray-400"/>
                    Shipping Details
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-6 space-y-4">
                  {inputField('address', 'Street Address', 'text', '123 Main St')}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {inputField('city', 'City', 'text', 'New York')}
                    {inputField('postalCode', 'Postal Code', 'text', '10001')}
                  </div>
                  {inputField('country', 'Country', 'text', 'United States')}
                  <div className="pt-4">
                    <Label className="text-sm font-light text-gray-700 dark:text-gray-300 mb-3 block tracking-wide">Shipping Method</Label>
                    <RadioGroup value={formData.shippingMethod} onValueChange={handleShippingChange} className="space-y-3">
                      <Label 
                        htmlFor="shipping-standard" 
                        className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:border-black dark:hover:border-white transition-colors data-[state=checked]:border-black dark:data-[state=checked]:border-white"
                      >
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="standard" id="shipping-standard" />
                          <span className="font-light">Standard Shipping (5-7 days)</span>
                        </div>
                        <span className="font-light">{subtotal > 50 ? 'Free' : '$10.00'}</span>
                      </Label>
                      <Label 
                        htmlFor="shipping-express" 
                        className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:border-black dark:hover:border-white transition-colors data-[state=checked]:border-black dark:data-[state=checked]:border-white"
                      >
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="express" id="shipping-express" />
                          <span className="font-light">Express Shipping (1-3 days)</span>
                        </div>
                        <span className="font-light">$20.00</span>
                      </Label>
                    </RadioGroup>
                  </div>
                  <Button 
                    onClick={() => handleSubmitStep('shipping')} 
                    className="w-full bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6 mt-6"
                  >
                    Continue to Payment
                  </Button>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="payment" className="border border-gray-200 dark:border-gray-800 rounded-lg px-6 py-2">
                <AccordionTrigger className="text-lg font-light hover:no-underline text-black dark:text-white tracking-tight">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-gray-400"/>
                    Payment Information
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-6 space-y-6">
                  <div>
                    <Label className="text-sm font-light text-gray-700 dark:text-gray-300 mb-3 block tracking-wide">Select Payment Method</Label>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                      <Label 
                        htmlFor="credit-card" 
                        className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:border-black dark:hover:border-white transition-colors data-[state=checked]:border-black dark:data-[state=checked]:border-white"
                      >
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="credit-card" id="credit-card" />
                          <div className="flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            <span className="font-light">Credit Card</span>
                          </div>
                        </div>
                      </Label>
                      <Label 
                        htmlFor="cash" 
                        className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:border-black dark:hover:border-white transition-colors data-[state=checked]:border-black dark:data-[state=checked]:border-white"
                      >
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="cash" id="cash" />
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4" />
                            <span className="font-light">Cash on Delivery</span>
                          </div>
                        </div>
                        <span className="text-xs font-light text-gray-500 dark:text-gray-400">Pay when you receive</span>
                      </Label>
                    </RadioGroup>
                  </div>

                  {paymentMethod === 'credit-card' ? (
                    <>
                      {inputField('cardName', 'Name on Card', 'text', 'John Doe')}
                      {inputField('cardNumber', 'Card Number', 'text', '4242 4242 4242 4242')}
                      <div className="grid sm:grid-cols-2 gap-4">
                        {inputField('expiryDate', 'Expiry Date (MM/YY)', 'text', '12/25')}
                        {inputField('cvv', 'CVV', 'text', '123')}
                      </div>
                      <div className="flex items-center gap-2 text-sm font-light text-gray-500 dark:text-gray-400 pt-2">
                        <Lock className="h-4 w-4"/> Secure SSL Encrypted Payment
                      </div>
                    </>
                  ) : (
                    <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Wallet className="h-5 w-5 text-gray-500 mt-0.5" />
                        <div>
                          <p className="font-light text-black dark:text-white mb-1">Cash on Delivery</p>
                          <p className="text-sm font-light text-gray-600 dark:text-gray-400">
                            Pay with cash when your order is delivered. Please have exact change ready.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-sm font-light text-gray-700 dark:text-gray-300 tracking-wide">
                      Order Notes (Optional)
                    </Label>
                    <textarea
                      id="notes"
                      placeholder="Special instructions, delivery preferences, etc."
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full py-3 px-4 font-light border border-gray-300 dark:border-gray-700 rounded-lg focus:border-black dark:focus:border-white focus:outline-none min-h-[80px] resize-none"
                    />
                  </div>

                  <Button 
                    onClick={() => handleSubmitStep('payment')} 
                    disabled={processing}
                    className="w-full bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6 mt-6 disabled:opacity-50"
                  >
                    {processing ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
                  </Button>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <motion.div 
            className="lg:col-span-1 bg-gray-50 dark:bg-gray-950 p-8 rounded-lg border border-gray-200 dark:border-gray-800 space-y-6 sticky top-24"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-xl font-light text-black dark:text-white pb-4 border-b border-gray-200 dark:border-gray-800 tracking-tight">Order Summary</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-start gap-3 text-sm py-3 border-b border-gray-200 dark:border-gray-800 last:border-b-0">
                  <div className="flex gap-3 items-center">
                    <img 
                      className="w-12 h-12 rounded object-cover bg-gray-200 dark:bg-gray-800" 
                      alt={item.name} 
                      src={item.image || item.imageUrl || item.images?.[0] || "https://images.unsplash.com/photo-1614701535063-a993d682ff63"} 
                    />
                    <div>
                      <p className="font-light text-black dark:text-white leading-tight">{item.name}</p>
                      <p className="text-xs font-light text-gray-500 dark:text-gray-400">
                        Qty: {item.quantity}
                        {item.selectedColor && ` • Color: ${item.selectedColor}`}
                        {item.selectedSize && ` • Size: ${item.selectedSize}`}
                      </p>
                    </div>
                  </div>
                  <p className="font-light text-black dark:text-white whitespace-nowrap">${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-800 text-sm font-light">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between text-lg font-light text-black dark:text-white pt-4 border-t border-gray-200 dark:border-gray-800">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="pt-4 text-xs font-light text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
              {paymentMethod === 'cash' ? (
                <p className="flex items-center gap-1">
                  <DollarSign className="h-3 w-3" /> You'll pay when the order arrives
                </p>
              ) : (
                <p className="flex items-center gap-1">
                  <Lock className="h-3 w-3" /> Your payment is secure and encrypted
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
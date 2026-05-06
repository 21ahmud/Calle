import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '@/App';
import { collection, query, where, orderBy, getDocs, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase-config';
import { Package, Clock, CheckCircle, XCircle, Truck, Calendar, DollarSign, Loader2, ShoppingBag, MapPin, CreditCard, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from '@/components/ui/use-toast';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [trackingDialogOpen, setTrackingDialogOpen] = useState(false);
  const { currentUser } = useContext(AuthContext);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        console.log('Fetching orders for user:', currentUser.uid);
        
        // SIMPLIFIED QUERY - Remove orderBy while waiting for index
        let ordersQuery = query(
          collection(db, 'orders'),
          where('userId', '==', currentUser.uid),
          // Temporarily remove orderBy to avoid index error
          // orderBy('createdAt', 'desc')
          limit(50) // Limit results to avoid performance issues
        );
        
        let querySnapshot = await getDocs(ordersQuery);
        
        // If no results with userId, try by email
        if (querySnapshot.empty && currentUser.email) {
          console.log('No orders found with userId, trying email...');
          ordersQuery = query(
            collection(db, 'orders'),
            where('customerEmail', '==', currentUser.email),
            // Temporarily remove orderBy
            // orderBy('createdAt', 'desc')
            limit(50)
          );
          querySnapshot = await getDocs(ordersQuery);
        }
        
        const ordersData = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          ordersData.push({ 
            id: doc.id, 
            ...data,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt
          });
        });
        
        // Sort client-side as a temporary workaround
        ordersData.sort((a, b) => {
          const dateA = a.createdAt || new Date(0);
          const dateB = b.createdAt || new Date(0);
          return new Date(dateB) - new Date(dateA); // Descending
        });
        
        console.log('Found orders:', ordersData.length);
        setOrders(ordersData);
      } catch (error) {
        console.error('Error fetching orders:', error);
        
        // If it's still an index error, show a user-friendly message
        if (error.code === 'failed-precondition') {
          toast({
            title: "Loading Orders",
            description: "Your orders are being prepared. Please refresh in a moment.",
            variant: "default",
          });
        } else {
          toast({
            title: "Error",
            description: "Failed to load orders. Please try again.",
            variant: "destructive",
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [currentUser, navigate, toast]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'processing':
        return <Package className="h-4 w-4" />;
      case 'shipped':
        return <Truck className="h-4 w-4" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'shipped':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleTrackOrder = (order) => {
    setTrackingOrder(order);
    setTrackingDialogOpen(true);
  };

  const getTrackingSteps = (status) => {
    const steps = [
      { name: 'Order Placed', status: 'pending', icon: Package },
      { name: 'Processing', status: 'processing', icon: Clock },
      { name: 'Shipped', status: 'shipped', icon: Truck },
      { name: 'Delivered', status: 'delivered', icon: CheckCircle }
    ];

    const statusOrder = ['pending', 'processing', 'shipped', 'delivered'];
    const currentIndex = statusOrder.indexOf(status);

    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex
    }));
  };

  if (loading) {
    return (
      <div className="section-padding-x section-padding-y bg-white dark:bg-black min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-gray-400" />
          <p className="text-sm font-light text-gray-600 dark:text-gray-400">Loading your orders...</p>
          <p className="text-xs text-gray-500">This may take a moment while indexes are building</p>
        </div>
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
          <h1 className="text-4xl md:text-5xl font-light text-black dark:text-white mb-3 tracking-tight">
            My Orders
          </h1>
          <p className="text-sm font-light text-gray-600 dark:text-gray-400 tracking-wide">
            {orders.length > 0 
              ? `You have ${orders.length} order${orders.length > 1 ? 's' : ''}`
              : 'Track and manage all your orders in one place'
            }
          </p>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20 bg-gray-50 dark:bg-gray-950 rounded-lg border border-gray-200 dark:border-gray-800"
          >
            <ShoppingBag className="h-20 w-20 mx-auto text-gray-300 dark:text-gray-700 mb-6" />
            <h2 className="text-2xl font-light text-black dark:text-white mb-3 tracking-tight">
              No orders yet
            </h2>
            <p className="text-sm font-light text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              Looks like you haven't placed any orders yet. Start shopping to see your orders here!
            </p>
            <Button asChild className="bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6">
              <Link to="/products">Start Shopping</Link>
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-black">
                  <CardHeader className="pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="space-y-2">
                        <CardTitle className="text-lg font-light text-black dark:text-white flex items-center gap-2 tracking-tight">
                          <Package className="h-5 w-5 text-gray-400" />
                          Order #{order.id.slice(-8).toUpperCase()}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm font-light text-gray-600 dark:text-gray-400">
                          <Calendar className="h-4 w-4" />
                          {formatDate(order.createdAt)}
                        </div>
                      </div>
                      <Badge className={`${getStatusColor(order.status)} flex items-center gap-1 px-3 py-1 font-light`}>
                        {getStatusIcon(order.status)}
                        <span className="capitalize">{order.status || 'pending'}</span>
                      </Badge>
                    </div>
                  </CardHeader>

                  <Separator className="bg-gray-200 dark:bg-gray-800" />

                  <CardContent className="pt-6 space-y-6">
                    <div className="space-y-3">
                      {order.items && order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-950">
                          <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-200 dark:bg-gray-800 flex-shrink-0">
                            {item.image ? (
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="h-6 w-6 text-gray-400" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-light text-black dark:text-white truncate">
                              {item.name}
                            </h4>
                            <p className="text-sm font-light text-gray-600 dark:text-gray-400">
                              Qty: {item.quantity} × EGP {item.price?.toFixed(2) || '0.00'}
                            </p>
                            {(item.selectedColor || item.selectedSize) && (
                              <p className="text-xs font-light text-gray-500 dark:text-gray-500">
                                {item.selectedColor && `${item.selectedColor}`}
                                {item.selectedColor && item.selectedSize && ' • '}
                                {item.selectedSize && `Size ${item.selectedSize}`}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-light text-black dark:text-white">
                              EGP {((item.quantity || 1) * (item.price || 0)).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator className="bg-gray-200 dark:bg-gray-800" />

                    <div className="space-y-2 text-sm font-light">
                      <div className="flex justify-between text-gray-600 dark:text-gray-400">
                        <span>Subtotal</span>
                        <span>EGP {order.subtotal?.toFixed(2) || '0.00'}</span>
                      </div>
                      <div className="flex justify-between text-gray-600 dark:text-gray-400">
                        <span>Shipping</span>
                        <span>{order.shipping === 0 ? 'Free' : `EGP ${order.shipping?.toFixed(2) || '0.00'}`}</span>
                      </div>
                      <div className="flex justify-between text-gray-600 dark:text-gray-400">
                        <span>Tax</span>
                        <span>EGP {order.tax?.toFixed(2) || '0.00'}</span>
                      </div>
                      <Separator className="bg-gray-200 dark:bg-gray-800" />
                      <div className="flex justify-between items-center pt-2">
                        <span className="font-light text-black dark:text-white flex items-center gap-2 text-base">
                          <DollarSign className="h-4 w-4" />
                          Total
                        </span>
                        <span className="text-xl font-light text-black dark:text-white">
                          EGP {order.total?.toFixed(2) || '0.00'}
                        </span>
                      </div>
                    </div>

                    {order.shippingAddress && (
                      <>
                        <Separator className="bg-gray-200 dark:bg-gray-800" />
                        <div className="text-sm font-light">
                          <h4 className="font-light text-black dark:text-white mb-2 flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            Shipping Address
                          </h4>
                          <div className="pl-6 space-y-0.5 text-gray-600 dark:text-gray-400">
                            <p>{order.customerName}</p>
                            <p>{order.shippingAddress.address}</p>
                            <p>
                              {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                            </p>
                            <p>{order.shippingAddress.country}</p>
                          </div>
                        </div>
                      </>
                    )}

                    {order.paymentMethod && (
                      <>
                        <Separator className="bg-gray-200 dark:bg-gray-800" />
                        <div className="flex items-center justify-between text-sm font-light">
                          <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            Payment Method
                          </span>
                          <span className="text-black dark:text-white">
                            {order.paymentMethod}
                            {order.cardLastFour && ` ••••${order.cardLastFour}`}
                          </span>
                        </div>
                      </>
                    )}

                    {order.notes && (
                      <>
                        <Separator className="bg-gray-200 dark:bg-gray-800" />
                        <div className="text-sm font-light">
                          <h4 className="font-light text-black dark:text-white mb-1 flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-400" />
                            Order Notes
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400 pl-6">{order.notes}</p>
                        </div>
                      </>
                    )}

                    <div className="flex gap-3 pt-4">
                      <Button 
                        variant="outline" 
                        className="flex-1 border-gray-300 dark:border-gray-700 font-light text-sm tracking-wide"
                        asChild
                      >
                        <Link to={`/products`}>Continue Shopping</Link>
                      </Button>
                      {order.status !== 'cancelled' && (
                        <Button 
                          className="flex-1 bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black font-light text-sm tracking-wide"
                          onClick={() => handleTrackOrder(order)}
                        >
                          <Truck className="h-4 w-4 mr-2" />
                          Track Order
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={trackingDialogOpen} onOpenChange={setTrackingDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light tracking-tight">Order Tracking</DialogTitle>
            <DialogDescription className="font-light">
              Track your order #{trackingOrder?.id.slice(-8).toUpperCase()}
            </DialogDescription>
          </DialogHeader>

          {trackingOrder && (
            <div className="space-y-8 py-6">
              <div className="relative">
                {getTrackingSteps(trackingOrder.status).map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={index} className="relative flex items-start mb-8 last:mb-0">
                      {index !== getTrackingSteps(trackingOrder.status).length - 1 && (
                        <div 
                          className={`absolute left-5 top-12 w-0.5 h-16 ${
                            step.completed ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-800'
                          }`}
                        />
                      )}
                      <div className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                        step.completed 
                          ? 'bg-green-500 border-green-500' 
                          : step.current
                          ? 'bg-white dark:bg-black border-blue-500'
                          : 'bg-white dark:bg-black border-gray-200 dark:border-gray-800'
                      }`}>
                        <Icon className={`h-5 w-5 ${
                          step.completed 
                            ? 'text-white' 
                            : step.current
                            ? 'text-blue-500'
                            : 'text-gray-400'
                        }`} />
                      </div>
                      <div className="ml-4 flex-1">
                        <p className={`font-light ${
                          step.completed || step.current
                            ? 'text-black dark:text-white' 
                            : 'text-gray-400'
                        }`}>
                          {step.name}
                        </p>
                        {step.current && (
                          <p className="text-sm font-light text-gray-600 dark:text-gray-400 mt-1">
                            Current Status
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {trackingOrder.trackingNumber && (
                <div className="bg-gray-50 dark:bg-gray-950 rounded-lg p-4 border border-gray-200 dark:border-gray-800">
                  <h4 className="text-sm font-light text-gray-600 dark:text-gray-400 mb-2">Tracking Number</h4>
                  <p className="font-mono text-lg font-light text-black dark:text-white">
                    {trackingOrder.trackingNumber}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 text-sm font-light">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 mb-1">Order Date</p>
                  <p className="text-black dark:text-white">{formatDate(trackingOrder.createdAt)}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-gray-400 mb-1">Shipping Method</p>
                  <p className="text-black dark:text-white capitalize">
                    {trackingOrder.shippingMethod || 'Standard'}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-600 dark:text-gray-400 mb-1">Delivery Address</p>
                  <p className="text-black dark:text-white">
                    {trackingOrder.shippingAddress?.address}, {trackingOrder.shippingAddress?.city}, {trackingOrder.shippingAddress?.postalCode}, {trackingOrder.shippingAddress?.country}
                  </p>
                </div>
              </div>

              {trackingOrder.status === 'cancelled' && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-red-800 dark:text-red-400">
                    <XCircle className="h-5 w-5" />
                    <p className="font-light">This order has been cancelled</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-800">
            <Button 
              variant="outline" 
              onClick={() => setTrackingDialogOpen(false)}
              className="font-light"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OrdersPage;
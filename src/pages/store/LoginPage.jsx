import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthContext } from '@/App';
import { useToast } from "@/components/ui/use-toast";
import { LogIn, Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase-config';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      await login(email, password);
      
      // Get user data to check role
      const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
      const userData = userDoc.data();
      
      // Redirect based on role
      if (userData?.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        // Redirect to previous page or home
        const from = location.state?.from?.pathname || '/';
        navigate(from);
      }
    } catch (error) {
      let errorMessage = "Failed to login. Please try again.";
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = "No account found with this email.";
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = "Incorrect password.";
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = "Invalid email address.";
      } else if (error.code === 'auth/invalid-credential') {
        errorMessage = "Invalid email or password.";
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = "Too many failed attempts. Please try again later.";
      }
      
      toast({
        title: "Login Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center section-padding-x section-padding-y bg-white dark:bg-black">
      <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 p-8 sm:p-12 rounded-lg shadow-sm">
          <div className="text-center mb-10">
            <Link to="/" className="inline-block mb-8">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <span 
                  className="text-3xl font-bold tracking-tight text-black dark:text-white" 
                  style={{ 
                    fontFamily: 'system-ui, -apple-system, sans-serif', 
                    letterSpacing: '-0.02em',
                    fontWeight: '600'
                  }}
                >
                  CALLE
                </span>
              </motion.div>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-light text-black dark:text-white mb-3 tracking-tight">Welcome Back</h1>
            <p className="text-sm font-light text-gray-600 dark:text-gray-400 tracking-wide">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="block text-sm font-light text-gray-700 dark:text-gray-200 mb-2 tracking-wide">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/3 transform -tran]slate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-600 hover:text-black dark:hover:text-white" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@example.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  className="pl-12 py-6 text-base font-light border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white" 
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="password" className="block text-sm font-light text-gray-700 dark:text-gray-200 mb-2 tracking-wide">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-600 hover:text-black dark:hover:text-white" />
                <Input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                  className="pl-12 pr-12 py-6 text-base font-light border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black dark:text-gray-600 dark:hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <div className="text-right mt-3">
                <Link to="/forgot-password" className="text-sm font-light text-gray-600 dark:text-gray-200 hover:text-black dark:hover:text-white transition-colors">Forgot password?</Link>
              </div>
            </div>

            <Button 
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black text-sm font-light tracking-wide uppercase px-8 py-6 transition-all duration-300 mt-8" 
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm font-light text-gray-600 dark:text-gray-200">
            Don't have an account?{' '}
            <Link to="/signup" className="text-black dark:text-white hover:underline font-medium">
              Create one
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
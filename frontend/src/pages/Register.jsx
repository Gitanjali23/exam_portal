import { Link } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';

/**
 * Register Component
 * Implements a clean, centered registration form using modular UI components.
 */
export default function Register() {
  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4 animate-in fade-in duration-700">
      {/* 1. Auth Card Container */}
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl shadow-slate-200 border border-slate-100 w-full max-w-md space-y-8">
        
        {/* 2. Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Create Account</h1>
          <p className="text-slate-500 font-medium mt-2">Sign up to start your journey</p>
        </div>

        {/* 3. Form Section */}
        <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          <InputField 
            label="Full Name" 
            placeholder="Saurabh Kumar" 
            type="text"
          />
          <InputField 
            label="Email Address" 
            placeholder="saurabh@example.com" 
            type="email"
          />
          <InputField 
            label="Password" 
            placeholder="••••••••" 
            type="password"
          />

          <div className="pt-2">
            <Button variant="primary" className="w-full py-4 text-lg">
              Register Now
            </Button>
          </div>
        </form>

        {/* 4. Footer Section */}
        <div className="pt-6 border-t border-slate-50 text-center">
          <p className="text-slate-500 text-sm">
            Already have an account?{' '}
            <Link to="/" className="text-indigo-600 font-bold hover:text-indigo-500 transition-colors underline underline-offset-4">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

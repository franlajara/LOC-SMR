import React, { useState, useEffect } from 'react';
import { Lock, Mail, ArrowRight } from 'lucide-react';

// Reemplaza esto con tu Client ID real de Google Cloud Console
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

interface LoginProps {
  onLogin: (email: string, password: string) => void;
  onGoogleLogin: (email: string) => void;
  error?: string;
}

const Login: React.FC<LoginProps> = ({ onLogin, onGoogleLogin, error }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  // Helper to decode JWT without external library
  const parseJwt = (token: string) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      return null;
    }
  };

  useEffect(() => {
    const handleCredentialResponse = (response: any) => {
      const responsePayload = parseJwt(response.credential);
      if (responsePayload && responsePayload.email) {
        onGoogleLogin(responsePayload.email);
      }
    };

    if ((window as any).google) {
      (window as any).google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredentialResponse
      });

      (window as any).google.accounts.id.renderButton(
        document.getElementById("googleSignInDiv"),
        { theme: "outline", size: "large", width: "100%" } 
      );
    }
  }, [onGoogleLogin]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#DBDFC9]/30 relative overflow-hidden">
      {/* Background Decorative Elements imitating the brand style */}
      <div className="absolute top-[-10%] left-[-5%] w-64 h-64 rounded-full bg-[#75876E]/10 blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-80 h-80 rounded-full bg-[#D1AA4E]/10 blur-3xl"></div>

      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md z-10 border border-white/50 backdrop-blur-sm">
        <div className="text-center mb-8">
          {/* Logo Container */}
          <div className="w-32 h-32 mx-auto mb-6 bg-[#DBDFC9] rounded-full flex items-center justify-center overflow-hidden shadow-md border-4 border-white">
             <img 
               src="/logo.png" 
               alt="LOC Logo" 
               className="w-full h-full object-cover"
               onError={(e) => {
                 // Fallback if image not found
                 e.currentTarget.style.display = 'none';
                 e.currentTarget.parentElement!.innerHTML = '<span class="text-3xl font-bold text-[#75876E]">LOC</span>';
               }}
             />
          </div>
          
          <h1 className="text-3xl font-bold text-[#020202] tracking-tight font-[Inter]">LOC</h1>
          <h2 className="text-sm font-light text-[#75876E] tracking-[0.2em] mt-1 uppercase">Smart Room BCN</h2>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Usuario / Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="admin@loc.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Contraseña</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-[#75876E]/20 text-sm font-semibold text-white bg-[#75876E] hover:bg-[#5e6d58] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#75876E] transition-all mt-4"
          >
            Iniciar Sesión
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between">
          <span className="border-b w-1/5 border-gray-200 lg:w-1/4"></span>
          <span className="text-xs text-center text-gray-400 uppercase">o continuar con</span>
          <span className="border-b w-1/5 border-gray-200 lg:w-1/4"></span>
        </div>

        <div className="mt-6">
          <div id="googleSignInDiv" className="w-full flex justify-center"></div>
        </div>

        <div className="mt-8 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} LOC Smart Room BCN. Todos los derechos reservados.
        </div>
      </div>
    </div>
  );
};

export default Login;
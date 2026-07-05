"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, ArrowLeft, ShieldCheck, Mail, Eye, EyeOff } from "lucide-react";
import { PasswordStrengthInput } from "./password-strength";
import { supabase } from "@/lib/supabase";
import { QRCodeSVG } from "qrcode.react";

// Pupil component
const Pupil = ({ size = 12, maxDistance = 5, pupilColor = "black", forceLookX, forceLookY }: any) => {
  const [mouseX, setMouseX] = useState<number>(0);
  const [mouseY, setMouseY] = useState<number>(0);
  const pupilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseX(e.clientX);
      setMouseY(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const calculatePupilPosition = () => {
    if (!pupilRef.current) return { x: 0, y: 0 };
    if (forceLookX !== undefined && forceLookY !== undefined) return { x: forceLookX, y: forceLookY };

    const pupil = pupilRef.current.getBoundingClientRect();
    const pupilCenterX = pupil.left + pupil.width / 2;
    const pupilCenterY = pupil.top + pupil.height / 2;
    const deltaX = mouseX - pupilCenterX;
    const deltaY = mouseY - pupilCenterY;
    const distance = Math.min(Math.sqrt(deltaX ** 2 + deltaY ** 2), maxDistance);
    const angle = Math.atan2(deltaY, deltaX);
    return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance };
  };

  const pos = calculatePupilPosition();
  return (
    <div ref={pupilRef} className="rounded-full" style={{ width: size, height: size, backgroundColor: pupilColor, transform: `translate(${pos.x}px, ${pos.y}px)`, transition: 'transform 0.1s ease-out' }} />
  );
};

// EyeBall component
const EyeBall = ({ size = 48, pupilSize = 16, maxDistance = 10, eyeColor = "white", pupilColor = "black", isBlinking = false, forceLookX, forceLookY }: any) => {
  const [mouseX, setMouseX] = useState<number>(0);
  const [mouseY, setMouseY] = useState<number>(0);
  const eyeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => { setMouseX(e.clientX); setMouseY(e.clientY); };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const calculatePupilPosition = () => {
    if (!eyeRef.current) return { x: 0, y: 0 };
    if (forceLookX !== undefined && forceLookY !== undefined) return { x: forceLookX, y: forceLookY };

    const eye = eyeRef.current.getBoundingClientRect();
    const eyeCenterX = eye.left + eye.width / 2;
    const eyeCenterY = eye.top + eye.height / 2;
    const deltaX = mouseX - eyeCenterX;
    const deltaY = mouseY - eyeCenterY;
    const distance = Math.min(Math.sqrt(deltaX ** 2 + deltaY ** 2), maxDistance);
    const angle = Math.atan2(deltaY, deltaX);
    return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance };
  };

  const pos = calculatePupilPosition();
  return (
    <div ref={eyeRef} className="rounded-full flex items-center justify-center transition-all duration-150" style={{ width: size, height: isBlinking ? '2px' : size, backgroundColor: eyeColor, overflow: 'hidden' }}>
      {!isBlinking && (
        <div className="rounded-full" style={{ width: pupilSize, height: pupilSize, backgroundColor: pupilColor, transform: `translate(${pos.x}px, ${pos.y}px)`, transition: 'transform 0.1s ease-out' }} />
      )}
    </div>
  );
};

type AuthMode = 'login' | 'signup' | 'mfa-enroll' | 'mfa-verify' | 'forgot-password' | 'update-password';

export function LoginPage({ onLogin }: { onLogin: (email: string, pass: string) => Promise<boolean> }) {
  const [mode, setMode] = useState<AuthMode>('login');
  
  const [email, setEmail] = useState("ag9393175@gmail.com");
  const [password, setPassword] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [mfaQrCode, setMfaQrCode] = useState("");
  const [mfaSecret, setMfaSecret] = useState("");
  const [factorId, setFactorId] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // For animation state

  const purpleRef = useRef<HTMLDivElement>(null);
  const blackRef = useRef<HTMLDivElement>(null);
  const yellowRef = useRef<HTMLDivElement>(null);
  const orangeRef = useRef<HTMLDivElement>(null);

  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => { setMouseX(e.clientX); setMouseY(e.clientY); };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const calculatePosition = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ref.current) return { faceX: 0, faceY: 0, bodySkew: 0 };
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 3; 
    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;
    return { 
      faceX: Math.max(-15, Math.min(15, deltaX / 20)), 
      faceY: Math.max(-10, Math.min(10, deltaY / 30)), 
      bodySkew: Math.max(-6, Math.min(6, -deltaX / 120)) 
    };
  };

  const purplePos = calculatePosition(purpleRef);
  const blackPos = calculatePosition(blackRef);
  const yellowPos = calculatePosition(yellowRef);
  const orangePos = calculatePosition(orangeRef);

  // AUTH ACTIONS
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setIsLoading(true);

    try {
      if (mode === 'login') {
        let authError: any = null;
        let requiresMfa = false;

        // If no keys are set, it will throw 'Failed to fetch' or we can just mock it directly.
        try {
          const { data, error } = await supabase.auth.signInWithPassword({ email, password });
          authError = error;
          
          if (!error) {
            const { data: factorsData } = await supabase.auth.mfa.listFactors();
            const totpFactor = factorsData?.totp?.[0];
            if (totpFactor && totpFactor.status === 'verified') requiresMfa = true;
          }
        } catch (e: any) {
          authError = e;
        }
        
        if (authError) {
          // Trigger mock fallback if it's a network error due to missing/placeholder keys
          if (authError.message?.includes('placeholder') || authError.message?.includes('Failed to fetch') || authError.message?.includes('fetch')) {
            const success = await onLogin(email, password);
            if (success) {
              setIsLoading(false);
              return;
            } else {
              throw new Error("Invalid admin credentials.");
            }
          }
          throw authError;
        }

        if (requiresMfa) {
          const { data: factorsData } = await supabase.auth.mfa.listFactors();
          const totpFactor = factorsData?.totp?.[0];

          if (totpFactor && totpFactor.status === 'verified') {
            // Already handled above, but keeping structure
            setFactorId(totpFactor.id);
            setMode('mfa-verify');
          } else {
            try {
              // Require them to enroll
              const { data: enrollData, error: enrollError } = await supabase.auth.mfa.enroll({ factorType: 'totp' });
              if (enrollError) throw enrollError;
              setFactorId(enrollData.id);
              setMfaQrCode(enrollData.totp.qr_code);
              setMfaSecret(enrollData.totp.secret);
              setMode('mfa-enroll');
            } catch (enrollErr: any) {
               // Fallback if MFA fails due to no backend
               if (enrollErr.message?.includes('Failed to fetch') || enrollErr.message?.includes('placeholder')) {
                  const success = await onLogin(email, password);
                  if (success) { setIsLoading(false); return; }
               }
               throw enrollErr;
            }
          }
        } // End requiresMfa
      } // End mode === login
      else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage("Account created! You can now log in and set up 2FA.");
        setMode('login');
      }
      else if (mode === 'mfa-enroll') {
        const challenge = await supabase.auth.mfa.challenge({ factorId });
        if (challenge.error) throw challenge.error;
        const verify = await supabase.auth.mfa.verify({ factorId, challengeId: challenge.data.id, code: mfaCode });
        if (verify.error) throw verify.error;
        // Successfully enrolled and verified
        await onLogin(email, password);
      }
      else if (mode === 'mfa-verify') {
        const challenge = await supabase.auth.mfa.challenge({ factorId });
        if (challenge.error) throw challenge.error;
        const verify = await supabase.auth.mfa.verify({ factorId, challengeId: challenge.data.id, code: mfaCode });
        if (verify.error) throw verify.error;
        // Success
        await onLogin(email, password);
      }
      else if (mode === 'forgot-password') {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
        setMessage("Password reset link sent to your email.");
      }
      else if (mode === 'update-password') {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setMessage("Password updated successfully.");
        setMode('login');
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full grid lg:grid-cols-2">
      {/* Left Design Section */}
      <div className="relative hidden lg:flex flex-col justify-between bg-[#0EA5E9] p-12 text-white overflow-hidden">
        <div className="relative z-20">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <div className="size-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Sparkles className="size-4 text-white" />
            </div>
            <span>Admin Portal</span>
          </div>
        </div>

        <div className="relative z-20 flex items-end justify-center h-[500px]">
          <div className="relative" style={{ width: '550px', height: '400px' }}>
            {/* Purple */}
            <div ref={purpleRef} className="absolute bottom-0 transition-all duration-700 ease-in-out" style={{ left: '70px', width: '180px', height: (isTyping || (password.length > 0 && !showPassword)) ? '440px' : '400px', backgroundColor: '#6C3FF5', borderRadius: '10px 10px 0 0', zIndex: 1, transform: `skewX(${purplePos.bodySkew}deg) ${(isTyping) ? 'translateX(40px)' : ''}`, transformOrigin: 'bottom center' }}>
              <div className="absolute flex gap-8 transition-all duration-700 ease-in-out" style={{ left: `${45 + purplePos.faceX}px`, top: `${40 + purplePos.faceY}px` }}>
                <EyeBall size={18} pupilSize={7} maxDistance={5} forceLookX={isTyping ? 3 : undefined} />
                <EyeBall size={18} pupilSize={7} maxDistance={5} forceLookX={isTyping ? 3 : undefined} />
              </div>
            </div>
            {/* Black */}
            <div ref={blackRef} className="absolute bottom-0 transition-all duration-700 ease-in-out" style={{ left: '240px', width: '120px', height: '310px', backgroundColor: '#2D2D2D', borderRadius: '8px 8px 0 0', zIndex: 2, transform: `skewX(${blackPos.bodySkew}deg)`, transformOrigin: 'bottom center' }}>
              <div className="absolute flex gap-6 transition-all duration-700 ease-in-out" style={{ left: `${26 + blackPos.faceX}px`, top: `${32 + blackPos.faceY}px` }}>
                <EyeBall size={16} pupilSize={6} maxDistance={4} />
                <EyeBall size={16} pupilSize={6} maxDistance={4} />
              </div>
            </div>
            {/* Orange */}
            <div ref={orangeRef} className="absolute bottom-0 transition-all duration-700 ease-in-out" style={{ left: '0px', width: '240px', height: '200px', zIndex: 3, backgroundColor: '#FF9B6B', borderRadius: '120px 120px 0 0', transform: `skewX(${orangePos.bodySkew}deg)`, transformOrigin: 'bottom center' }}>
              <div className="absolute flex gap-8 transition-all duration-200 ease-out" style={{ left: `${82 + orangePos.faceX}px`, top: `${90 + orangePos.faceY}px` }}>
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" />
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" />
              </div>
            </div>
            {/* Yellow */}
            <div ref={yellowRef} className="absolute bottom-0 transition-all duration-700 ease-in-out" style={{ left: '310px', width: '140px', height: '230px', backgroundColor: '#E8D754', borderRadius: '70px 70px 0 0', zIndex: 4, transform: `skewX(${yellowPos.bodySkew}deg)`, transformOrigin: 'bottom center' }}>
              <div className="absolute flex gap-6 transition-all duration-200 ease-out" style={{ left: `${52 + yellowPos.faceX}px`, top: `${40 + yellowPos.faceY}px` }}>
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" />
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-20 flex flex-col gap-2 text-sm text-white/80">
          <p className="font-bold">Enterprise Grade Security</p>
          <p className="text-white/60">Protected by Advanced Meta 2FA System</p>
        </div>

        <div className="absolute inset-0 bg-white/[0.05] bg-[size:20px_20px]" />
        <div className="absolute top-1/4 right-1/4 size-64 bg-white/10 rounded-full blur-3xl" />
      </div>

      {/* Right Login Section */}
      <div className="flex items-center justify-center p-8 bg-[#FAF9F6] text-[#111611] relative">
        <div className="w-full max-w-[420px]">
          
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black tracking-tight mb-2">
              {mode === 'login' && 'Secure Access'}
              {mode === 'signup' && 'Create Admin Account'}
              {mode === 'mfa-enroll' && 'Setup 2-Step Verification'}
              {mode === 'mfa-verify' && '2-Step Verification'}
              {mode === 'forgot-password' && 'Reset Password'}
              {mode === 'update-password' && 'Change Password'}
            </h1>
            <p className="text-neutral-500 text-sm font-medium">
              {mode === 'login' && 'Enter your admin credentials'}
              {mode === 'signup' && 'Register the master admin email'}
              {mode === 'mfa-enroll' && 'Scan the QR code with your authenticator app'}
              {mode === 'mfa-verify' && 'Enter the 6-digit code from your app'}
              {mode === 'forgot-password' && 'We will send you a reset link'}
              {mode === 'update-password' && 'Ensure your new password is secure'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            
            {(mode === 'login' || mode === 'signup' || mode === 'forgot-password' || mode === 'update-password') && (
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-bold text-[#111611]">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 bg-white border-neutral-200 focus:border-[#0EA5E9] pl-12"
                  />
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-sm font-bold text-[#111611]">Password</Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setIsTyping(true); }}
                    onBlur={() => setIsTyping(false)}
                    required
                    className="h-12 bg-white border-neutral-200 focus:border-[#0EA5E9] pr-10"
                  />
                  <button
                    className="absolute inset-y-0 end-0 flex h-full w-10 items-center justify-center text-neutral-400 hover:text-neutral-700 transition-colors"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            {(mode === 'signup' || mode === 'update-password') && (
              <PasswordStrengthInput value={password} onChange={setPassword} />
            )}

            {(mode === 'mfa-enroll' || mode === 'mfa-verify') && (
              <div className="space-y-6 flex flex-col items-center">
                {mode === 'mfa-enroll' && mfaQrCode && (
                  <div className="p-4 bg-white rounded-xl shadow-sm border border-neutral-200">
                    <QRCodeSVG value={mfaQrCode} size={200} />
                  </div>
                )}
                <div className="w-full space-y-2">
                  <Label className="text-sm font-bold text-[#111611]">Authenticator Code</Label>
                  <Input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                    required
                    className="h-14 text-center text-2xl tracking-[0.5em] font-mono bg-white"
                  />
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between">
                <button type="button" onClick={() => setMode('forgot-password')} className="text-sm text-[#0EA5E9] hover:underline font-bold">Forgot password?</button>
              </div>
            )}

            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg font-medium">{error}</div>
            )}
            {message && (
              <div className="p-3 text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg font-medium">{message}</div>
            )}

            <Button type="submit" className="w-full h-12 text-base font-bold bg-[#0EA5E9] text-white hover:bg-[#0EA5E9]/90" disabled={isLoading}>
              {isLoading ? "Processing..." : 
               mode === 'login' ? "Sign In" : 
               mode === 'signup' ? "Register Admin" : 
               mode === 'forgot-password' ? "Send Reset Link" :
               mode === 'update-password' ? "Update Password" :
               "Verify & Authenticate"}
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-neutral-200 flex flex-col gap-3">
            {mode !== 'login' && (
              <button type="button" onClick={() => {setMode('login'); setError(''); setMessage('');}} className="text-sm font-medium text-neutral-500 hover:text-neutral-900 flex items-center justify-center gap-2">
                <ArrowLeft className="w-4 h-4" /> Back to Login
              </button>
            )}
            {mode === 'login' && (
              <>
                <button type="button" onClick={() => setMode('signup')} className="text-sm font-medium text-neutral-500 hover:text-neutral-900">
                  Register new admin account
                </button>
                <button type="button" onClick={() => setMode('update-password')} className="text-sm font-medium text-neutral-500 hover:text-neutral-900">
                  Change Password securely
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

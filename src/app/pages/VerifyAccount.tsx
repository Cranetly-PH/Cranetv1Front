import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Mail, Phone, Upload, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';

export function VerifyAccount() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [verificationStatus, setVerificationStatus] = useState({
    email: false,
    phone: false,
    id: false,
  });
  const [emailCode, setEmailCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneCode, setPhoneCode] = useState('');
  const [idFile, setIdFile] = useState<File | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('verificationStatus');
    if (saved) {
      setVerificationStatus(JSON.parse(saved));
    }
  }, []);

  const saveStatus = (newStatus: typeof verificationStatus) => {
    setVerificationStatus(newStatus);
    localStorage.setItem('verificationStatus', JSON.stringify(newStatus));
  };

  const handleEmailVerification = () => {
    alert('Verification code sent to ' + user?.email);
  };

  const handleVerifyEmailCode = () => {
    if (emailCode) {
      const newStatus = { ...verificationStatus, email: true };
      saveStatus(newStatus);
      alert('Email verified successfully!');
    }
  };

  const handlePhoneVerification = () => {
    if (phoneNumber) {
      alert('Verification code sent to ' + phoneNumber);
    }
  };

  const handleVerifyPhoneCode = () => {
    if (phoneCode) {
      const newStatus = { ...verificationStatus, phone: true };
      saveStatus(newStatus);
      alert('Phone verified successfully!');
    }
  };

  const handleIdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIdFile(file);
      setTimeout(() => {
        const newStatus = { ...verificationStatus, id: true };
        saveStatus(newStatus);
        alert('ID uploaded successfully! Verification pending.');
      }, 1000);
    }
  };

  const isFullyVerified = verificationStatus.email && verificationStatus.phone && verificationStatus.id;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/profile')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">Account Verification</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Complete verification to post products and place orders
          </p>
        </div>
      </div>

      {/* Status Banner */}
      <div className={`rounded-lg p-4 ${isFullyVerified ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800'}`}>
        <div className="flex items-center gap-3">
          {isFullyVerified ? (
            <CheckCircle className="h-6 w-6 text-green-600" />
          ) : (
            <AlertCircle className="h-6 w-6 text-yellow-600" />
          )}
          <div>
            <h3 className={`text-sm ${isFullyVerified ? 'text-green-900 dark:text-green-300' : 'text-yellow-900 dark:text-yellow-300'}`}>
              {isFullyVerified ? 'Account Fully Verified' : 'Verification Required'}
            </h3>
            <p className={`text-xs ${isFullyVerified ? 'text-green-700 dark:text-green-400' : 'text-yellow-700 dark:text-yellow-400'}`}>
              {isFullyVerified
                ? 'You can post products and place orders'
                : 'Complete all verifications to unlock full features'}
            </p>
          </div>
        </div>
      </div>

      {/* Email Verification */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg text-gray-900 dark:text-white">Email Verification</h2>
          </div>
          {verificationStatus.email && (
            <span className="flex items-center gap-1 text-sm text-green-600">
              <CheckCircle className="h-4 w-4" />
              Verified
            </span>
          )}
        </div>
        {!verificationStatus.email ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Verify your email: {user?.email}</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={emailCode}
                onChange={(e) => setEmailCode(e.target.value)}
                placeholder="Enter verification code"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleVerifyEmailCode}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Verify
              </button>
            </div>
            <button
              onClick={handleEmailVerification}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Send verification code
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-600 dark:text-gray-400">Your email has been verified</p>
        )}
      </div>

      {/* Phone Verification */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg text-gray-900 dark:text-white">Phone Verification</h2>
          </div>
          {verificationStatus.phone && (
            <span className="flex items-center gap-1 text-sm text-green-600">
              <CheckCircle className="h-4 w-4" />
              Verified
            </span>
          )}
        </div>
        {!verificationStatus.phone ? (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handlePhoneVerification}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Send Code
              </button>
            </div>
            {phoneNumber && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={phoneCode}
                  onChange={(e) => setPhoneCode(e.target.value)}
                  placeholder="Enter verification code"
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleVerifyPhoneCode}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Verify
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-gray-600 dark:text-gray-400">Your phone number has been verified</p>
        )}
      </div>

      {/* ID Verification */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg text-gray-900 dark:text-white">ID Verification</h2>
          </div>
          {verificationStatus.id && (
            <span className="flex items-center gap-1 text-sm text-green-600">
              <CheckCircle className="h-4 w-4" />
              Verified
            </span>
          )}
        </div>
        {!verificationStatus.id ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Upload a valid government-issued ID for verification
            </p>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <label className="cursor-pointer">
                <span className="text-sm text-blue-600 hover:text-blue-700">
                  Click to upload ID
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleIdUpload}
                  className="hidden"
                />
              </label>
              {idFile && (
                <p className="text-xs text-gray-500 mt-2">
                  Uploaded: {idFile.name}
                </p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-600 dark:text-gray-400">Your ID has been verified</p>
        )}
      </div>
    </div>
  );
}

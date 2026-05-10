import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Building2, Truck, UserCircle, TrendingUp } from 'lucide-react';
import { useEffect } from 'react';

export function AccountTypeSelection() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const signupData = sessionStorage.getItem('signupData');
    if (!signupData) {
      navigate('/signup');
    }
  }, [navigate]);

  const handleSelectType = async (type: 'business' | 'supplier' | 'guest') => {
    const signupDataStr = sessionStorage.getItem('signupData');
    if (!signupDataStr) {
      navigate('/signup');
      return;
    }

    const signupData = JSON.parse(signupDataStr);
    await signup(signupData.email, signupData.password, signupData.name, type);
    sessionStorage.removeItem('signupData');
    navigate('/dashboard');
  };

  const accountTypes = [
    {
      type: 'business' as const,
      title: 'Business',
      description: 'Post requests for supplies and materials, manage procurement',
      icon: Building2,
      color: 'blue',
    },
    {
      type: 'supplier' as const,
      title: 'Supplier',
      description: 'Respond to business needs, offer products and services',
      icon: Truck,
      color: 'green',
    },
    {
      type: 'guest' as const,
      title: 'Guest',
      description: 'Browse and explore the marketplace',
      icon: UserCircle,
      color: 'gray',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center">
            <TrendingUp className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="mt-6 text-3xl text-gray-900">Choose your account type</h2>
          <p className="mt-2 text-sm text-gray-600">
            Select the option that best describes how you'll use EconoConnect
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {accountTypes.map((accountType) => (
            <button
              key={accountType.type}
              onClick={() => handleSelectType(accountType.type)}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className={`p-4 rounded-full bg-${accountType.color}-100`}>
                  <accountType.icon className={`h-12 w-12 text-${accountType.color}-600`} />
                </div>
                <div>
                  <h3 className="text-xl text-gray-900">{accountType.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{accountType.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

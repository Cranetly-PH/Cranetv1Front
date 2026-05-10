import { useState } from 'react';
import { Search, Send, Paperclip, MoreVertical } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'them';
  timestamp: string;
}

interface Conversation {
  id: number;
  name: string;
  role: 'Seller' | 'Buyer' | 'Logistics';
  orderId: string;
  productName: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  avatar: string;
}

export function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState('');

  const conversations: Conversation[] = [
    {
      id: 0,
      name: 'EconoConnect AI Assistant',
      role: 'Seller' as any,
      orderId: 'AI-SUPPORT',
      productName: 'Customer Support & Guidance',
      lastMessage: 'Hi! How can I help you today?',
      timestamp: 'Always available',
      unread: false,
      avatar: '🤖',
    },
    {
      id: 1,
      name: 'John Steel Co.',
      role: 'Seller',
      orderId: 'ORD-2024-001',
      productName: 'Industrial Steel Beams',
      lastMessage: 'The shipment will arrive tomorrow',
      timestamp: '2h ago',
      unread: true,
      avatar: 'J',
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'Buyer',
      orderId: 'ORD-2024-002',
      productName: 'Office Furniture Set',
      lastMessage: 'Can we schedule a delivery?',
      timestamp: '5h ago',
      unread: false,
      avatar: 'S',
    },
    {
      id: 3,
      name: 'FastShip Logistics',
      role: 'Logistics',
      orderId: 'ORD-2024-003',
      productName: 'Premium Coffee Beans',
      lastMessage: 'Package in transit',
      timestamp: '1d ago',
      unread: false,
      avatar: 'F',
    },
  ];

  const getMessagesForConversation = (convId: number) => {
    if (convId === 0) {
      return [
        { id: 1, text: 'Hello! I\'m your EconoConnect AI Assistant. How can I help you today?', sender: 'them', timestamp: 'Now' },
        { id: 2, text: 'I can help you with:\n• Product inquiries\n• Order tracking\n• Platform navigation\n• General questions', sender: 'them', timestamp: 'Now' },
      ];
    }
    return [
      { id: 1, text: 'Hi, I\'m interested in your steel beams', sender: 'them', timestamp: '10:30 AM' },
      { id: 2, text: 'Hello! Yes, we have them in stock. How many units do you need?', sender: 'me', timestamp: '10:32 AM' },
      { id: 3, text: 'I need about 450 units', sender: 'them', timestamp: '10:35 AM' },
      { id: 4, text: 'Perfect! I can arrange that. The shipment will arrive tomorrow.', sender: 'me', timestamp: '10:40 AM' },
    ];
  };

  const messages = getMessagesForConversation(selectedConversation || 0);

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    // In real app, send message via API
    setMessageInput('');
  };

  const getRoleColor = (role: string, isAI: boolean = false) => {
    if (isAI) return 'bg-gradient-to-r from-blue-500 to-purple-500 text-white';
    switch (role) {
      case 'Seller':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Buyer':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'Logistics':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-[calc(100vh-200px)] bg-white dark:bg-gray-800 rounded-lg shadow flex overflow-hidden">
      {/* Conversations List */}
      <div className="w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg text-gray-900 dark:text-white mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv.id)}
              className={`w-full p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left ${
                selectedConversation === conv.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 ${conv.id === 0 ? 'bg-gradient-to-br from-blue-500 to-purple-500' : 'bg-blue-600'} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                  {conv.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm text-gray-900 dark:text-white truncate">{conv.name}</h3>
                    {conv.unread && (
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mb-1">
                    <span className={`px-2 py-0.5 rounded text-xs ${getRoleColor(conv.role, conv.id === 0)}`}>
                      {conv.id === 0 ? 'AI Assistant' : conv.role}
                    </span>
                    {conv.id !== 0 && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">• {conv.orderId}</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate mb-1">
                    {conv.productName}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {conv.lastMessage}
                    </p>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                      {conv.timestamp}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${selectedConversation === 0 ? 'bg-gradient-to-br from-blue-500 to-purple-500' : 'bg-blue-600'} rounded-full flex items-center justify-center text-white`}>
                {conversations.find(c => c.id === selectedConversation)?.avatar}
              </div>
              <div>
                <h3 className="text-sm text-gray-900 dark:text-white">
                  {conversations.find(c => c.id === selectedConversation)?.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {conversations.find(c => c.id === selectedConversation)?.orderId} • {conversations.find(c => c.id === selectedConversation)?.productName}
                </p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
              <MoreVertical className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender === 'me'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'me' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'}`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                <Paperclip className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              </button>
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
          Select a conversation to start messaging
        </div>
      )}
    </div>
  );
}

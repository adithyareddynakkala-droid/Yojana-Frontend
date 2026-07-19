import { useState, useRef, useEffect } from 'react';
import {
  Building2, Sparkles, ArrowLeft, Send, Paperclip, Mic,
  User, History, Tag, GraduationCap, Home, Briefcase, Wheat,
  CheckCircle2, FileText, ChevronRight, X
} from 'lucide-react';
import { extractProfile, getRecommendations, askYojana, compareSchemes, UserProfile, Scheme } from '../services/api';

function getCategoryStyle(categories: string[] = []) {
  const cat = categories.length > 0 ? categories[0].toLowerCase() : '';
  if (cat.includes('education') || cat.includes('student')) return { icon: GraduationCap, color: 'from-blue-500 to-blue-700' };
  if (cat.includes('housing') || cat.includes('home')) return { icon: Home, color: 'from-indigo-500 to-indigo-700' };
  if (cat.includes('business') || cat.includes('entrepreneur') || cat.includes('finance')) return { icon: Briefcase, color: 'from-emerald-500 to-teal-700' };
  if (cat.includes('agriculture') || cat.includes('farmer')) return { icon: Wheat, color: 'from-green-500 to-green-700' };
  return { icon: FileText, color: 'from-gray-500 to-gray-700' };
}

function isValidUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

interface AIAssistantPageProps {
  onNavigate: (page: string) => void;
}

type ActionType = 'description' | 'documents' | 'application' | 'benefits' | 'eligibility' | 'ask' | 'compare' | null;

interface Message {
  role: 'ai' | 'user';
  text: string;
  schemes?: Scheme[];
}

// Mocked schemes removed

const suggestedCategories = [
  { label: 'Education', icon: GraduationCap },
  { label: 'Housing', icon: Home },
  { label: 'Business', icon: Briefcase },
  { label: 'Agriculture', icon: Wheat },
];

const recentSearches = [
  'Scholarships for engineering students',
  'Housing schemes in Telangana',
  'Farmer income support',
  'Small business loans',
];

export default function AIAssistantPage({ onNavigate }: AIAssistantPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      text: 'Hello 👋\nTell me about yourself and I\'ll recommend government schemes that match your profile.',
    },
  ]);
  const [input, setInput] = useState('');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    age: null,
    gender: null,
    occupation: null,
    income: null,
    state: null
  });
  const [recommendedSchemes, setRecommendedSchemes] = useState<Scheme[]>([]);
  const [selectedAction, setSelectedAction] = useState<ActionType>(null);
  const [askQuestion, setAskQuestion] = useState('');
  const [askLanguage, setAskLanguage] = useState('English');
  const [askAnswer, setAskAnswer] = useState('');
  const [isAskingYojana, setIsAskingYojana] = useState(false);
  const [askError, setAskError] = useState('');
  const [compareScheme2Id, setCompareScheme2Id] = useState('');
  const [compareResult, setCompareResult] = useState<Scheme[] | null>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState('');
  const [compareError, setCompareError] = useState('');
  const lastFetchedProfileRef = useRef<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSelectScheme = (scheme: Scheme | null) => {
    setSelectedScheme(scheme);
    setSelectedAction(null);
    setAskQuestion('');
    setAskLanguage('English');
    setAskAnswer('');
    setAskError('');
    setCompareScheme2Id('');
    setCompareResult(null);
    setCompareError('');
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setLoadingStatus('Thinking...');
    
    const retryTimer = setTimeout(() => {
      setLoadingStatus('AI service is busy. Retrying automatically...');
    }, 3000);

    try {
      const response = await extractProfile(userMsg.text);
      clearTimeout(retryTimer);

      if (!response.success) {
        setMessages((prev) => [...prev, {
          role: 'ai',
          text: response.message || 'I couldn\'t process your information right now. Please try again.'
        }]);
        setIsTyping(false);
        return;
      }

      // Accumulate profile
      const newProfile = {
        age: response.profile?.age ?? userProfile.age,
        gender: response.profile?.gender ?? userProfile.gender,
        occupation: response.profile?.occupation ?? userProfile.occupation,
        income: response.profile?.income ?? userProfile.income,
        state: response.profile?.state ?? userProfile.state,
      };
      
      setUserProfile(newProfile);

      // Check for missing required fields based on accumulated profile
      const requiredFields: (keyof UserProfile)[] = ['age', 'gender', 'occupation', 'income'];
      const missingRequired = requiredFields.filter(field => newProfile[field] === null || newProfile[field] === undefined);

      if (missingRequired.length > 0) {
        // Generate deterministic question
        const fieldNames = missingRequired.map(f => f === 'income' ? 'annual family income' : f);
        
        let missingText = '';
        if (fieldNames.length === 1) {
          missingText = fieldNames[0];
        } else if (fieldNames.length === 2) {
          missingText = `${fieldNames[0]} and ${fieldNames[1]}`;
        } else {
          missingText = fieldNames.slice(0, -1).join(', ') + ', and ' + fieldNames.slice(-1);
        }

        setMessages((prev) => [...prev, {
          role: 'ai',
          text: `Please also provide your ${missingText}.`
        }]);
      } else {
        // All required fields present
        const profileStr = JSON.stringify(newProfile);
        if (profileStr !== lastFetchedProfileRef.current) {
          // Fetch recommendations
          const recResponse = await getRecommendations(newProfile);
          lastFetchedProfileRef.current = profileStr;
          
          if (!recResponse.success) {
            setMessages((prev) => [...prev, {
              role: 'ai',
              text: 'I couldn\'t retrieve scheme recommendations right now. Please try again.'
            }]);
          } else if (!recResponse.recommendations || recResponse.recommendations.length === 0) {
             setRecommendedSchemes([]);
             setMessages((prev) => [...prev, {
              role: 'ai',
              text: 'No suitable schemes were found for the information provided.'
             }]);
          } else {
             setRecommendedSchemes(recResponse.recommendations);
             setMessages((prev) => [...prev, {
              role: 'ai',
              text: 'I found some government schemes that may be suitable for you. You can review them in the recommendations panel.',
              schemes: recResponse.recommendations
             }]);
          }
        } else {
           setMessages((prev) => [...prev, {
              role: 'ai',
              text: 'Thanks! Your profile is complete and your recommendations are already loaded.'
           }]);
        }
      }
    } catch (error) {
      console.error('Extraction error:', error);
      setMessages((prev) => [...prev, {
        role: 'ai',
        text: 'I couldn\'t process your information right now. Please try again.'
      }]);
    } finally {
      setIsTyping(false);
      setLoadingStatus('');
    }
  };

  return (
    <div className="h-[100dvh] bg-gray-50 flex flex-col overflow-hidden">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-green-700 shadow-md">
                <Building2 size={16} className="text-white" />
                <Sparkles size={9} className="text-yellow-300 absolute -top-1 -right-1" />
              </div>
              <div className="leading-none">
                <span className="font-bold text-base text-gray-900">Yojana</span>
                <p className="text-[10px] text-green-600 font-medium mt-0.5">AI Assistant</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-xs font-medium text-green-700">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Online
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200 p-4 gap-6 overflow-y-auto">
          {/* Profile Summary */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <User size={16} className="text-green-600" />
              <h3 className="text-sm font-semibold text-gray-900">Profile Summary</h3>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-4 border border-green-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white font-semibold text-sm">
                  U
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Guest User</p>
                  <p className="text-xs text-gray-500">Not logged in</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Age</span>
                  <span className="text-gray-700 font-medium">{userProfile.age ? `${userProfile.age} yrs` : 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Gender</span>
                  <span className="text-gray-700 font-medium">{userProfile.gender || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">State</span>
                  <span className="text-gray-700 font-medium">{userProfile.state || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Occupation</span>
                  <span className="text-gray-700 font-medium">{userProfile.occupation || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Income</span>
                  <span className="text-gray-700 font-medium">{userProfile.income ? `₹${userProfile.income.toLocaleString()}` : 'Not set'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Searches */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <History size={16} className="text-green-600" />
              <h3 className="text-sm font-semibold text-gray-900">Recent Searches</h3>
            </div>
            <div className="space-y-1.5">
              {recentSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => setInput(search)}
                  className="w-full text-left px-3 py-2 text-xs text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors truncate"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>

          {/* Suggested Categories */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Tag size={16} className="text-green-600" />
              <h3 className="text-sm font-semibold text-gray-900">Suggested Categories</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {suggestedCategories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.label}
                    onClick={() => setInput(`Tell me about ${cat.label.toLowerCase()} schemes for me`)}
                    className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-200 rounded-xl text-xs font-medium text-gray-700 hover:text-green-700 transition-all"
                  >
                    <Icon size={14} className="text-green-600" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col bg-white min-w-0">
          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
            <div className="max-w-3xl mx-auto space-y-5">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center flex-shrink-0">
                      <Sparkles size={14} className="text-white" />
                    </div>
                  )}
                  <div
                    className={`px-4 py-3 max-w-[80%] ${
                      msg.role === 'ai'
                        ? 'chat-bubble-ai'
                        : 'chat-bubble-user'
                    }`}
                  >
                    <p className={`text-sm whitespace-pre-line leading-relaxed ${msg.role === 'ai' ? 'text-gray-700' : 'text-white'}`}>
                      {msg.text}
                    </p>
                    {msg.schemes && (
                      <div className="mt-3 space-y-2">
                        {msg.schemes.map((scheme) => {
                          const { icon: Icon, color } = getCategoryStyle(scheme.category || []);
                          return (
                            <div 
                              key={scheme.id} 
                              onClick={() => handleSelectScheme(scheme)}
                              className="flex items-center gap-2 bg-white rounded-lg p-2.5 border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
                            >
                              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
                                <Icon size={14} className="text-white" />
                              </div>
                              <span className="text-xs font-medium text-gray-800 flex-1">{scheme.scheme_name}</span>
                              <CheckCircle2 size={14} className="text-green-500 flex-shrink-0" />
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center flex-shrink-0">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <div className="chat-bubble-ai px-4 py-3 flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-xs font-medium text-green-700">{loadingStatus}</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Chat input */}
          <div className="border-t border-gray-100 bg-white px-4 sm:px-6 py-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-green-500 focus-within:border-transparent transition-all">
                <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Attach file">
                  <Paperclip size={18} />
                </button>
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="e.g. I am a farmer from Telangana with an annual income of ₹3 lakh."
                  disabled={isTyping}
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none py-2 max-h-32 disabled:opacity-50"
                />
                <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Voice input">
                  <Mic size={18} />
                </button>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center text-white shadow-md hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-90"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-[11px] text-gray-400 text-center mt-2">
                Yojana can make mistakes. Verify important information on official government portals.
              </p>
            </div>
          </div>
        </main>

        {/* Right Panel - Recommended Schemes */}
        <aside className="hidden xl:flex flex-col w-80 bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 size={18} className="text-green-600" />
            <h3 className="text-sm font-semibold text-gray-900">Recommended Schemes</h3>
          </div>

          <div className="space-y-3">
            {recommendedSchemes.map((scheme) => {
              const { icon: Icon, color } = getCategoryStyle(scheme.category || []);
              return (
                <div 
                  key={scheme.id} 
                  onClick={() => handleSelectScheme(scheme)}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm card-hover cursor-pointer"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 leading-tight">{scheme.scheme_name}</h4>
                      <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        scheme.status === 'Eligible'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        <CheckCircle2 size={10} />
                        {scheme.status || 'Eligible'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div>
                      <p className="text-[10px] font-semibold text-gray-400 uppercase">Benefits</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{scheme.benefits?.[0] || 'See details for benefits'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-gray-400 uppercase">Reason</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{scheme.reason || scheme.eligibility_criteria?.[0] || 'Matches your profile'}</p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => { e.stopPropagation(); handleSelectScheme(scheme); }}
                    className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl transition-all active:scale-95"
                  >
                    <FileText size={13} />
                    View Details
                    <ChevronRight size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Scheme Details Modal */}
      {selectedScheme && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => handleSelectScheme(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getCategoryStyle(selectedScheme.category).color} flex items-center justify-center shadow-md`}>
                  {(() => { const Icon = getCategoryStyle(selectedScheme.category).icon; return <Icon size={22} className="text-white" />; })()}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedScheme.scheme_name}</h3>
                  <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                    selectedScheme.status === 'Eligible'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    <CheckCircle2 size={12} />
                    {selectedScheme.status || 'Eligible'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleSelectScheme(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Action Menu */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { id: 'description', label: 'Description' },
                { id: 'benefits', label: 'Benefits' },
                { id: 'eligibility', label: 'Eligibility Details' },
                { id: 'documents', label: 'Documents Required' },
                { id: 'application', label: 'How to Apply' }
              ].map(action => (
                <button
                  key={action.id}
                  onClick={() => setSelectedAction(action.id as ActionType)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    selectedAction === action.id
                      ? 'bg-green-600 text-white shadow-md'
                      : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 min-h-[150px]">
              {!selectedAction && (
                <div className="h-full flex items-center justify-center text-sm text-gray-500 italic">
                  Select an option above to view scheme details.
                </div>
              )}
              
              {selectedAction === 'description' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-gray-900">Description</h4>
                  {selectedScheme.description ? (
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {selectedScheme.description}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-700">Description is not available in Yojana's current data. Please check the official government portal.</p>
                  )}
                </div>
              )}
              
              {selectedAction === 'benefits' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-gray-900">Benefits</h4>
                  {selectedScheme.benefits?.length ? (
                    <ul className="space-y-2">
                      {selectedScheme.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-700">Benefit information is not available in Yojana's current data. Please check the official government portal.</p>
                  )}
                </div>
              )}

              {selectedAction === 'eligibility' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-gray-900">Eligibility Details</h4>
                  {selectedScheme.eligibility_criteria?.length ? (
                    <ul className="space-y-2">
                      {selectedScheme.eligibility_criteria.map((e, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{e}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-700">Eligibility information is not available in Yojana's current data. Please check the official government portal.</p>
                  )}
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                    <p className="text-xs text-blue-800">Note: Final eligibility and approval are subject to verification by the responsible government authority.</p>
                  </div>
                </div>
              )}

              {selectedAction === 'documents' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-gray-900">Documents Required</h4>
                  {selectedScheme.required_documents?.length ? (
                    <ul className="space-y-2">
                      {selectedScheme.required_documents.map((doc, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <FileText size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{doc}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-700">Document information is not available in Yojana's current data. Please check the official government portal for the latest requirements.</p>
                  )}
                </div>
              )}

              {selectedAction === 'application' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-gray-900">How to Apply</h4>
                  {selectedScheme.application_process ? (
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {selectedScheme.application_process}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-700">Application process information is not available in Yojana's current data. Please check the official government portal.</p>
                  )}
                </div>
              )}
              {selectedAction === 'ask' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-gray-900">Ask Yojana</h4>
                    <select
                      value={askLanguage}
                      onChange={(e) => setAskLanguage(e.target.value)}
                      disabled={isAskingYojana}
                      className="text-xs bg-white border border-gray-200 rounded-lg px-2 py-1 text-gray-700 focus:outline-none focus:border-green-500 disabled:opacity-50"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Telugu">Telugu</option>
                    </select>
                  </div>
                  
                  <p className="text-xs text-gray-500">
                    Ask a question about <strong>{selectedScheme.scheme_name}</strong>.
                  </p>

                  <div className="flex flex-col gap-2">
                    <textarea
                      value={askQuestion}
                      onChange={(e) => setAskQuestion(e.target.value)}
                      disabled={isAskingYojana}
                      placeholder="e.g. What is the last date to apply?"
                      className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 transition-all disabled:opacity-50"
                      rows={3}
                    />
                    
                    <button
                      onClick={async () => {
                        const trimmedQuestion = askQuestion.trim();
                        if (!trimmedQuestion || isAskingYojana) return;
                        
                        setIsAskingYojana(true);
                        setAskError('');
                        setAskAnswer('');
                        
                        try {
                          const res = await askYojana(selectedScheme.id, trimmedQuestion, askLanguage);
                          if (res.success && res.answer) {
                            setAskAnswer(res.answer);
                          } else {
                            setAskError('I couldn\'t answer your question right now. Please try again.');
                          }
                        } catch (err) {
                          console.error(err);
                          setAskError('I couldn\'t answer your question right now. Please try again.');
                        } finally {
                          setIsAskingYojana(false);
                        }
                      }}
                      disabled={!askQuestion.trim() || isAskingYojana}
                      className="self-end px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center gap-2"
                    >
                      {isAskingYojana ? (
                        <>
                          <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Yojana is thinking...
                        </>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          Ask Yojana
                        </>
                      )}
                    </button>
                  </div>

                  {askError && (
                    <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-700">
                      {askError}
                    </div>
                  )}

                  {askAnswer && (
                    <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm mt-4">
                      <div className="flex gap-2 items-center mb-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center flex-shrink-0">
                          <Sparkles size={10} className="text-white" />
                        </div>
                        <span className="text-xs font-bold text-gray-800">Yojana's Answer</span>
                      </div>
                      <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                        {askAnswer}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {selectedAction === 'compare' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-gray-900">Compare Schemes</h4>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <p className="text-[10px] font-semibold text-gray-400 uppercase mb-1">Scheme 1</p>
                      <div className="px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 truncate">
                        {selectedScheme.scheme_name}
                      </div>
                    </div>
                    <div className="flex items-center justify-center pt-5 hidden sm:flex">
                      <span className="text-gray-400 text-xs font-bold">VS</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-semibold text-gray-400 uppercase mb-1">Scheme 2</p>
                      <select
                        value={compareScheme2Id}
                        onChange={(e) => {
                          setCompareScheme2Id(e.target.value);
                          setCompareResult(null);
                          setCompareError('');
                        }}
                        disabled={isComparing}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 focus:outline-none focus:border-green-500 disabled:opacity-50"
                      >
                        <option value="" disabled>Select a scheme to compare</option>
                        {recommendedSchemes
                          .filter(s => s.id !== selectedScheme.id)
                          .map(s => (
                            <option key={s.id} value={s.id}>{s.scheme_name}</option>
                          ))}
                      </select>
                    </div>
                  </div>
                  
                  <button
                    onClick={async () => {
                      if (!compareScheme2Id || isComparing) return;
                      setIsComparing(true);
                      setCompareError('');
                      setCompareResult(null);
                      
                      try {
                        const res = await compareSchemes([selectedScheme.id, compareScheme2Id]);
                        if (res.success && res.schemes && res.schemes.length === 2) {
                          setCompareResult(res.schemes);
                        } else {
                          setCompareError(res.message || 'I couldn\'t compare these schemes right now. Please try again.');
                        }
                      } catch (err) {
                        console.error(err);
                        setCompareError('I couldn\'t compare these schemes right now. Please try again.');
                      } finally {
                        setIsComparing(false);
                      }
                    }}
                    disabled={!compareScheme2Id || isComparing}
                    className="w-full px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    {isComparing ? (
                      <>
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Comparing...
                      </>
                    ) : 'Run Comparison'}
                  </button>

                  {compareError && (
                    <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-700">
                      {compareError}
                    </div>
                  )}

                  {compareResult && (
                    <div className="mt-4 border border-gray-200 rounded-xl overflow-hidden bg-white">
                      <div className="flex border-b border-gray-200 bg-gray-50">
                        <div className="flex-1 p-3 border-r border-gray-200">
                          <h5 className="text-xs font-bold text-gray-900 line-clamp-2">{compareResult[0].scheme_name}</h5>
                        </div>
                        <div className="flex-1 p-3">
                          <h5 className="text-xs font-bold text-gray-900 line-clamp-2">{compareResult[1].scheme_name}</h5>
                        </div>
                      </div>
                      
                      <div className="divide-y divide-gray-100">
                        {/* Benefits */}
                        <div className="p-3">
                          <p className="text-[10px] font-semibold text-gray-400 uppercase mb-2 text-center">Benefits</p>
                          <div className="flex gap-4">
                            <div className="flex-1 text-xs text-gray-700 leading-relaxed space-y-1">
                              {compareResult[0].benefits?.length ? compareResult[0].benefits.map((b, i) => <p key={i}>• {b}</p>) : 'Information not available in Yojana\'s current data.'}
                            </div>
                            <div className="w-px bg-gray-200 flex-shrink-0"></div>
                            <div className="flex-1 text-xs text-gray-700 leading-relaxed space-y-1">
                              {compareResult[1].benefits?.length ? compareResult[1].benefits.map((b, i) => <p key={i}>• {b}</p>) : 'Information not available in Yojana\'s current data.'}
                            </div>
                          </div>
                        </div>

                        {/* Eligibility */}
                        <div className="p-3">
                          <p className="text-[10px] font-semibold text-gray-400 uppercase mb-2 text-center">Eligibility Criteria</p>
                          <div className="flex gap-4">
                            <div className="flex-1 text-xs text-gray-700 leading-relaxed space-y-1">
                              {compareResult[0].eligibility_criteria?.length ? compareResult[0].eligibility_criteria.map((e, i) => <p key={i}>• {e}</p>) : 'Information not available in Yojana\'s current data.'}
                            </div>
                            <div className="w-px bg-gray-200 flex-shrink-0"></div>
                            <div className="flex-1 text-xs text-gray-700 leading-relaxed space-y-1">
                              {compareResult[1].eligibility_criteria?.length ? compareResult[1].eligibility_criteria.map((e, i) => <p key={i}>• {e}</p>) : 'Information not available in Yojana\'s current data.'}
                            </div>
                          </div>
                        </div>

                        {/* Documents */}
                        <div className="p-3">
                          <p className="text-[10px] font-semibold text-gray-400 uppercase mb-2 text-center">Required Documents</p>
                          <div className="flex gap-4">
                            <div className="flex-1 text-xs text-gray-700 leading-relaxed space-y-1">
                              {compareResult[0].required_documents?.length ? compareResult[0].required_documents.map((d, i) => <p key={i}>• {d}</p>) : 'Information not available in Yojana\'s current data.'}
                            </div>
                            <div className="w-px bg-gray-200 flex-shrink-0"></div>
                            <div className="flex-1 text-xs text-gray-700 leading-relaxed space-y-1">
                              {compareResult[1].required_documents?.length ? compareResult[1].required_documents.map((d, i) => <p key={i}>• {d}</p>) : 'Information not available in Yojana\'s current data.'}
                            </div>
                          </div>
                        </div>

                        {/* Official Portal */}
                        <div className="p-3 flex gap-4">
                          <div className="flex-1">
                            {isValidUrl(compareResult[0].official_link) ? (
                              <a href={compareResult[0].official_link} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition-colors">Visit Portal</a>
                            ) : (
                              <button disabled className="w-full py-1.5 bg-gray-50 text-gray-400 text-[10px] font-semibold rounded-lg cursor-not-allowed px-1">Link Unavailable</button>
                            )}
                          </div>
                          <div className="w-px bg-gray-200 flex-shrink-0"></div>
                          <div className="flex-1">
                            {isValidUrl(compareResult[1].official_link) ? (
                              <a href={compareResult[1].official_link} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition-colors">Visit Portal</a>
                            ) : (
                              <button disabled className="w-full py-1.5 bg-gray-50 text-gray-400 text-[10px] font-semibold rounded-lg cursor-not-allowed px-1">Link Unavailable</button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Global Actions */}
            <div className="mt-6 space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedAction('compare')}
                  className="flex-1 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-200 transition-colors flex justify-center items-center"
                >
                  Compare Schemes
                </button>
                <button
                  onClick={() => setSelectedAction('ask')}
                  className="flex-1 px-4 py-2 text-xs font-semibold text-green-700 bg-green-50 hover:bg-green-100 rounded-xl border border-green-200 transition-colors flex justify-center items-center"
                >
                  Ask Yojana
                </button>
              </div>
              
              <div className="pt-2">
                {isValidUrl(selectedScheme.official_link) ? (
                  <>
                    <p className="text-[10px] text-gray-500 text-center mb-2 px-4 leading-tight">
                      You are leaving Yojana and visiting an external government portal. Final eligibility and approval are determined by the responsible government authority.
                    </p>
                    <a
                      href={selectedScheme.official_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
                    >
                      Visit Official Portal
                      <ChevronRight size={16} />
                    </a>
                  </>
                ) : (
                  <button
                    disabled
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-400 bg-gray-100 rounded-xl border border-gray-200 cursor-not-allowed"
                  >
                    Official portal link not available
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

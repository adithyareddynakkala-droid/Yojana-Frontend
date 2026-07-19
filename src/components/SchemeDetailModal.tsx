import { useState } from 'react';
import {
  CheckCircle2, FileText, ChevronRight, X, Sparkles, GraduationCap, Home, Briefcase, Wheat
} from 'lucide-react';
import { Scheme, askYojana, compareSchemes } from '../services/api';

export function getCategoryStyle(categories: string[] = []) {
  const cat = categories.length > 0 ? categories[0].toLowerCase() : '';
  if (cat.includes('education') || cat.includes('student')) return { icon: GraduationCap, color: 'from-blue-500 to-blue-700' };
  if (cat.includes('housing') || cat.includes('home')) return { icon: Home, color: 'from-indigo-500 to-indigo-700' };
  if (cat.includes('business') || cat.includes('entrepreneur') || cat.includes('finance')) return { icon: Briefcase, color: 'from-emerald-500 to-teal-700' };
  if (cat.includes('agriculture') || cat.includes('farmer')) return { icon: Wheat, color: 'from-green-500 to-green-700' };
  return { icon: FileText, color: 'from-gray-500 to-gray-700' };
}

export function isValidUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

type ActionType = 'description' | 'documents' | 'application' | 'benefits' | 'eligibility' | 'ask' | 'compare' | null;

interface SchemeDetailModalProps {
  selectedScheme: Scheme;
  onClose: () => void;
  schemesList: Scheme[];
}

export default function SchemeDetailModal({ selectedScheme, onClose, schemesList }: SchemeDetailModalProps) {
  const [selectedAction, setSelectedAction] = useState<ActionType>(null);
  const [askQuestion, setAskQuestion] = useState('');
  const [askLanguage, setAskLanguage] = useState('English');
  const [askAnswer, setAskAnswer] = useState('');
  const [isAskingYojana, setIsAskingYojana] = useState(false);
  const [askError, setAskError] = useState('');
  const [compareScheme2Id, setCompareScheme2Id] = useState('');
  const [compareResult, setCompareResult] = useState<Scheme[] | null>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [compareError, setCompareError] = useState('');

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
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
                selectedScheme.status === 'Eligible' || !selectedScheme.status
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                <CheckCircle2 size={12} />
                {selectedScheme.status || 'Eligible'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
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
                    {schemesList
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
  );
}

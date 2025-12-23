import React, { useState } from 'react';
import { Copy, Check, Terminal, ExternalLink, ShieldCheck } from 'lucide-react';
import { Tab } from '../types';
import { SYSTEM_PROMPT, N8N_WORKFLOW_JSON, IMPLEMENTATION_GUIDE } from '../data/artifacts';

interface TabContentProps {
  activeTab: Tab;
}

const TabContent: React.FC<TabContentProps> = ({ activeTab }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderPrompt = () => (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">System Prompt</h2>
          <p className="text-gray-600 mt-1">Copy this prompt into the "System Prompt" field in Vapi.ai.</p>
        </div>
        <button
          onClick={() => handleCopy(SYSTEM_PROMPT)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? 'Copied!' : 'Copy Prompt'}
        </button>
      </div>

      <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-700">
        <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
          <Terminal size={14} className="text-gray-400" />
          <span className="text-xs text-gray-400 font-mono">system_prompt.txt</span>
        </div>
        <pre className="p-6 text-sm font-mono text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px] custom-scrollbar leading-relaxed">
          {SYSTEM_PROMPT}
        </pre>
      </div>
      
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2">Persona</h3>
          <p className="text-sm text-gray-600">Victoria: Professional, concise, efficient.</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2">Objective</h3>
          <p className="text-sm text-gray-600">Qualify leads & obtain consent for messaging.</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2">Tool</h3>
          <p className="text-sm text-gray-600"><code>send_telegram_info</code> for property delivery.</p>
        </div>
      </div>
    </div>
  );

  const renderWorkflow = () => (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">n8n Workflow</h2>
          <p className="text-gray-600 mt-1">A ready-to-import workflow JSON handling the Webhook, Logic, and Telegram integration.</p>
        </div>
        <button
          onClick={() => handleCopy(N8N_WORKFLOW_JSON)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm font-medium"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? 'Copied!' : 'Copy JSON'}
        </button>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">Workflow Logic</h3>
        <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-600">
          <div className="flex-1 bg-white p-3 rounded shadow-sm border border-gray-200 w-full text-center">
            <span className="font-mono text-blue-600 font-bold">Webhook</span>
            <div className="text-xs text-gray-400 mt-1">Receives Vapi payload</div>
          </div>
          <div className="text-gray-400">→</div>
          <div className="flex-1 bg-white p-3 rounded shadow-sm border border-gray-200 w-full text-center">
             <span className="font-mono text-purple-600 font-bold">Code Node</span>
             <div className="text-xs text-gray-400 mt-1">Mocks Real Estate DB</div>
          </div>
          <div className="text-gray-400">→</div>
          <div className="flex-1 bg-white p-3 rounded shadow-sm border border-gray-200 w-full text-center">
             <span className="font-mono text-blue-400 font-bold">Telegram</span>
             <div className="text-xs text-gray-400 mt-1">Sends Property Card</div>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-700">
        <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
          <Terminal size={14} className="text-gray-400" />
          <span className="text-xs text-gray-400 font-mono">workflow.json</span>
        </div>
        <pre className="p-6 text-xs font-mono text-emerald-400 whitespace-pre overflow-auto max-h-[500px] custom-scrollbar">
          {N8N_WORKFLOW_JSON}
        </pre>
      </div>
    </div>
  );

  const renderGuide = () => (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Implementation Guide</h2>
        <p className="text-gray-600 mt-1">Follow these steps to connect Vapi.ai with your n8n backend.</p>
      </div>

      <div className="space-y-6">
        {IMPLEMENTATION_GUIDE.map((step, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-bold text-gray-800 mb-4">{step.title}</h3>
            <div className="prose prose-sm prose-blue text-gray-600">
               <div className="whitespace-pre-line leading-relaxed">
                 {step.content.split('**').map((part, i) => 
                   i % 2 === 1 ? <span key={i} className="font-bold text-gray-800">{part}</span> : part
                 )}
               </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
             <ShieldCheck className="text-blue-600" size={24} />
          </div>
          <div>
            <h3 className="font-bold text-blue-900">Pro Tip: Local Development</h3>
            <p className="text-sm text-blue-700 mt-1">
              If you are testing this locally, your n8n instance typically runs on <code>localhost:5678</code>. 
              Vapi's servers cannot reach your localhost directly. You <b>must</b> use a tunneling service like 
              <a href="https://ngrok.com" target="_blank" rel="noreferrer" className="underline font-semibold mx-1">ngrok</a> 
              or <a href="https://localtunnel.github.io/www/" target="_blank" rel="noreferrer" className="underline font-semibold mx-1">localtunnel</a>.
            </p>
            <div className="mt-3 bg-blue-100 p-2 rounded text-xs font-mono text-blue-800 inline-block">
              ngrok http 5678
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  switch (activeTab) {
    case Tab.PROMPT:
      return renderPrompt();
    case Tab.WORKFLOW:
      return renderWorkflow();
    case Tab.GUIDE:
      return renderGuide();
    default:
      return renderPrompt();
  }
};

export default TabContent;
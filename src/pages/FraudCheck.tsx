import { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle2, Send, Info } from 'lucide-react';

interface FraudResult {
  isSuspicious: boolean;
  explanation: string;
  advice: string[];
  redFlags: string[];
}

function analyzeMessage(message: string): FraudResult {
  const lower = message.toLowerCase();
  const redFlags: string[] = [];
  const advice: string[] = [];

  if (/won|winner|prize|lottery|congratulations/i.test(message) && /fee|charges?|pay|deposit|processing/i.test(lower)) {
    redFlags.push('Asking for a fee to claim a prize — legitimate institutions do not do this');
  }
  if (/otp|pin|password|cvv|card details/i.test(lower)) {
    redFlags.push('Requesting sensitive information (OTP, PIN, password) — never share these');
  }
  if (/click.{0,20}link|visit.{0,20}link|http|bit\.ly|tinyurl/i.test(lower)) {
    redFlags.push('Contains a suspicious link — do not click links from unknown sources');
  }
  if (/urgent|immediately|act now|limited time|expires today/i.test(lower)) {
    redFlags.push('Creates false urgency to pressure you into acting quickly');
  }
  if (/kyc|verify.{0,20}account|account.{0,20}block|suspended/i.test(lower)) {
    redFlags.push('Threatens account suspension — banks do not ask for details via SMS/WhatsApp');
  }
  if (/invest.{0,30}(double|triple|guaranteed|assured|100%|risk.?free)/i.test(lower)) {
    redFlags.push('Promises guaranteed or very high returns — no investment is risk-free');
  }
  if (/send.{0,20}money|transfer.{0,20}amount|deposit.{0,20}amount/i.test(lower) && /win|prize|reward/i.test(lower)) {
    redFlags.push('Asking you to send money to receive money — this is a classic scam pattern');
  }

  if (redFlags.length === 0) {
    return {
      isSuspicious: false,
      explanation: 'No major scam indicators were detected in this message. However, always stay cautious with messages from unknown sources.',
      advice: [
        'Never share your OTP, PIN, or password with anyone',
        'Verify the sender identity before responding',
        'When in doubt, contact your bank directly using the official number',
      ],
      redFlags: [],
    };
  }

  advice.push('Do not respond to this message');
  advice.push('Do not share any personal or banking information');
  advice.push('Do not click any links in the message');
  advice.push('Do not send any money');
  advice.push('Report this to the cybercrime helpline: 1930');
  if (redFlags.some((f) => f.includes('bank'))) {
    advice.push('Contact your bank directly using the number on your bank card or passbook');
  }

  return {
    isSuspicious: true,
    explanation: 'This message shows multiple signs of a financial scam. Legitimate institutions generally do not ask for money, OTP, or personal details through messages.',
    advice,
    redFlags,
  };
}

const EXAMPLES = [
  'Congratulations! You won ₹50,000. Send ₹2,000 processing fee to claim your prize.',
  'Your KYC is pending. Your account will be blocked. Click here to verify: bit.ly/kyc-verify',
  'Dear customer, your account is suspended. Share your OTP to reactivate.',
];

export function FraudCheck() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<FraudResult | null>(null);

  const handleCheck = () => {
    if (!input.trim()) return;
    setResult(analyzeMessage(input));
  };

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Is This Suspicious?</h1>
        <p className="mt-1 text-sm text-gray-500">Paste a message you received. SakshamAI will check if it looks like a scam.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste the suspicious message here..."
          rows={4}
          className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
        <button
          onClick={handleCheck}
          disabled={!input.trim()}
          className="mt-3 flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
          Check Message
        </button>
      </div>

      <div className="rounded-xl bg-blue-50 px-4 py-3">
        <div className="flex items-start gap-2">
          <Info className="h-4 w-4 flex-shrink-0 text-blue-500 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-blue-700">Try these examples:</p>
            <div className="mt-1.5 space-y-1">
              {EXAMPLES.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setInput(ex)}
                  className="block w-full rounded-lg bg-white px-3 py-1.5 text-left text-xs text-gray-600 border border-blue-100 hover:border-blue-300"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {result && (
        <div className={`rounded-2xl border p-5 shadow-sm ${
          result.isSuspicious ? 'border-red-200 bg-red-50' : 'border-emerald-200 bg-emerald-50'
        }`}>
          <div className="flex items-center gap-2">
            {result.isSuspicious ? (
              <AlertTriangle className="h-6 w-6 text-red-600" />
            ) : (
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            )}
            <h3 className={`text-base font-bold ${result.isSuspicious ? 'text-red-900' : 'text-emerald-900'}`}>
              {result.isSuspicious ? 'Potential Scam Detected' : 'No Major Red Flags'}
            </h3>
          </div>

          <p className={`mt-2 text-sm ${result.isSuspicious ? 'text-red-800' : 'text-emerald-800'}`}>
            {result.explanation}
          </p>

          {result.redFlags.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-red-700">Red Flags Found:</p>
              <ul className="mt-1.5 space-y-1">
                {result.redFlags.map((flag, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-red-700">
                    <span className="mt-0.5">⚠</span>
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-4">
            <p className={`text-xs font-semibold ${result.isSuspicious ? 'text-red-700' : 'text-emerald-700'}`}>Safety Advice:</p>
            <ul className="mt-1.5 space-y-1">
              {result.advice.map((a, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="mt-0.5 text-emerald-500">✓</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3">
        <Shield className="h-4 w-4 flex-shrink-0 text-emerald-600" />
        <p className="text-xs text-gray-500">
          This feature is educational and does not make legal claims. When in doubt, always contact official authorities.
        </p>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Landmark, ChevronDown, ChevronUp, ExternalLink, CheckCircle2, FileText } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getAllSchemes, matchSchemes, type SchemeMatch } from '@/services/schemeService';
import type { Scheme } from '@/types';

export function SchemeMatcher() {
  const { profile } = useApp();
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [matches, setMatches] = useState<SchemeMatch[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllSchemes().then((s) => {
      setSchemes(s);
      if (profile) {
        setMatches(matchSchemes(profile, s));
      }
      setLoading(false);
    });
  }, [profile]);

  if (!profile) return null;

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Find Schemes</h1>
        <p className="mt-1 text-sm text-gray-500">Find government schemes that may be relevant to you.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium text-gray-400">Your Profile</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Tag label={`Age: ${profile.age}`} />
          <Tag label={`Income: ₹${profile.income.toLocaleString('en-IN')}`} />
          <Tag label={profile.occupation} />
          <Tag label={profile.goal} />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
        </div>
      ) : matches.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
          <Landmark className="mx-auto h-10 w-10 text-gray-300" />
          <p className="mt-2 text-sm text-gray-500">No matching schemes found. Try adjusting your profile.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {matches.map((scheme) => (
            <div key={scheme.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <button
                onClick={() => setExpanded(expanded === scheme.id ? null : scheme.id)}
                className="flex w-full items-start justify-between p-4 text-left"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-gray-900">{scheme.name}</h3>
                    <RelevanceBadge relevance={scheme.relevance} />
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{scheme.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {scheme.matchReasons.map((reason, i) => (
                      <span key={i} className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>
                {expanded === scheme.id ? <ChevronUp className="h-5 w-5 flex-shrink-0 text-gray-400" /> : <ChevronDown className="h-5 w-5 flex-shrink-0 text-gray-400" />}
              </button>

              {expanded === scheme.id && (
                <div className="border-t border-gray-100 bg-gray-50 p-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InfoBlock title="Benefits" content={scheme.benefits} />
                    <InfoBlock title="Eligibility" content={scheme.eligibility} />
                    <InfoBlock title="Documents Required" content={scheme.documents} icon={<FileText className="h-4 w-4 text-gray-400" />} />
                    <InfoBlock title="Category" content={scheme.category} />
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3">
                    <div>
                      <p className="text-xs font-medium text-gray-400">Source</p>
                      <p className="text-sm font-medium text-gray-700">{scheme.source}</p>
                    </div>
                    {scheme.source_url ? (
                      <a href={scheme.source_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline">
                        View source <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="text-xs text-gray-400">Official source link will be connected in production.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="rounded-xl bg-amber-50 px-4 py-3">
        <p className="text-xs text-amber-700">
          These are potential matches based on your profile. Eligibility must be verified with official sources. We do not guarantee eligibility.
        </p>
      </div>
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">{label}</span>;
}

function RelevanceBadge({ relevance }: { relevance: 'high' | 'medium' | 'low' }) {
  const map = {
    high: { label: 'High relevance', class: 'bg-emerald-100 text-emerald-700' },
    medium: { label: 'Medium relevance', class: 'bg-blue-100 text-blue-700' },
    low: { label: 'Low relevance', class: 'bg-gray-100 text-gray-600' },
  };
  const m = map[relevance];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${m.class}`}>{m.label}</span>;
}

function InfoBlock({ title, content, icon }: { title: string; content: string; icon?: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-1.5">
        {icon}
        <p className="text-xs font-semibold text-gray-400">{title}</p>
      </div>
      <p className="mt-1 text-sm text-gray-700">{content}</p>
    </div>
  );
}

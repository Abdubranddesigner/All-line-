import React from 'react';
import { Building2, FileText, MessageSquare, Shield, PhoneCall } from 'lucide-react';

export function TrustBar() {
  const trusts = [
    { icon: <Building2 className="text-gold w-5 h-5" />, label: 'Fully Licensed & Registered' },
    { icon: <FileText className="text-gold w-5 h-5" />, label: 'Legal Contract for Every Placement' },
    { icon: <MessageSquare className="text-gold w-5 h-5" />, label: 'Amharic-Speaking Advisors' },
    { icon: <Shield className="text-gold w-5 h-5" />, label: 'Zero Upfront Hidden Fees' },
    { icon: <PhoneCall className="text-gold w-5 h-5" />, label: '24/7 Post-Placement Support' },
  ];

  return (
    <section 
      className="bg-off-white py-8 border-b border-light relative z-25 overflow-hidden"
      aria-label="Trust markers strip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-y-4 gap-x-6 md:gap-x-8">
          {trusts.map((trust, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-3 py-1">
                <div className="flex-shrink-0 bg-gold/10 p-1.5 rounded-lg">
                  {trust.icon}
                </div>
                <span className="text-navy font-semibold text-xs md:text-sm tracking-wide">
                  {trust.label}
                </span>
              </div>
              
              {/* Optional divider spacer */}
              {idx < trusts.length - 1 && (
                <span 
                  className="hidden xl:inline text-navy/20 text-lg font-light select-none" 
                  aria-hidden="true"
                >
                  |
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
export default TrustBar;

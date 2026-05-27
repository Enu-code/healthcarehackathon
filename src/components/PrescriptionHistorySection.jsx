import { useState } from 'react';

export default function PrescriptionHistorySection({ prescriptions }) {
  const [selectedPrescription, setSelectedPrescription] = useState(null);

  if (prescriptions.length === 0) {
    return (
      <div className="glass-card p-8 border border-white/8">
        <h2 className="text-xl font-bold font-heading text-text-primary mb-6 flex items-center gap-2">
          <span>💊</span> Prescription History
        </h2>
        <div className="text-center py-12">
          <div className="text-6xl mb-4 opacity-30 select-none">📝</div>
          <p className="text-text-primary text-base font-heading font-semibold">No prescriptions uploaded yet</p>
          <p className="text-text-muted text-sm mt-2 font-body">
            Use the Prescription Decoder to upload and track your prescriptions
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-8 border border-white/8">
      <h2 className="text-xl font-bold font-heading text-text-primary mb-6 flex items-center gap-2">
        <span>💊</span> Prescription History ({prescriptions.length})
      </h2>

      {/* Prescriptions List */}
      <div className="space-y-4 mb-6">
        {prescriptions.map((prescription, idx) => {
          const medicineNames = prescription.medicines
            .map(m => m.name)
            .join(', ');

          return (
            <div
              key={idx}
              onClick={() => setSelectedPrescription(prescription)}
              className="glass-card border border-white/5 p-5 hover:border-teal-accent/30 hover:bg-white/10 transition-all duration-200 cursor-pointer flex gap-4 items-center active-scale-down"
            >
              {/* Thumbnail on left */}
              <div className="w-16 h-20 rounded-lg border border-white/10 bg-white/5 flex flex-col justify-between p-2.5 flex-shrink-0 select-none text-text-muted">
                <div className="text-xs font-heading font-extrabold text-teal-accent tracking-tighter">Rx</div>
                <div className="space-y-1 mt-1">
                  <div className="w-8 h-1 bg-white/20 rounded"></div>
                  <div className="w-10 h-1 bg-white/20 rounded"></div>
                  <div className="w-6 h-1 bg-white/20 rounded"></div>
                </div>
                <div className="text-[7px] font-mono text-right text-text-muted/60 mt-1">IMAGE</div>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <p className="text-xs text-text-muted font-mono">📅 {prescription.date}</p>
                  <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-heading font-semibold uppercase tracking-wider ${
                    prescription.urgency === 'High'
                      ? 'bg-danger-red/10 text-danger-red border border-danger-red/20'
                      : prescription.urgency === 'Medium'
                      ? 'bg-warning-amber/10 text-warning-amber border border-warning-amber/20'
                      : 'bg-teal-accent/10 text-teal-accent border border-teal-accent/20'
                  }`}>
                    {prescription.urgency}
                  </div>
                </div>
                
                <p className="font-bold font-heading text-text-primary text-sm sm:text-base mb-1 truncate">
                  {prescription.medicines.length} Medicine{prescription.medicines.length !== 1 ? 's' : ''}
                </p>
                <p className="text-xs text-text-muted font-body truncate leading-relaxed">{medicineNames}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Details Modal - Dark overlay with slide up card */}
      {selectedPrescription && (
        <div className="fixed inset-0 bg-dark-navy/80 backdrop-blur-md flex items-end sm:items-center justify-center z-50 p-4 transition-all duration-300">
          <div className="glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.6)] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-teal-accent/10 to-violet-accent/10 border-b border-white/10 p-6 flex items-center justify-between sticky top-0 backdrop-blur-md bg-dark-navy/90 z-10">
              <h3 className="text-xl font-bold font-heading text-text-primary">Prescription Details</h3>
              <button
                onClick={() => setSelectedPrescription(null)}
                className="text-text-muted hover:text-text-primary text-2xl w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors active-scale-down"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-8 space-y-6 overflow-y-auto">
              {/* Date and Urgency */}
              <div className="flex items-center justify-between pb-6 border-b border-white/5">
                <div>
                  <p className="text-text-muted text-[10px] font-semibold uppercase tracking-wider font-heading mb-1">Upload Date</p>
                  <p className="text-base font-bold font-mono text-text-primary">
                    📅 {selectedPrescription.date}
                  </p>
                </div>
                <div className={`px-4 py-2 rounded-full text-xs font-semibold font-heading uppercase tracking-wider ${
                  selectedPrescription.urgency === 'High'
                    ? 'bg-danger-red/10 text-danger-red border border-danger-red/20'
                    : selectedPrescription.urgency === 'Medium'
                    ? 'bg-warning-amber/10 text-warning-amber border border-warning-amber/20'
                    : 'bg-teal-accent/10 text-teal-accent border border-teal-accent/20'
                }`}>
                  🚨 {selectedPrescription.urgency} Priority
                </div>
              </div>

              {/* Medicines List */}
              <div>
                <h4 className="text-base font-bold font-heading text-text-primary mb-4 flex items-center gap-2">
                  <span>💊</span> Medicines ({selectedPrescription.medicines.length})
                </h4>
                <div className="space-y-4">
                  {selectedPrescription.medicines.map((medicine, idx) => (
                    <div key={idx} className="bg-white/3 border border-white/5 rounded-2xl p-5 font-body">
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <h5 className="text-base font-bold font-heading text-teal-accent">{medicine.name}</h5>
                        <span className="bg-teal-accent/10 text-teal-accent border border-teal-accent/25 px-2.5 py-0.5 rounded text-[10px] font-heading font-extrabold uppercase tracking-wider select-none">
                          Rx
                        </span>
                      </div>

                      <div className="space-y-3 text-text-muted text-sm font-body">
                        <div>
                          <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-1">
                            Purpose
                          </p>
                          <p className="text-text-primary leading-relaxed">{medicine.purpose}</p>
                        </div>

                        <div>
                          <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider font-heading mb-1">
                            Dosage
                          </p>
                          <p className="text-text-primary font-mono">{medicine.dosage}</p>
                        </div>

                        {medicine.warning && (
                          <div className="bg-warning-amber/5 border border-warning-amber/15 rounded-xl p-3 flex items-start gap-2">
                            <span className="text-warning-amber select-none">⚠️</span>
                            <span className="text-xs text-warning-amber leading-relaxed font-body">{medicine.warning}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Notes */}
              <div className="bg-teal-accent/5 border border-teal-accent/15 rounded-2xl p-5 font-body">
                <h4 className="font-bold font-heading text-teal-accent mb-3 flex items-center gap-2 text-sm sm:text-base">
                  <span>ℹ</span> Important Notes
                </h4>
                <ul className="text-xs sm:text-sm text-text-muted space-y-2">
                  <li className="flex items-start gap-1.5"><span className="text-teal-accent font-bold">•</span><span>Always follow the prescribed dosage as indicated</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-teal-accent font-bold">•</span><span>Do not skip doses unless advised by your doctor</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-teal-accent font-bold">•</span><span>Store medicines in cool, dry places away from moisture</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-teal-accent font-bold">•</span><span>Inform your doctor of any allergies or side effects</span></li>
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-dark-card border-t border-white/5 px-8 py-4 flex gap-4">
              <button
                onClick={() => setSelectedPrescription(null)}
                className="flex-1 bg-white/5 border border-white/8 hover:bg-white/10 text-text-primary font-bold h-12 rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide"
              >
                Close
              </button>
              <button className="flex-1 bg-gradient-to-r from-teal-accent to-teal-400 text-dark-navy font-bold h-12 rounded-full transition-all duration-200 active-scale-down font-heading tracking-wide shadow-[0_0_10px_rgba(45,212,191,0.25)]">
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

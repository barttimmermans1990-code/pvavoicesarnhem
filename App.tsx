
import React, { useState } from 'react';
import { PlanState, Step, MoodboardImage } from './types';
import { StepLayout } from './components/StepLayout';
import { MoodboardCreator } from './components/MoodboardCreator';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.INTRO);
  const [formData, setFormData] = useState<PlanState>({
    groupNames: '',
    subject: '',
    targetAudience: '',
    requirements: '',
    supplies: '',
    moodboardImages: []
  });

  const updateField = (field: keyof PlanState, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handlePrint = () => {
    window.print();
  };

  const renderStep = () => {
    switch (currentStep) {
      case Step.INTRO:
        return (
          <div className="max-w-4xl mx-auto mt-20 p-8 text-center animate-fadeIn">
            <div className="inline-block p-4 bg-guido-pinkLight rounded-3xl mb-6 shadow-sm border border-guido-pink/10">
              <svg className="w-16 h-16 text-guido-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Voices of Tolerance</h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Voordat je de poster maakt voor het evenement, gaan we een sterk **Plan van Aanpak** opstellen. 
            </p>
            <button
              onClick={nextStep}
              className="bg-guido-pink text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-guido-pink/90 transition-all transform hover:scale-105 shadow-xl shadow-guido-pink/20"
            >
              Start Je Plan
            </button>
          </div>
        );

      case Step.GROEP:
        return (
          <StepLayout
            title="Wie zijn jullie?"
            description="Vul de namen van alle groepsleden in."
            onNext={nextStep}
            onPrev={prevStep}
            isNextDisabled={!formData.groupNames.trim()}
          >
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Groepsnamen</label>
              <textarea
                value={formData.groupNames}
                onChange={(e) => updateField('groupNames', e.target.value)}
                placeholder="Bijv. Lisa, Tom en Sarah..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-guido-pink focus:outline-none transition-all"
                rows={3}
              />
            </div>
          </StepLayout>
        );

      case Step.INHOUD:
        return (
          <StepLayout
            title="Evenement en Doelgroep"
            description="Waar gaat het fictieve evenement over en voor wie is het?"
            onNext={nextStep}
            onPrev={prevStep}
            isNextDisabled={!formData.subject.trim() || !formData.targetAudience.trim()}
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Naam van het evenement</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="Bijv: 'Voices of Tolerance Festival'"
                  className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-guido-pink focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Doelgroep</label>
                <input
                  type="text"
                  value={formData.targetAudience}
                  onChange={(e) => updateField('targetAudience', e.target.value)}
                  placeholder="Bijv: Jongeren tussen 14-18 jaar"
                  className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-guido-pink focus:outline-none transition-all"
                />
              </div>
            </div>
          </StepLayout>
        );

      case Step.EISEN:
        return (
          <StepLayout
            title="Eisen & Benodigdheden"
            description="Wat wil de opdrachtgever zien en wat heb je nodig om dit te maken?"
            onNext={nextStep}
            onPrev={prevStep}
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Eisen Opdrachtgever</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => updateField('requirements', e.target.value)}
                  placeholder="Bijv: Gebruik felle kleuren, inclusief logo, datum en tijd..."
                  className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-guido-pink focus:outline-none transition-all"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Benodigdheden</label>
                <textarea
                  value={formData.supplies}
                  onChange={(e) => updateField('supplies', e.target.value)}
                  placeholder="Bijv: Laptop, Canva, Papier voor schetsen, stiften..."
                  className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-guido-pink focus:outline-none transition-all"
                  rows={3}
                />
              </div>
            </div>
          </StepLayout>
        );

      case Step.MOODBOARD:
        return (
          <StepLayout
            title="Moodboard"
            description="Upload eigen afbeeldingen of schetsen om de sfeer van je poster te bepalen."
            onNext={nextStep}
            onPrev={prevStep}
            nextLabel="Naar Samenvatting"
          >
            <MoodboardCreator
              images={formData.moodboardImages}
              onAddImage={(img) => updateField('moodboardImages', [...formData.moodboardImages, img])}
              onRemoveImage={(id) => updateField('moodboardImages', formData.moodboardImages.filter(i => i.id !== id))}
            />
          </StepLayout>
        );

      case Step.SUMMARY:
        return (
          <div className="max-w-4xl mx-auto p-4 md:p-8 animate-fadeIn">
            <div className="no-print mb-6 flex justify-between items-center">
              <button onClick={prevStep} className="text-slate-500 font-medium hover:text-guido-pink flex items-center">
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                Terug aanpassen
              </button>
              <button 
                onClick={handlePrint}
                className="bg-guido-pink text-white px-6 py-2 rounded-xl font-bold hover:bg-guido-pink/90 shadow-lg flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 00-2 2h2m2 4h10a2 2 0 002-2v-4H5v4a2 2 0 002 2z" />
                </svg>
                Plan Printen / Opslaan
              </button>
            </div>

            <div className="bg-white p-12 rounded-3xl shadow-2xl border border-slate-100 print:shadow-none print:border-none print:p-0">
              <div className="border-b-4 border-guido-pink pb-8 mb-8 text-center">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Plan van Aanpak: Poster Ontwerp</h1>
                <p className="text-guido-blue font-bold uppercase tracking-widest text-sm">Guido Arnhem - Voices of Tolerance</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <section>
                  <h3 className="text-sm font-bold text-guido-pink uppercase tracking-wider mb-2">Groepsleden</h3>
                  <p className="text-lg text-slate-800 font-medium whitespace-pre-wrap">{formData.groupNames}</p>
                </section>

                <section>
                  <h3 className="text-sm font-bold text-guido-pink uppercase tracking-wider mb-2">Naam evenement</h3>
                  <p className="text-lg text-slate-800 font-medium">{formData.subject}</p>
                </section>

                <section>
                  <h3 className="text-sm font-bold text-guido-pink uppercase tracking-wider mb-2">Doelgroep</h3>
                  <p className="text-lg text-slate-800 font-medium">{formData.targetAudience}</p>
                </section>

                <section>
                  <h3 className="text-sm font-bold text-guido-pink uppercase tracking-wider mb-2">Benodigdheden</h3>
                  <p className="text-lg text-slate-800 whitespace-pre-wrap">{formData.supplies}</p>
                </section>

                <section className="md:col-span-2">
                  <h3 className="text-sm font-bold text-guido-pink uppercase tracking-wider mb-2">Eisen Opdrachtgever</h3>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-slate-800 whitespace-pre-wrap">
                    {formData.requirements}
                  </div>
                </section>

                <section className="md:col-span-2">
                  <h3 className="text-sm font-bold text-guido-pink uppercase tracking-wider mb-4">Moodboard / Schetsen</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {formData.moodboardImages.map(img => (
                      <img key={img.id} src={img.url} alt="Moodboard" className="w-full h-full aspect-square object-cover rounded-xl shadow-sm border border-slate-100" />
                    ))}
                    {formData.moodboardImages.length === 0 && (
                      <p className="text-slate-400 italic">Geen afbeeldingen toegevoegd.</p>
                    )}
                  </div>
                </section>
              </div>

              <div className="mt-16 pt-8 border-t border-slate-100 text-center">
                <p className="text-slate-400 text-sm italic">Onderdeel van het kunstcurriculum van Guido Arnhem</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Progress Bar (Global) */}
      {currentStep !== Step.INTRO && currentStep !== Step.SUMMARY && (
        <div className="no-print sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-guido-pink uppercase tracking-wider">Stap {currentStep} van 4</span>
              <span className="text-xs font-bold text-guido-blue uppercase tracking-wider">
                {Math.round((currentStep / 4) * 100)}% Voltooid
              </span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-guido-gradient transition-all duration-500 ease-out" 
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {renderStep()}
    </div>
  );
};

export default App;

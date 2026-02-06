
import React from 'react';
import { MoodboardImage } from '../types';

interface MoodboardCreatorProps {
  images: MoodboardImage[];
  onAddImage: (img: MoodboardImage) => void;
  onRemoveImage: (id: string) => void;
}

export const MoodboardCreator: React.FC<MoodboardCreatorProps> = ({
  images,
  onAddImage,
  onRemoveImage
}) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onAddImage({
          id: Math.random().toString(36).substr(2, 9),
          url: reader.result as string,
          source: 'upload'
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-center">
        {/* Upload Section Only */}
        <div className="w-full bg-guido-pinkLight p-10 rounded-2xl border-2 border-dashed border-guido-pink/30 flex flex-col items-center justify-center text-center transition-all hover:bg-guido-pinkLight/80">
          <svg className="w-12 h-12 text-guido-pink/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-lg text-guido-pink font-semibold mb-2">Voeg je eigen afbeeldingen toe</p>
          <p className="text-sm text-slate-500 mb-6">Upload hier je schetsen of inspiratieplaatjes</p>
          <label className="bg-guido-pink text-white px-8 py-3 rounded-xl font-bold cursor-pointer hover:bg-guido-pink/90 transition-all shadow-lg shadow-guido-pink/20 active:scale-95">
            Bestand kiezen
            <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="relative group rounded-xl overflow-hidden shadow-sm aspect-square border border-slate-100">
            <img src={img.url} alt="Moodboard" className="w-full h-full object-cover" />
            <button
              onClick={() => onRemoveImage(img.id)}
              className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              title="Verwijder afbeelding"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      
      {images.length === 0 && (
        <p className="text-center text-slate-400 italic py-4">Nog geen afbeeldingen toegevoegd.</p>
      )}
    </div>
  );
};

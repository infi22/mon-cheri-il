import React from 'react';

interface StyleDetailsFormProps {
  previewUrl: string | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  loading: boolean;
}

const StyleDetailsForm: React.FC<StyleDetailsFormProps> = ({ previewUrl, onFileChange, onSubmit, loading }) => {
  return (
    <div className="w-full max-w-md mx-auto animate-fade-in">

      {/* Photo Display — Editorial, no container box */}
      <div className="flex flex-col items-center gap-6">
        {previewUrl && (
          <>
            {/* Image with editorial frame: thin border, no rounded corners */}
            <div className="relative group/photo">
              <img
                src={previewUrl}
                alt="Muse"
                className="h-48 w-40 object-cover shadow-lg transition-transform duration-500 group-hover/photo:scale-[1.02]"
                style={{ clipPath: 'inset(0)' }}
              />
              {/* Subtle frame line */}
              <div className="absolute inset-0 border border-white/10 pointer-events-none"></div>
            </div>

            {/* Switch Muse — minimal text link, not a button */}
            <label
              htmlFor="photo-upload-change"
              className="cursor-pointer text-[11px] uppercase tracking-[0.2em] text-white/30 hover:text-white/70 transition-colors duration-300 flex items-center gap-2"
            >
              <span className="h-px w-4 bg-white/20"></span>
              החליפו תמונה
              <span className="h-px w-4 bg-white/20"></span>
              <input id="photo-upload-change" name="photo-upload-change" type="file" className="sr-only" accept="image/*" onChange={onFileChange} />
            </label>
          </>
        )}
      </div>

      {/* CTA — Understated luxury, no garish gradient */}
      <div className="mt-10">
        <button
          onClick={onSubmit}
          disabled={!previewUrl || loading}
          className="w-full py-3.5 px-6 border border-white/20 hover:border-white/50 text-white/90 hover:text-white text-sm font-bold uppercase tracking-[0.2em] rounded-none transition-all duration-400 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-sm relative overflow-hidden group"
        >
          {/* Hover shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          <span className="relative">
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-4 w-4 text-white/60" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                מעצבים...
              </span>
            ) : 'גלו את הסגנון שלכם'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default StyleDetailsForm;
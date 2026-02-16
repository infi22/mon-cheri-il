import React, { useState, useEffect, useRef } from 'react';
import GlossyLipsIcon from './GlossyLipsIcon';

const fashionQuotes = [
  "\"Elegance is elimination. Especially of people with bad taste.\" — MonChéri Atelier",
  "\"I don't do fashion. Fashion does me and tips generously.\" — Maison Léon Archives",
  "\"Give a girl the right shoes and she'll walk over anyone.\" — The MonChéri Manifesto",
  "\"In order to be irreplaceable, one must be unaffordable.\" — Deux Cé internal memo",
  "\"Fashion is the armor to survive people who wear cargo shorts.\" — MonChéri Journal",
  "\"People will stare. Charge admission.\" — The Atelier Files",
  "\"Whoever said money can't buy happiness never had a black card at Sessanta Nove.\" — Every It Girl",
  "\"Luxury must be uncomfortable for everyone else watching you wear it.\" — Maison Léon",
  "\"You can never be overdressed. Only underfunded.\" — The MonChéri Code",
  "\"Walk like your outfit costs more than their car. It probably does.\" — MonChéri Styling Notes",
  "\"Trendy is the last stage before broke.\" — The Atelier Critic",
  "\"I like my money right where I can see it: making others jealous.\" — Rive Gauche SS26 catalog",
  "\"Simplicity is the keynote of elegance. Complexity is the keynote of the invoice.\" — Vanità",
  "\"Dress shabbily and they screenshot you for a meme. Dress impeccably and they screenshot you for goals.\" — The MonChéri Code",
  "\"Style is a way to say who you are without speaking. Mostly it says 'I have taste and a credit limit.'\" — MonChéri Wisdom",
  "\"Behind every successful outfit is a substantially less successful bank account.\" — Le Surplus FW25 show notes",
  "\"Couture is just regular clothes with an existential crisis and a markup.\" — Oro Serpente creative director",
  "\"If you have to ask the price, you should probably sit down first.\" — Caviale trunk show",
  "\"Dress like you're already famous and let reality catch up.\" — MonChéri Client Handbook",
  "\"A well-tailored suit is to women what lingerie is to men. Except more expensive.\" — Dolce & Banana manifesto",
];

const designerReferences = [
  "Blackmailing the Rosso V intern (she knows what she did)...",
  "Sneaking past Aurélie's laser grid security...",
  "Hacking Estructura's 2027 vault — they won't even miss it...",
  "Stealing looks from a runway that doesn't exist yet...",
  "Running from Oro Serpente's legal team (worth it)...",
  "Wiring crypto to a Sessanta Nove plug in Milan...",
  "Photoshopping you into the front row at Caviale...",
  "Calling in a favor from Maison Léon's disgraced nephew...",
  "Catfishing Vanità's creative director for mood boards...",
  "Bribing a Le Surplus warehouse guard with espresso...",
  "Distracting Deux Cé's head seamstress with compliments...",
  "Intercepting Rive Gauche's courier on a Vespa...",
  "Scaling the Dolce & Banana headquarters fire escape...",
  "Faking credentials to attend the Kael Savage after-party...",
  "Trading insider info with the Casa Medusa archivist...",
  "Smuggling fabric swatches out of Estructura in a baguette...",
  "Bribing the bouncer at Maison Nero's private showing...",
  "Hacking the Tessuto internal Slack for next season's palette...",
  "Convincing an Aurélie model to 'accidentally' leave her lookbook...",
  "Deploying a decoy to distract Oro Serpente's paparazzi...",
];

const storeInspirations = [
  "Making your bank account file a restraining order...",
  "Curating 10,000 runway looks — rejected 9,997 (mid)...",
  "Rejected 47 outfits. You deserve war crimes against fashion, not misdemeanors...",
  "Consulting a stylist who charges more per hour than your rent...",
  "Manifesting main character energy... side characters please hold...",
  "Pulling strings at warehouses that don't officially exist...",
  "Speed-dialing a VIP line that hangs up on people with bad taste...",
  "Reserving your front-row seat (moved someone important for you)...",
  "Calculating your drip-per-dollar ratio...",
  "Cross-referencing every red carpet look since God invented fabric...",
  "Running your photo through 14 AI models (they all agreed: iconic)...",
  "Dispatching a style emergency response team...",
  "Loading outfits so good your mirror will need therapy...",
  "Assembling a fit so hard it should come with a warning label...",
  "Currently arguing with the AI about whether you can pull off leather. You can...",
  "Scanning 47 countries for that exact shade of midnight burgundy...",
  "Your future outfit just made someone in Paris nervous...",
  "Generating looks illegal in 3 countries (fashion crimes, not actual crimes)...",
  "Calibrating the perfect ratio of 'I woke up like this' to 'I spent 4 hours'...",
  "Teaching the algorithm that YOU are the trend...",
];

const mainMessages = [
  ...designerReferences,
  ...storeInspirations,
];

const subMessages = [
  ...fashionQuotes,
  "Your ex is NOT ready for this transformation.",
  "Main character energy loading... NPCs please clear the runway.",
  "99% drip. 1% patience. 0% settling.",
  "Walk ready in 3... 2... 1... actually, make them wait.",
  "Making 'effortlessly chic' look effortless is exhausting, expensive work.",
  "Serving looks so fire the Wi-Fi router is sweating.",
  "Your outfit is being peer-reviewed by an international panel of haters.",
  "This is taking a moment because mediocrity loads instantly. Excellence doesn't.",
  "Somewhere, a fast-fashion CEO just felt a disturbance in the force.",
  "Compiling a fit that'll make your phone's camera roll a museum.",
];


const LoadingSpinner: React.FC = () => {
  const [mainMessage, setMainMessage] = useState(mainMessages[0]);
  const [subMessage, setSubMessage] = useState(subMessages[0]);
  const [isFading, setIsFading] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  // Using refs to hold the current messages to avoid including them in the useEffect dependency array
  const mainMessageRef = useRef(mainMessage);
  mainMessageRef.current = mainMessage;
  const subMessageRef = useRef(subMessage);
  subMessageRef.current = subMessage;

  // Elapsed timer
  useEffect(() => {
    const timer = setInterval(() => setElapsed(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Set initial random messages
    setMainMessage(mainMessages[Math.floor(Math.random() * mainMessages.length)]);
    setSubMessage(subMessages[Math.floor(Math.random() * subMessages.length)]);

    const interval = setInterval(() => {
        setIsFading(true);
        setTimeout(() => {
            let newMain: string;
            do {
                newMain = mainMessages[Math.floor(Math.random() * mainMessages.length)];
            } while (mainMessages.length > 1 && newMain === mainMessageRef.current);

            let newSub: string;
            do {
                newSub = subMessages[Math.floor(Math.random() * subMessages.length)];
            } while (subMessages.length > 1 && newSub === subMessageRef.current);

            setMainMessage(newMain);
            setSubMessage(newSub);
            setIsFading(false);
        }, 300); // Corresponds to transition duration
    }, 2800); // 2.5s visible + 0.3s transition

    return () => clearInterval(interval);
  }, []);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return mins > 0 ? `${mins}:${secs.toString().padStart(2, '0')}` : `${secs}s`;
  };

  return (
    <div className="flex flex-col items-center justify-center my-12 text-center">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-gold-500/20 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-gold-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-3xl animate-emoji-pulse">
          <GlossyLipsIcon />
        </div>
      </div>
      {/* Elapsed timer */}
      <div className="mt-3 flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
        <span className="text-sm font-mono font-bold text-gold-500 tabular-nums">{formatTime(elapsed)}</span>
      </div>
      <div className="h-16 flex flex-col justify-center"> {/* Fixed height container to prevent layout shift */}
        <p className={`mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300 transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          {mainMessage}
        </p>
        <p className={`text-gray-500 dark:text-gray-400 transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          {subMessage}
        </p>
      </div>
      {/* Patience notification */}
      <div className="mt-6 max-w-sm mx-auto p-4 bg-gold-500/10 border border-gold-500/30 rounded-xl text-center">
        <p className="text-sm font-semibold text-gold-600 dark:text-gold-400 mb-1">
          ✨ Your personalized collection is loading...
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          Multiple outfit options are being curated for you. Once ready, <strong>scroll through all looks</strong> using the arrows or swipe gestures!
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;

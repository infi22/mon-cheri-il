import React, { useState, useEffect, useRef } from 'react';
import GlossyLipsIcon from './GlossyLipsIcon';

const fashionQuotes = [
  "\"אלגנטיות היא הסרה. במיוחד של אנשים עם טעם גרוע.\" — אטלייה מון שרי",
  "\"אני לא עושה אופנה. אופנה עושה אותי ומשאירה טיפ נדיב.\" — ארכיון מזון לאון",
  "\"תנו לבחורה את הנעליים הנכונות והיא תדרוך על כולם.\" — המניפסט של מון שרי",
  "\"כדי להיות בלתי ניתנת להחלפה, צריך להיות בלתי ניתנת להשגה כלכלית.\" — מזכר פנימי של דה סה",
  "\"אופנה היא השריון לשרוד אנשים שלובשים מכנסי קארגו.\" — יומן מון שרי",
  "\"אנשים יבהו. תגבו דמי כניסה.\" — תיקי האטלייה",
  "\"מי שאמר שכסף לא קונה אושר מעולם לא החזיק כרטיס שחור בססנטה נובה.\" — כל איט גירל",
  "\"מותרות חייבות להיות לא נוחות לכל מי שצופה בך לובשת אותן.\" — מזון לאון",
  "\"אי אפשר להיות לבושה יותר מדי. רק עם תקציב חסר.\" — הקוד של מון שרי",
  "\"תלכי כאילו הלוק שלך שווה יותר מהאוטו שלהם. כנראה שהוא באמת.\" — הערות סטיילינג מון שרי",
  "\"טרנדי זה השלב האחרון לפני פשיטת רגל.\" — המבקר של האטלייה",
  "\"אני אוהבת את הכסף שלי בדיוק במקום שאני יכולה לראות אותו: גורם לאחרים קנאה.\" — קטלוג ריב גוש SS26",
  "\"פשטות היא מילת המפתח של אלגנטיות. מורכבות היא מילת המפתח של החשבונית.\" — וניטה",
  "\"תתלבשי רע ויצלמו אותך למם. תתלבשי מושלם ויצלמו אותך ל-goals.\" — הקוד של מון שרי",
  "\"סטייל זו דרך לומר מי את בלי לדבר. בעיקר זה אומר 'יש לי טעם ומסגרת אשראי.'\" — חוכמת מון שרי",
  "\"מאחורי כל לוק מוצלח עומד חשבון בנק מוצלח פחות משמעותית.\" — הערות תצוגת לה סירפלוס FW25",
  "\"קוטור זה בגדים רגילים עם משבר קיומי ותוספת מחיר.\" — המנהל האמנותי של אורו סרפנטה",
  "\"אם צריך לשאול כמה זה עולה, כדאי שתשבי קודם.\" — תצוגת קביאלה",
  "\"תתלבשי כאילו את כבר מפורסמת ותני למציאות להדביק.\" — מדריך הלקוחות של מון שרי",
  "\"חליפה תפורה היטב היא לנשים מה שלבנים הלבנה לגברים. רק יותר יקרה.\" — מניפסט דולצ׳ה ובננה",
];

const designerReferences = [
  "סוחטים את המתמחה של טרמינל X (היא יודעת מה היא עשתה)...",
  "חודרים מעבר למערכת הלייזר של הנהלת המותגים...",
  "פורצים לכספת 2027 של אסטרוקטורה — הם אפילו לא ישימו לב...",
  "גונבים לוקים מתצוגה שעוד לא קיימת...",
  "בורחים מהצוות המשפטי של אורו סרפנטה (שווה את זה)...",
  "מעבירים קריפטו לאיש קשר של ססנטה נובה במילאנו...",
  "עושים לכם פוטושופ לשורה הראשונה בקביאלה...",
  "מפעילים טובה מהאחיין המושפל של מזון לאון...",
  "עושים קטפיש למנהל הקריאייטיב של וניטה בשביל מוד בורדס...",
  "משחדים שומר מחסן של לה סירפלוס עם אספרסו...",
  "מסיחים את דעת התופרת הראשית של דה סה עם מחמאות...",
  "יורטים את השליח של ריב גוש על וספה...",
  "מטפסים על מדרגות החירום של מטה דולצ׳ה ובננה...",
  "מזייפים הזמנה לאפטר פארטי של קאל סאבאג׳...",
  "סוחרים במידע פנים עם הארכיונאית של קאזה מדוזה...",
  "מבריחים דוגמאות בד מאסטרוקטורה בתוך באגט...",
  "משחדים את הבאונסר בתצוגה הפרטית של מזון נרו...",
  "פורצים לסלאק הפנימי של טסוטו בשביל הפלטה של העונה הבאה...",
  "משכנעים דוגמנית של אורלי ׳בטעות׳ לשכוח את הלוקבוק שלה...",
  "שולחים פיתיון כדי להסיח את הפפראצי של אורו סרפנטה...",
];

const storeInspirations = [
  "גורמים לחשבון הבנק שלכם להגיש צו הרחקה...",
  "אוצרים 10,000 לוקים מהמסלול — דחינו 9,997 (בינוניים)...",
  "דחינו 47 לוקים. מגיע לכם פשעי מלחמה נגד האופנה, לא עבירות קלות...",
  "מתייעצים עם סטייליסט שגובה יותר לשעה מהשכירות שלכם...",
  "מייצרים אנרגיית שחקן ראשי... שחקני משנה בהמתנה...",
  "מושכים בחוטים במחסנים שלא קיימים רשמית...",
  "מחייגים לקו VIP שמנתק לאנשים עם טעם גרוע...",
  "שומרים לכם מקום בשורה הראשונה (הזזנו מישהו חשוב בשבילכם)...",
  "מחשבים את יחס הסטייל-לשקל שלכם...",
  "מצליבים כל לוק שטיח אדום מאז שאלוהים המציא בד...",
  "מריצים את התמונה שלכם דרך 14 מודלים של AI (כולם הסכימו: אייקוני)...",
  "שולחים צוות חירום סטייל...",
  "טוענים לוקים כל כך טובים שהמראה שלכם תצטרך טיפול...",
  "מרכיבים לוק כל כך חזק שהוא צריך לבוא עם תווית אזהרה...",
  "כרגע מתווכחים עם ה-AI אם אתם יכולים למשוך עור. אתם יכולים...",
  "סורקים 47 מדינות בשביל הגוון המדויק של בורגנדי חצות...",
  "הלוק העתידי שלכם הרגע גרם למישהו בפריז לחששות...",
  "מייצרים לוקים שאסורים ב-3 מדינות (פשעי אופנה, לא פשעים אמיתיים)...",
  "מכיילים את היחס המושלם בין ׳קמתי ככה׳ ל׳השקעתי 4 שעות׳...",
  "מלמדים את האלגוריתם שאתם הטרנד...",
];

const mainMessages = [
  ...designerReferences,
  ...storeInspirations,
];

const subMessages = [
  ...fashionQuotes,
  "האקס שלכם ממש לא מוכן לשינוי הזה.",
  "אנרגיית שחקן ראשי בטעינה... שחקני רקע מתבקשים לפנות את המסלול.",
  "99% סטייל. 1% סבלנות. 0% פשרות.",
  "מוכנים לצעוד ב-3... 2... 1... בעצם, שיחכו.",
  "לגרום ל׳שיק ללא מאמץ׳ להיראות ללא מאמץ זו עבודה מתישה ויקרה.",
  "מגישים לוקים כל כך לוהטים שהראוטר מזיע.",
  "הלוק שלכם עובר ביקורת עמיתים על ידי פאנל בינלאומי של שונאים.",
  "זה לוקח רגע כי בינוניות נטענת מיד. מצוינות לא.",
  "איפשהו, מנכ״ל של רשת אופנה מהירה הרגיש הפרעה בכוח.",
  "מרכיבים לוק שיהפוך את גלריית התמונות שלכם למוזיאון.",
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
          ✨ הקולקציה האישית שלכם בטעינה...
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          מספר אפשרויות לוקים נאצרות עבורכם. ברגע שמוכן, <strong>גללו בין הלוקים</strong> באמצעות החצים!
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;

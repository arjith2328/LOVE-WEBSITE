import { useState, useRef, Suspense } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Heart, Stars, Sparkles, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Background3D from "./Background3D";
import "./index.css";

const messages = [
  "Hey HER/HIM...",
  "I've been waiting to tell you something for a while.",
  "Every moment with you feels like pure magic.",
  "You make my world so much brighter...",
  "And I just have one very important question to ask.",
];

const AnimatedText = ({ text }) => {
  const words = text.split(" ");
  return (
    <motion.div initial="hidden" animate="visible" className="animated-text">
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)" }
          }}
          transition={{ duration: 0.8, delay: i * 0.1, ease: [0.2, 0.65, 0.3, 0.9] }}
          style={{ display: "inline-block", marginRight: "0.25em" }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

const ProposalOne = ({ onAccepted }) => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const noBtnRef = useRef(null);
  const yesBtnRef = useRef(null);
  const navigate = useNavigate();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    if (!yesBtnRef.current) return;
    const rect = yesBtnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    if (Math.abs(distanceX) < 150 && Math.abs(distanceY) < 150) {
      x.set(distanceX * 0.35);
      y.set(distanceY * 0.35);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleNoHover = () => {
    if (window.innerWidth < 480) return;
    setNoCount(noCount + 1);
    const btnWidth = noBtnRef.current?.offsetWidth || 140;
    const btnHeight = noBtnRef.current?.offsetHeight || 60;
    const margin = 50;
    const maxX = (window.innerWidth / 2) - btnWidth / 2 - margin;
    const maxY = (window.innerHeight / 2) - btnHeight / 2 - margin;
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    setNoPosition({ x: newX, y: newY });
  };

  const noTexts = ["No 😢", "Sure? 🤨", "Really?? 🥺", "Don't! 💔", "Think! 🧐", "Wait! ✋", "Catch! 🏃‍♂️", "Slow! 😝", "Harder! 🔥", "Never! 🚫"];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="full-screen-trigger" onMouseMove={handleMouseMove}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="proposal-box"
      >
        <h1>Will you be my Boyfriend/Girlfriend? 🥺</h1>
        <div className="buttons-container">
          <motion.button
            ref={yesBtnRef}
            style={{ x: springX, y: springY, rotateX: springY.get() / 10, rotateY: -springX.get() / 10 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-yes"
            onClick={onAccepted}
          >
            <span>Yes Always! <Heart fill="white" size={24} className="icon-pulse" /></span>
          </motion.button>

          <motion.button
            ref={noBtnRef}
            animate={{ x: noPosition.x, y: noPosition.y, rotate: noPosition.x % 15, scale: 1 - Math.min(noCount * 0.05, 0.4) }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            className="btn-no"
          >
            {noTexts[Math.min(noCount, noTexts.length - 1)]}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProposalTwo = ({ onAccepted }) => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const noBtnRef = useRef(null);
  const yesBtnRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    if (!yesBtnRef.current) return;
    const rect = yesBtnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    if (Math.abs(distanceX) < 150 && Math.abs(distanceY) < 150) {
      x.set(distanceX * 0.35);
      y.set(distanceY * 0.35);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleNoHover = () => {
    if (window.innerWidth < 480) return;
    setNoCount(noCount + 1);
    const btnWidth = noBtnRef.current?.offsetWidth || 140;
    const btnHeight = noBtnRef.current?.offsetHeight || 60;
    const margin = 50;
    const maxX = (window.innerWidth / 2) - btnWidth / 2 - margin;
    const maxY = (window.innerHeight / 2) - btnHeight / 2 - margin;
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    setNoPosition({ x: newX, y: newY });
  };

  const noTexts = [
    "Stay Home? 🏠",
    "Missing Out! 😱",
    "It's safe here... 🛋️",
    "But the world! 🗺️",
    "Too much walking? 🚶‍♂️",
    "Jet lag is real! 💤",
    "Really? No? 🥺",
    "Think of Paris! 🗼",
    "Think of Bali! 🏝️",
    "Don't stay! 😭"
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="full-screen-trigger" onMouseMove={handleMouseMove}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="proposal-box"
      >
        <div className="forest-badge">Sky of Dreams 🕊️</div>
        <h1>Will you travel the world with me? 🌎</h1>
        <div className="buttons-container">
          <motion.button
            ref={yesBtnRef}
            style={{ x: springX, y: springY, rotateX: springY.get() / 10, rotateY: -springX.get() / 10 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-yes"
            onClick={onAccepted}
          >
            <span>Everywhere! ✈️</span>
          </motion.button>

          <motion.button
            ref={noBtnRef}
            animate={{ x: noPosition.x, y: noPosition.y, rotate: noPosition.x % 15, scale: 1 - Math.min(noCount * 0.05, 0.4) }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            className="btn-no"
          >
            {noTexts[Math.min(noCount, noTexts.length - 1)]}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProposalThree = ({ onCompleted }) => {
  const options = ["Kiss 💋", "Hug 🤗", "Dress 👗", "Car ride wid me?", "Any thing ✨"];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="full-screen-trigger">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="proposal-box"
      >
        <div className="forest-badge">Special Gift 🎁</div>
        <h1>What you want from me? ❤️</h1>
        <div className="options-grid">
          {options.map((option, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-option"
              onClick={() => onCompleted(option)}
            >
              {option}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProposalFour = ({ onAccepted }) => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const noBtnRef = useRef(null);
  const yesBtnRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e) => {
    if (!yesBtnRef.current) return;
    const rect = yesBtnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    if (Math.abs(distanceX) < 180 && Math.abs(distanceY) < 180) {
      x.set(distanceX * 0.4);
      y.set(distanceY * 0.4);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleNoHover = () => {
    if (window.innerWidth < 480) return;
    setNoCount(noCount + 1);
    const btnWidth = noBtnRef.current?.offsetWidth || 140;
    const btnHeight = noBtnRef.current?.offsetHeight || 60;
    const margin = 20; // Tighter margin for Q4
    const maxX = (window.innerWidth / 2) - btnWidth / 2 - margin;
    const maxY = (window.innerHeight / 2) - btnHeight / 2 - margin;
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    setNoPosition({ x: newX, y: newY });
  };

  const noTexts = [
    "No 💍",
    "Not yet? ⏳",
    "Sure? 🤨",
    "Think again! 💎",
    "You can't! 🚫",
    "Try harder! 🔥",
    "Nope! 🙊",
    "Seriously? 😱",
    "Wait, what? 😵",
    "JUST SAY YES! 💖"
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="full-screen-trigger" onMouseMove={handleMouseMove}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="proposal-box marriage-box"
      >
        <div className="forest-badge wedding-badge">Ultimate Choice ✨</div>
        <h1>Will you marry me? 💍💖</h1>
        <div className="buttons-container">
          <motion.button
            ref={yesBtnRef}
            style={{ x: springX, y: springY, rotateX: springY.get() / 8, rotateY: -springX.get() / 8 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className="btn-yes btn-marriage"
            onClick={onAccepted}
          >
            <span>I DO! 💍❤️</span>
          </motion.button>

          <motion.button
            ref={noBtnRef}
            animate={{ x: noPosition.x, y: noPosition.y, rotate: noPosition.x % 20, scale: 1 - Math.min(noCount * 0.08, 0.5) }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            className="btn-no"
          >
            {noTexts[Math.min(noCount, noTexts.length - 1)]}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProposalFive = ({ onCompleted }) => {
  const inquiries = [
    "How much do you love me? ❤️",
    "Where is the ring? 💍",
    "When is our wedding? 💒",
    "Can we go on a date? 🗼",
    "Promise forever? 🤞"
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="full-screen-trigger">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="proposal-box"
      >
        <div className="forest-badge">Curious Hearts ✨</div>
        <h1>Anything you want to ask? ❤️</h1>
        <div className="options-grid inquiry-grid">
          {inquiries.map((q, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-option btn-inquiry"
              onClick={() => onCompleted(q)}
            >
              {q}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

function LoveApp() {
  const [step, setStep] = useState(0);
  const [currentView, setCurrentView] = useState("intro"); // intro, q1, q1_accepted, q2, q2_accepted, q3, q3_accepted, q4, q4_accepted, q5, final
  const [selectedGift, setSelectedGift] = useState("");
  const [userQuestion, setUserQuestion] = useState("");
  const navigate = useNavigate();

  const throwConfetti = () => {
    const duration = 10 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 45, spread: 360, ticks: 120, zIndex: 0, gravity: 0.8, decay: 0.94, scalar: 1.2 };
    const randomInRange = (min, max) => Math.random() * (max - min) + min;
    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 60 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.9), y: randomInRange(0.1, 0.4) }, colors: ["#ff0a54", "#ff477e", "#ffd700", "#7209b7", "#4cc9f0", "#9ef01a", "#ffffff"] });
    }, 400);
  };

  const nextIntroStep = () => {
    if (step < messages.length - 1) {
      setStep(step + 1);
    } else {
      setCurrentView("q1");
    }
  };

  const handleQ1Accepted = () => {
    throwConfetti();
    setCurrentView("q1_accepted");
  };

  const handleQ2Accepted = () => {
    throwConfetti();
    setCurrentView("q2_accepted");
  };

  const handleQ3Completed = (gift) => {
    setSelectedGift(gift);
    throwConfetti();
    setCurrentView("q3_accepted");
  };

  const handleQ4Accepted = () => {
    throwConfetti();
    setCurrentView("q4_accepted");
  };

  const handleQ5Completed = (q) => {
    setUserQuestion(q);
    throwConfetti();
    setCurrentView("final");
  };

  // Determine background step based on view
  const getBgStep = () => {
    if (currentView === "intro") return step;
    if (currentView === "q1") return "proposal";
    if (currentView === "q1_accepted") return "accepted";
    if (currentView === "q2") return "sky";
    if (currentView === "q2_accepted") return "accepted";
    if (currentView === "q3") return "gifts";
    if (currentView === "q3_accepted") return "accepted";
    if (currentView === "q4") return "wedding";
    if (currentView === "q4_accepted") return "accepted";
    if (currentView === "q5") return "inquiry";
    return "accepted";
  };

  return (
    <div className="app-container">
      <Suspense fallback={null}>
        <Background3D step={getBgStep()} />
      </Suspense>

      <main className="content">
        <AnimatePresence mode="wait">
          {currentView === "intro" && (
            <motion.div
              key={step}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="message-box"
              onClick={nextIntroStep}
            >
              <h2><AnimatedText text={messages[step]} /></h2>
              <motion.p className="click-hint" animate={{ opacity: [0, 0.8, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                — click anywhere —
              </motion.p>
            </motion.div>
          )}

          {currentView === "q1" && (
            <ProposalOne key="q1" onAccepted={handleQ1Accepted} />
          )}

          {currentView === "q1_accepted" && (
            <motion.div key="q1_success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="success-box">
              <Heart fill="#ff0a54" size={100} className="main-heart" />
              <h1>YESSS! ❤️</h1>
              <p>But wait... I have one more thing to ask.</p>
              <button className="btn-next" onClick={() => setCurrentView("q2")}>
                Next Question <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {currentView === "q2" && (
            <ProposalTwo key="q2" onAccepted={handleQ2Accepted} />
          )}

          {currentView === "q2_accepted" && (
            <motion.div key="q2_success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="success-box">
              <Stars fill="#ffd700" size={100} className="main-star" />
              <h1>AMAZING! 🕊️</h1>
              <p>Just one last choice for my love...</p>
              <button className="btn-next" onClick={() => setCurrentView("q3")}>
                One Last Question <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {currentView === "q3" && (
            <ProposalThree key="q3" onCompleted={handleQ3Completed} />
          )}

          {currentView === "q3_accepted" && (
            <motion.div key="q3_success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="success-box">
              <Sparkles fill="#ffd700" size={100} className="main-star" />
              <h1>PERFECT! ✨</h1>
              <p>You chose <strong>{selectedGift}</strong>! I'll give it to you forever.</p>
              <p>But there is one more, most important thing...</p>
              <button className="btn-next" onClick={() => setCurrentView("q4")}>
                The Final Question <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {currentView === "q4" && (
            <ProposalFour key="q4" onAccepted={handleQ4Accepted} />
          )}

          {currentView === "q4_accepted" && (
            <motion.div key="q4_success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="success-box">
              <Stars fill="#ffd700" size={100} className="main-star" />
              <h1>OH MY GOD! 💍</h1>
              <p>You said YES to forever! I'm crying... 😭❤️</p>
              <p>But I want you to ask me anything.</p>
              <button className="btn-next" onClick={() => setCurrentView("q5")}>
                Ask Me Anything <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {currentView === "q5" && (
            <ProposalFive key="q5" onCompleted={handleQ5Completed} />
          )}

          {currentView === "final" && (
            <motion.div key="final" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="success-box">
              <div className="success-icons">
                <Heart fill="#ff0a54" size={60} />
                <Stars fill="#ffd700" size={80} />
                <Heart fill="#ff0a54" size={140} style={{ filter: "drop-shadow(0 0 50px #ff0a54)" }} />
                <Stars fill="#ffd700" size={80} />
                <Heart fill="#ff0a54" size={60} />
              </div>
              <h1>My HER/HIM❤️💍</h1>
              <p>You chose <strong>{selectedGift}</strong> & asked <strong>"{userQuestion}"</strong></p>
              <p>I am the luckiest person to have you in my life.</p>
              <p>I love you forever and always!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoveApp />} />
      </Routes>
    </BrowserRouter>
  );
}

import { useState } from "react";

type IconName =
  | "arrow"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "game"
  | "heart"
  | "message"
  | "sparkle"
  | "user"
  | "video"
  | "x";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
  <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" 
         <path d="M12 7v5l3 2" />
      </>
    ),
    game: (
      <>
        <path d="M8.5 8h7a5 5 0 0 1 4.7 6.7l-1 2.7a2 2 0 0 1-3.2.8L14.5 17h-5L8 18.2a2 2 0 0 1-3.2-.8l-1-2.7A5 5 0 0 1 8.5 8Z" />
        <path d="M7 12v3M5.5 13.5h3M16 12.5h.01M18 14.5h.01" />
      </>
       ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />,
    sparkle: (
      <>
        <path d="m12 3 .8 2.2A6 6 0 0 0 16.4 9l2.1.8-2.1.8a6 6 0 0 0-3.6 3.8L12 17l-.8-2.6a6 6 0 0 0-3.6-3.8l-2.1-.8L7.6 9a6 6 0 0 0 3.6-3.8Z" />
        <path d="m19 3 .3.9a3 3 0 0 0 1.8 1.8l.9.3-.9.3a3 3 0 0 0-1.8 1.8L19 9l-.3-.9a3 3 0 0 0-1.8-1.8L16 6l.9-.3a3 3 0 0 0 1.8-1.8Z" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
      ),
    video: (
      <>
        <rect x="3" y="5" width="13" height="14" rx="3" />
        <path d="m16 10 5-3v10l-5-3Z" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const questions = [
  {
    text: "What does your ideal Sunday look like?",
    options: [
       "Slow morning, coffee and a book",
      "Outside from sunrise to sunset",
      "Brunch, friends and wherever the day goes",
      "Getting ready for the week ahead",
    ],
  },
  {
    text: "When something is on your mind, you usually…",
    options: [
      "Talk it through right away",
      "Take time to process first",
      "Write it down",
      "Distract myself until I feel clearer",
    ],
  },
  {
    text: "Pick the date that sounds most like you.",
    options: [
      "A tiny restaurant we have never tried",
      "A long walk with no destination",
      "A live show and late-night dessert",
      "Cooking together at home",
    ],
  },
];

const activities = [
  {
    icon: "video" as const,
    eyebrow: "TONIGHT · 7:30 PM",
    title: "The 20-minute date",
    copy: "A guided video date with prompts 
       tone: "clay",
  },
  {
    icon: "game" as const,
    eyebrow: "PLAY ANYTIME",
    title: "Two truths & a maybe",
    copy: "Guess which story is still waiting to happen.",
    tone: "sage",
  },
];

export default function App() {
  const [questionOpen, setQuestionOpen] = useState(false);
  const [decisionOpen, setDecisionOpen] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  ("");
  const [booked, setBooked] = useState(false);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };
  const answerQuestion = (index: number) => {
    setSelected(index);
    window.setTimeout(() => {
      if (questionIndex < questions.length - 1) {
        setQuestionIndex((value) => value + 1);
        setSelected(null);
      } else {
        setQuestionOpen(false);
        setQuestionIndex(0);
        setSelected(null);
        notify("Answers saved. Your match profile is up to date.");
      }
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#f5f1e9] text-[#24352f]">
      <header className="sticky top-0 z-30 border-b border-[#24352f]/10 bg-[#f5f1e9]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button
            className="group flex items-center gap-2"
            onClick={() => notify("You’re already home.")}
            aria-label="Fifty Fifty home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#bd5f47] text-white transition-transform group-hover:rotate-6">
              <Icon name="heart" size={15} />
            </span>
            <span className="font-display text-[22px] font-semibold tracking-[-0.04em]">
              fifty/fifty
            </span>
          </button>
          <nav
            className="hidden items-center gap-8 text-sm font-medium md:flex"
            
          >
            <a className="nav-link active" href="#connection">
              My connection
            </a>
            <button className="nav-link" onClick={() => setQuestionOpen(true)}>
              My answers
            </button>
            <a className="nav-link" href="#how-it-works">
              How it works
            </a>
          </nav>
          <button className="flex items-center gap-3 rounded-full border border-[#24352f]/15 bg-white/45 py-1.5 pl-1.5 pr-3 text-sm font-semibold transition hover:bg-white">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d8a08c]">
              <Icon name="user" size={17} />
            </span>
            >
            <span className="hidden sm:inline">Alex</span>
            <Icon name="chevron" size={14} />
          </button>
        </div>
      </header>

      <main
        id="connection"
        className="mx-auto max-w-[1440px] px-5 pb-20 pt-8 sm:px-8 lg:px-12 lg:pt-11"
      >
        <section className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#bd5f47]">
              <span className="h-px w-5 bg-[#bd5f47]" /> Your current connection
            </p>
            
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.055em]">
              Good morning, Alex.
            </h1>
          </div>
          <div className="flex items-center gap-3 self-start rounded-full border border-[#24352f]/12 bg-white/50 px-4 py-2 text-sm sm:self-auto">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#bd5f47] opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#bd5f47]" />
            </span>
            <span>
              <strong>1 day, 18 hours</strong> left to explore
            </span>
          </div>
        </section>
        

        <section className="grid overflow-hidden rounded-[28px] bg-[#263b34] text-[#f8f4ec] shadow-[0_20px_60px_rgba(36,53,47,0.12)] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-[540px]">
            <img
              src="/assets/maya-profile.png"
              alt="Maya smiling in a sunlit café"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17251f]/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
              <div className="mb-3 flex flex-wrap gap-2">
                {["Intentional", "Curious", "Weekend wanderer"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/30 bg-[#17251f]/25 px-3 py-1 text-xs backdrop-blur"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm text-white/75">Brooklyn · 2 miles away</p>
              
          </div>
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
            <div>
              <div className="mb-7 flex items-center justify-between">
                <span className="rounded-full bg-[#d98a70] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#24352f]">
                  92% aligned
                </span>
                <button
                  className="rounded-full border border-white/20 p-2.5 text-white/75 transition hover:bg-white/10"
                  aria-label="More match details"
                  onClick={() => setQuestionOpen(true)}
                >
                  <Icon name="sparkle" size={19} />
                </button>
              </div>
              <p className="font-display text-xl italic text-[#efc3b5]">Meet your match</p>
              <h2 className="font-display mt-1 text-[clamp(3.3rem,6vw,6rem)] leading-none tracking-[-0.06em]">
                Maya, 29
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
                You both chose honest communication, unhurried weekends, and a life that leaves room
                for spontaneous plans.
                
              </p>
            </div>
            <div className="mt-10 border-t border-white/15 pt-7">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-white/45">
                Your strongest shared answer
              </p>
              <blockquote className="font-display text-2xl leading-snug sm:text-[30px]">
                “A great relationship feels like{" "}
                <span className="text-[#efad97]">being on the same team</span>, without losing who
                you are.”
              </blockquote>
              <button
                onClick={() => setQuestionOpen(true)}
                className="mt-7 flex items-center gap-2 text-sm font-semibold text-[#efc3b5] transition hover:gap-3"
              >
                Compare your 50 answers <Icon name="arrow" size={17} />
              </button>
            </div>
          </div>
            
        </section>

        <section className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="section-kicker">Day 2 of 3</p>
                <h2 className="section-title">Today, together</h2>
              </div>
              <span className="hidden text-sm text-[#607069] sm:block">
                No pressure. Just be curious.
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {activities.map((activity, index) => (
                <article key={activity.title} className={`activity-card ${activity.tone}`}>
                  <div className="mb-10 flex items-start justify-between">
                    
                      <Icon name={activity.icon} size={22} />
                    </span>
                    {index === 0 && booked && (
                      <span className="flex items-center gap-1.5 rounded-full bg-[#263b34] px-3 py-1 text-xs font-semibold text-white">
                        <Icon name="check" size={13} /> Booked
                      </span>
                    )}
                  </div>
                  <p className="mb-2 text-[11px] font-extrabold tracking-[0.15em]">
                    {activity.eyebrow}
                  </p>
                  <h3 className="font-display text-[28px] leading-tight tracking-[-0.035em]">
                    {activity.title}
                  </h3>
                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#405149]">
        
                  </p>
                  <button
                    onClick={() => {
                      if (index === 0) setBooked(true);
                      notify(
                        index === 0
                          ? "Your virtual date is set for 7:30 PM."
                          : "Game room opened. Maya can join when she’s ready.",
                      );
                    }}
                    className="mt-7 flex w-full items-center justify-between border-t border-[#24352f]/15 pt-4 text-sm font-bold"
                  >
                    {index === 0
                      ? booked
                        ? "View date details"
                        : "Save my spot"
                      : "Start a round"}{" "}
                    
                    <Icon name="arrow" size={17} />
                  </button>
                </article>
              ))}
            </div>
            <button
              onClick={() => notify("Opening your conversation with Maya.")}
              className="mt-4 flex w-full items-center gap-4 rounded-2xl border border-[#24352f]/12 bg-white/55 p-4 text-left transition hover:-translate-y-0.5 hover:bg-white"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#263b34] text-white">
                <Icon name="message" size={19} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#bd5f47]">
                  Maya sent a message
                </span>
                <span className="mt-1 block truncate text-sm text-[#405149]">
                  I’ve been thinking about your answer to question 34…
                </span>
                >
              </span>
              <Icon name="chevron" size={18} />
            </button>
          </div>

          <aside>
            <div className="rounded-[24px] border border-[#24352f]/12 bg-[#eee4d5] p-6">
              <div className="mb-7 flex items-center justify-between">
                <p className="section-kicker mb-0">Your 3-day story</p>
                <Icon name="clock" size={19} />
              </div>
              <ol className="space-y-1">
                {[
                  ["Day 1", "First hello", "Complete"],
                  ["Day 2", "Explore together", "Today"],
                  ["Day 3", "Choose what’s next", "Tomorrow"],
                ].map(([day, title, status], index) => (
                  <li className="timeline-item" key={day}>
                    
                    <div className={`timeline-dot ${index < 2 ? "filled" : ""}`}>
                      {index === 0 ? <Icon name="check" size={13} /> : index + 1}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-[0.13em] text-[#7a847f]">
                          {day}
                        </span>
                        <span
                          className={`text-xs font-semibold ${index === 1 ? "text-[#bd5f47]" : "text-[#7a847f]"}`}
                        >
                          {status}
                        </span>
                      </div>
                      <p className="font-display mt-1 text-xl font-semibold">{title}</p>
                    </div>
                    
                  </li>
                ))}
              </ol>
              <button
                onClick={() => setDecisionOpen(true)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#bd5f47] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#a94e3a]"
              >
                Preview your next step <Icon name="arrow" size={17} />
              </button>
            </div>
            <div
              id="how-it-works"
              className="mt-4 rounded-[24px] border border-[#24352f]/12 bg-transparent p-6"
            >
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-[#d6ddce]">
                <Icon name="heart" size={18} />
              </span>
              <h3 className="font-display text-2xl tracking-[-0.03em]">No endless swiping.</h3>
              <p className="mt-2 text-sm leading-6 text-[#607069]">
                One thoughtful match at a time, built from what actually matters to you.
              </p>
            </div>
             </button>
        <button
          className="rounded-full p-3 text-[#52635c]"
          onClick={() => setQuestionOpen(true)}
          aria-label="My answers"
        >
          <Icon name="sparkle" size={19} />
        </button>
        <button
          className="rounded-full p-3 text-[#52635c]"
 onClick={() => notify("Opening messages.")}
          aria-label="Messages"
        >
          <Icon name="message" size={19} />
        </button>
      </nav>

      {questionOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="question-title"
        >
          <div className="question-modal">
            <button
              className="modal-close"
              onClick={() => setQuestionOpen(false)}
              aria-label="Close questions"
            >
              <Icon name="x" size={20} />
            </button>
            <div className="mb-10 flex items-c
            <div>
                <p className="section-kicker">Your compatibility profile</p>
                <p className="text-sm text-[#607069]">Question {questionIndex + 17} of 50</p>
              </div>
              <span className="font-display text-3xl font-semibold">
                {Math.round(((questionIndex + 17) / 50) * 100)}%
              </span>
            </div>
            <div className="mb-10 h-1.5 overflow-hidden rounded-full bg-[#24352f]/10">
              <div
                className="h-full rounded-full bg-[#bd5f47] transition-all"
                style={{ width: `${((questionIndex + 17) / 50) * 100}%` }}
              />
            </div>
            <h2
              id="question-title"
              className="font-display max-w-xl text-4xl leading-tight tracking-[-0.04em] sm:text-5xl"
            >
              {questions[questionIndex].text}
            </h2>
            <div className="mt-9 grid gap-3">
              {questions[questionIndex].options.map((option, index) => (
                <button
                key={option}
                  onClick={() => answerQuestion(index)}
                  className={`answer-option ${selected === index ? "selected" : ""}`}
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#24352f]/20 text-xs font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  {selected === index && (
                    <span className="ml-auto">
                      <Icon name="check" size={18} />
                    </span>
                  )}
                </button>
              ))}
            </div>
            <p className="mt-7 text-center text-xs text-[#7a847f]">
              Go with your first instinct. There are no right answers.
            </p>
          </div>
        </div>
      )}

      {decisionOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="decision-title"
        >
          <div className="decision-modal">
            <button
              className="modal-close"
              onClick={() => setDecisionOpen(false)}
              aria-label="Close preview"
            >
              <Icon name="x" size={20} />
            </button>
            <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-[#e8b09e] text-[#8c3b2b]">
              <Icon name="heart" size={24} />
            </span>
            <p className="section-kicker text-center">At the end of day three</p>
            <h2
              id="decision-title"
              className="font-display text-center text-4xl leadig-tight tracking-[-0.04em] sm:text-5xl"
            >n   Ready to meet?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-center leading-7 text-[#607069]">
              You’ll both choose privately. If your answers align, we’ll help with the next step.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => {
                  setDecisionOpen(false);
                  notify("Lovely. We’ll ask Maya privately too.");
                          }}
                className="decision-choice primary"
              >
                <span className="choice-icon">
                  <Icon name="calendar" size={22} />
                </span>
                <strong>Plan a real date</strong>
                <small>I’m ready to meet Maya</small>
              </button>
              <button
                onClick={() => {
                  setDecisionOpen(false);
                  notify("Three more days requested. We’ll check with Maya.");
                }}
                className="decision-choice"
              >
                <span className="choice-icon">
                  <Icon name="video" size={22} />
                </span>
                <strong>Take 3 more days</strong>
                <small>Keep dating virtually</small>
              </button>
            </div>
            <p className="mt-6 text-center text-xs text-[#7a847f]">
              Your choice is only shared if Maya chooses the same path.
            </p>
          </div>
        </div>
      )}
      {toast && (
        <div className="toast">
          <Icon name="check" size={17} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

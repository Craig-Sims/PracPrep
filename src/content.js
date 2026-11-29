/* =====================================================================
   PRAC READY: GAME CONTENT
   Edit the text in this block to change the game. No other code needs
   to change. Items marked draft: true show a small "check handbook"
   tag while CONFIG.showDraftTags is true.
   ===================================================================== */

const CONFIG = {
  title: "Prac Ready!",
  tagline: "A completely serious guide to not embarrassing yourself on placement.",
  university: "Curtin",
  showDraftTags: true,          // set to false once handbook content is confirmed
  // Shared with checker.html. Change both together if you change it.
  verifySecret: "prac-ready-2026-sims"
};

const PEOPLE = {
  mentor:     { name: "Jordan",     role: "your mentor teacher" },
  supervisor: { name: "Dr Alex",    role: "your university supervisor" },
  student:    { name: "Tayla",      role: "a Year 8 student" },
  you:        { name: "You",        role: "pre-service teacher" },
  phone:      { name: "Your phone", role: "" }
};

const STAGES = [
  /* ------------------------------------------------------------- */
  {
    id: "before",
    title: "Before Prac",
    subtitle: "The pre-game",
    icon: "clipboard",
    levels: [
      {
        type: "sort",
        title: "The Pre-Prac Checklist",
        prompt: "Drag each card into the right pile. Some of these are essential. Some are a cry for help.",
        bins: [
          { id: "yes", label: "Sorted before Day 1" },
          { id: "no",  label: "Absolutely not" }
        ],
        items: [
          { text: "Working with Children Check is current", bin: "yes", draft: true,
            reaction: "No valid WWCC means no prac. It would be the shortest placement in history. About four minutes." },
          { text: "Read the prac handbook (yes, all of it)", bin: "yes",
            reaction: "The handbook answers 90% of the questions you're about to email your mentor at midnight." },
          { text: "Emailed your mentor teacher to introduce yourself", bin: "yes",
            reaction: "Your mentor would like to know you exist before you appear in their classroom." },
          { text: "Worked out how you're getting there and where to park", bin: "yes",
            reaction: "Day 1 is not the day to discover the bus doesn't go there." },
          { text: "Followed your future students on TikTok, for research", bin: "no",
            reaction: "That's not research. That's a meeting with the principal." },
          { text: "Booked a long weekend in Bali for Week 2", bin: "no",
            reaction: "Your tan will be magnificent. Your attendance record will not." },
          { text: "Planned your first lesson as a 45 minute stand-up set", bin: "no",
            reaction: "Tough crowd. Year 9 doesn't laugh. Year 9 has never laughed." }
        ],
        why: "Prac starts before you arrive: valid clearances, the handbook, a professional introduction and a plan for getting there."
      },
      {
        type: "choice",
        speaker: "phone",
        title: "First Contact",
        prompt: "You're emailing your mentor teacher for the first time. Pick your opener.",
        options: [
          { text: "\"hey legend!! cant wait to smash this prac 🤘🤘 lmk the deets\"",
            correct: false, face: "shocked",
            reaction: "Your mentor has forwarded this to the deputy principal with the subject line \"Is this a joke?\"" },
          { text: "\"Dear Jordan, I'm a pre-service teacher from Curtin placed in your class from 3 March. Is there anything I can read or prepare before I start?\"",
            correct: true, face: "happy",
            reaction: "Professional, clear, and you used their actual name. Your mentor is already warming to you." },
          { text: "Sent at 2:47am: \"hi who is my mentor? where is the school? what is a lesson plan?\"",
            correct: false, face: "horrified",
            reaction: "Bold to email at 2:47am. Bolder to ask what a lesson plan is." }
        ],
        why: "Your first email sets your reputation before you walk in: a proper greeting, their name, who you are, your dates, and an offer to prepare. Proofread it."
      },
      {
        type: "dressup",
        title: "Dress for Success (Not the Beach)",
        prompt: "It's Day 1. Drag clothes onto yourself, or tap them. More than one outfit works. Some very much don't.",
        why: "Schools expect neat, professional clothes and closed-in shoes for safety. Check your school's dress code too, because some are stricter than others."
      },
      {
        type: "choice",
        speaker: "mentor",
        title: "Day 1 Arrival",
        prompt: "\"School starts at 8:45. See you tomorrow!\" When do you rock up?",
        draft: true,
        options: [
          { text: "8:44, sprinting, eating toast", correct: false, face: "unimpressed",
            reaction: "You arrive in a cloud of crumbs as the bell rings. Your mentor has already started the lesson. Without you." },
          { text: "Well before the bell (or whenever your mentor asked), with time to sign in and set up", correct: true, face: "happy",
            reaction: "Early, calm, organised. Your mentor briefly wonders if you're a real teacher." },
          { text: "10:30. You're not really a morning person.", correct: false, face: "horrified",
            reaction: "The office has rung your university. Twice." }
        ],
        why: "Arrive early enough to sign in, find your room and settle before students arrive. Your mentor and school set the time, so follow it."
      }
    ]
  },

  /* ------------------------------------------------------------- */
  {
    id: "during",
    title: "During Prac",
    subtitle: "The main event",
    icon: "apple",
    levels: [
      {
        type: "choice",
        speaker: "you",
        title: "Where to First?",
        prompt: "You've arrived at school. Where do you go first?",
        options: [
          { text: "Straight to the classroom. You'll find it eventually.", correct: false, face: "shocked",
            reaction: "Forty minutes later you've found the cleaner's cupboard and a very confused Year 12." },
          { text: "The front office, to sign in and get your visitor lanyard", correct: true, face: "happy",
            reaction: "Signed in, lanyard on, accounted for. If there's a fire drill, they know you exist." },
          { text: "The staffroom couch. Grab a coffee, feel the vibe.", correct: false, face: "unimpressed",
            reaction: "You're in Deb's chair. Nobody sits in Deb's chair." }
        ],
        why: "Schools must know who is on site at all times for child safety and emergencies. Sign in and out at the front office every day and wear your ID."
      },
      {
        type: "choice",
        speaker: "you",
        title: "The Staffroom Mug",
        prompt: "There's a shelf of mugs in the staffroom. You need a cuppa.",
        options: [
          { text: "Grab the big one that says WORLD'S BEST TEACHER", correct: false, face: "horrified",
            reaction: "That was Deb's. Deb has worked here for 31 years. Deb remembers everything." },
          { text: "Ask which mugs are for anyone (or bring your own) and wash it up after", correct: true, face: "happy",
            reaction: "Staffroom diplomacy: complete. The office staff have decided they like you." },
          { text: "Drink straight from the communal milk carton", correct: false, face: "horrified",
            reaction: "Someone saw. You are now known as \"the milk one\"." }
        ],
        why: "Staffrooms run on unwritten rules. Watch, ask, clean up after yourself, and be friendly to everyone, including office and support staff."
      },
      {
        type: "sort",
        title: "Allowed on Prac?",
        prompt: "Sort these into the right pile.",
        bins: [
          { id: "yes", label: "Totally fine" },
          { id: "no",  label: "Hard no" }
        ],
        items: [
          { text: "Asking your mentor questions. Lots of them.", bin: "yes",
            reaction: "Questions show you're thinking. Mentors worry more about students who never ask." },
          { text: "Phone away during class", bin: "yes",
            reaction: "Students notice when you're on your phone. So does your mentor. So does your report." },
          { text: "Getting lesson plans to your mentor ahead of time", bin: "yes", draft: true,
            reaction: "Your mentor needs time to check plans before you teach. \"I'll wing it\" is not a plan." },
          { text: "Posting a class photo captioned \"my little angels 😇\"", bin: "no",
            reaction: "Photos of students online can breach privacy and consent rules. Those angels have parents." },
          { text: "Earbuds in on yard duty", bin: "no",
            reaction: "Yard duty means watching and listening. A fight broke out during your podcast." },
          { text: "Giving students your personal mobile number", bin: "no",
            reaction: "Professional boundaries matter. All contact goes through school channels." },
          { text: "Telling the class your mentor's lesson was \"a bit mid\"", bin: "no",
            reaction: "Word travels fast in a school. Your mentor heard by recess." }
        ],
        why: "Professional conduct on prac is about boundaries, safety and respect: for students, for your mentor and for the school."
      },
      {
        type: "choice",
        speaker: "student",
        title: "The Follow Request",
        prompt: "\"What's your Insta? Can I follow you?\"",
        options: [
          { text: "\"Sure! It's @partyanimal_2003\"", correct: false, face: "shocked",
            reaction: "By lunchtime, Year 8 has seen your schoolies photos. All of them." },
          { text: "\"I keep my socials private, but you can ask me anything about the lesson.\" Then check your accounts really are private.", correct: true, face: "happy",
            reaction: "Friendly, firm, done. And your accounts are now locked down." },
          { text: "Follow them back. It builds rapport!", correct: false, face: "horrified",
            reaction: "No joke here: this is a boundary breach. Teachers don't connect with students on personal social media. Ever." }
        ],
        why: "Keep personal social media private and never connect with students online. Professional boundaries protect students and protect you."
      },
      {
        type: "choice",
        speaker: "mentor",
        title: "Left in Charge",
        prompt: "\"I just need to pop out for twenty minutes. You're right to watch them on your own, yeah?\"",
        draft: true,
        options: [
          { text: "\"Sure!\" and run the class completely solo", correct: false, face: "unimpressed",
            reaction: "Pre-service teachers generally can't be left in sole charge of a class. If something goes wrong, guess who's explaining it." },
          { text: "Politely explain you're not able to be left alone with the class, and ask if another teacher can be there", correct: true, face: "happy",
            reaction: "Polite, clear, and covered. Your mentor sorts it out in under a minute." },
          { text: "Lock the door and put on a movie", correct: false, face: "horrified",
            reaction: "Twenty-five Year 5s have strong opinions about which movie. A riot has begun." }
        ],
        why: "Your mentor stays responsible for the class. Know your university's rules on supervision and say so politely if you're asked to go beyond them."
      },
      {
        type: "sequence",
        title: "Sick Day Protocol",
        prompt: "You wake up feeling terrible. Drag the steps into the right order (or use the arrows).",
        draft: true,
        steps: [
          "Call your mentor teacher or the school before the school day starts",
          "Let your university placement team know you're absent",
          "Send your lesson plans and resources so the class can still go ahead",
          "Get a medical certificate if you need one",
          "Arrange with your mentor and university to make up the missed day"
        ],
        failReactions: [
          "Your mentor found out you were sick from a Year 9 student who saw your Instagram story.",
          "Your class sat in silence for an hour waiting for a lesson that was on your laptop. At home. With you.",
          "The university thinks you've vanished. A search party is being organised. It's mostly paperwork."
        ],
        successReaction: "Textbook. The school knew, the uni knew, the class went ahead and the day's rescheduled. Now go back to bed.",
        why: "Being sick happens. Not telling the right people, in the right order, is what causes problems."
      },
      {
        type: "choice",
        speaker: "mentor",
        title: "Brutal Feedback",
        prompt: "\"That lesson was... chaotic. Can we talk about transitions?\"",
        options: [
          { text: "\"With respect, the kids were just feral today.\"", correct: false, face: "unimpressed",
            reaction: "Blaming the students: a classic. Your mentor has written \"defensive\" in a notebook." },
          { text: "\"Thanks, that's really useful. What's one thing I could try next lesson?\"", correct: true, face: "happy",
            reaction: "Open, specific, ready to improve. This is exactly what mentors want to see." },
          { text: "Nod, say nothing, then avoid your mentor for the rest of the week", correct: false, face: "shocked",
            reaction: "Feedback stings, and that's normal. But it only helps if you engage with it. Ask, plan, try again." }
        ],
        why: "Honest feedback is part of the deal. Taking it well, asking for specifics and acting on it is a big part of what you're assessed on."
      }
    ]
  },

  /* ------------------------------------------------------------- */
  {
    id: "visit",
    title: "The Supervisor Visit",
    subtitle: "Being assessed",
    icon: "clipboard-check",
    levels: [
      {
        type: "choice",
        speaker: "supervisor",
        title: "They're Here",
        prompt: "\"Morning! Can I see your planning before the lesson?\"",
        draft: true,
        options: [
          { text: "Hand over your prac folder: lesson plans, observations and reflections, all up to date", correct: true, face: "happy",
            reaction: "Organised and current. Your supervisor visibly relaxes." },
          { text: "\"Folder? I keep it all up here.\" (taps head)", correct: false, face: "unimpressed",
            reaction: "Your supervisor taps their clipboard. The clipboard is not impressed." },
          { text: "Hide in the storeroom until they leave", correct: false, face: "shocked",
            reaction: "They found you. Behind the laminator. It's going in the report." }
        ],
        why: "Supervisors check your documentation as well as your teaching. Keep your folder complete and up to date every day, not the night before."
      },
      {
        type: "choice",
        speaker: "supervisor",
        title: "Mid-Lesson Meltdown",
        prompt: "Your lesson is going sideways. The glue sticks are out. Someone is crying. Your supervisor is writing very fast.",
        options: [
          { text: "Abandon the plan and put on a movie", correct: false, face: "unimpressed",
            reaction: "Your supervisor writes \"gave up\" and underlines it. Twice." },
          { text: "Stay calm, pause the class, reset expectations and adapt the activity", correct: true, face: "happy",
            reaction: "Calm under pressure. That's the bit they'll remember." },
          { text: "Loudly announce: \"This class is usually MUCH better behaved!\"", correct: false, face: "shocked",
            reaction: "The class heard that. The class will remember that." }
        ],
        why: "Supervisors aren't looking for a perfect lesson. They're looking at how you respond when things don't go to plan."
      },
      {
        type: "choice",
        speaker: "supervisor",
        title: "The Three-Way Debrief",
        prompt: "\"I noticed students were off-task during the group work.\"",
        options: [
          { text: "\"Well, my mentor said it was fine...\"", correct: false, face: "shocked",
            reaction: "Throwing your mentor under the bus. In front of your mentor. Ambitious." },
          { text: "\"I noticed that too. I think my instructions weren't clear enough. What would you suggest?\"", correct: true, face: "happy",
            reaction: "Reflective, honest, solution-focused. Your supervisor is quietly writing \"excellent\"." },
          { text: "Argue every point for 40 minutes", correct: false, face: "unimpressed",
            reaction: "You won the argument. Your supervisor got a parking fine. Nobody is happy." }
        ],
        why: "Debriefs are about reflection. Own what happened, show what you noticed and ask for ideas."
      },
      {
        type: "choice",
        speaker: "you",
        title: "When It's Going Wrong",
        prompt: "It's Week 2. Things aren't great with your mentor and you're worried you might fail. What do you do?",
        draft: true,
        options: [
          { text: "Say nothing and hope it sorts itself out", correct: false, face: "unimpressed",
            reaction: "Hope is not a strategy. By Week 5 it's much harder to fix." },
          { text: "Contact your university supervisor or placement team early to talk it through", correct: true, face: "happy",
            reaction: "Early, professional, through the right channel. Now there's time to fix it." },
          { text: "Post a vague, dramatic TikTok about \"toxic workplaces\"", correct: false, face: "horrified",
            reaction: "Your mentor's niece follows you. Of course she does." }
        ],
        why: "Your university can only help if they know. Raise concerns early, professionally and through the right people."
      }
    ]
  },

  /* ------------------------------------------------------------- */
  {
    id: "after",
    title: "After Prac",
    subtitle: "Finish strong",
    icon: "trophy",
    levels: [
      {
        type: "sort",
        title: "Before You Walk Out the Door",
        prompt: "Last day! Sort these into the right pile.",
        bins: [
          { id: "yes", label: "Do it" },
          { id: "no",  label: "Don't you dare" }
        ],
        items: [
          { text: "Return your lanyard, keys and anything you borrowed", bin: "yes",
            reaction: "The office has been looking for that key since Week 1." },
          { text: "Check your final report is completed and signed", bin: "yes", draft: true,
            reaction: "No report, no pass. Chasing a signature in the holidays is miserable." },
          { text: "Thank your mentor and the office staff", bin: "yes",
            reaction: "The office staff ran the school while you were there. Say thanks." },
          { text: "Make sure no student information is stored on your personal devices", bin: "yes",
            reaction: "Student information belongs to the school, not your camera roll." },
          { text: "Take the class laminator as a souvenir", bin: "no",
            reaction: "Laminators are sacred. You will be hunted." },
          { text: "Add your students on social media now that prac's \"over\"", bin: "no",
            reaction: "Boundaries don't expire at 3:15 on the last day." },
          { text: "Leave without saying goodbye", bin: "no",
            reaction: "Teaching is a small world. That school might be hiring next year." }
        ],
        why: "How you finish is what people remember. Tie up loose ends, protect student privacy and leave on good terms."
      },
      {
        type: "choice",
        speaker: "mentor",
        title: "The Thank-You",
        prompt: "Your mentor gave up a lot of time for you. How do you say thanks?",
        options: [
          { text: "Nothing. It's their job, right?", correct: false, face: "unimpressed",
            reaction: "Mentoring is extra work on top of a full teaching load. Also, they might be your referee one day." },
          { text: "A card or note mentioning something specific you learned from them", correct: true, face: "happy",
            reaction: "Your mentor has stuck it on the fridge. Actual tears were shed." },
          { text: "A 2am text: \"thx 4 everything xoxo\"", correct: false, face: "shocked",
            reaction: "It's 2am. Their phone buzzed. Their partner has questions." }
        ],
        why: "A specific, sincere thank-you is professional and builds relationships that can lead to references and jobs."
      },
      {
        type: "choice",
        speaker: "you",
        title: "Reflect and Record",
        prompt: "Prac's done. What now?",
        options: [
          { text: "Delete everything. Never think about prac again.", correct: false, face: "shocked",
            reaction: "Future you, writing a job application, is screaming." },
          { text: "Gather your evidence and reflect against the Australian Professional Standards for Teachers", correct: true, face: "happy",
            reaction: "Future you, writing a job application, says thank you." },
          { text: "Copy a mate's reflection and change the names", correct: false, face: "horrified",
            reaction: "Academic integrity has entered the chat." }
        ],
        why: "Prac evidence feeds straight into your portfolio and job applications. Reflect while it's fresh."
      }
    ]
  }
];

/* Certificate: what students confirm they know. */
const CERT_POINTS = [
  "Neat clothes and closed-in shoes. Always. (No stilettos.)",
  "Sign in at the front office, every single day.",
  "Personal socials stay private. Never connect with students.",
  "Sick? Tell the school and the uni, in the right order.",
  "Feedback is a gift, even the awkward kind."
];

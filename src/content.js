/* =====================================================================
   PRAC READY: GAME CONTENT
   Edit the text in this block to change the game. No other code needs
   to change. Procedures follow the Curtin Professional Experience
   Handbook, BEd Primary, 2026 (v4).
   ===================================================================== */

const CONFIG = {
  title: "Prac Ready!",
  tagline: "A completely serious guide to not embarrassing yourself on placement.",
  university: "Curtin",
  showDraftTags: false,         // set to true to flag any item marked draft: true
  // Shared with checker.html. Change both together if you change it.
  verifySecret: "prac-ready-2026-sims"
};

const PEOPLE = {
  mentor:     { name: "Jordan",     role: "your mentor teacher" },
  supervisor: { name: "Dr Alex",    role: "your university supervisor" },
  student:    { name: "Tayla",      role: "a Year 4 student" },
  principal:  { name: "Ms Okafor",  role: "the principal" },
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
        title: "Where Can My Prac Be?",
        prompt: "Before placements are allocated, students make all sorts of requests. Which are reasonable, and which aren't happening?",
        bins: [
          { id: "yes", label: "Reasonable request" },
          { id: "no",  label: "Not happening" }
        ],
        items: [
          { text: "Going back to the same school and class for PE2 that you had for PE1", bin: "yes",
            reaction: "That's the usual plan. You're even encouraged to visit and volunteer between the two." },
          { text: "A school where a relative works, applied for through a special permission application", bin: "yes",
            reaction: "Possible, but only with approval from the Professional Experience Team. Never just arrange it yourself." },
          { text: "Part-time (at least 3 days a week) for exceptional circumstances, with supporting documents", bin: "yes",
            reaction: "Considered case by case, with evidence. It's an exception, not a preference." },
          { text: "Extra pre-visit days before your internship", bin: "yes",
            reaction: "Two are compulsory, five are encouraged. Your mentor will love you for it." },
          { text: "Only Tuesdays to Thursdays, because Fridays are for brunch", bin: "no",
            reaction: "Placements are full-time blocks. Brunch is not an exceptional circumstance." },
          { text: "Doing your placement in the school holidays when it's quieter", bin: "no",
            reaction: "It's quieter because there are no students. That's a bit of a problem for teaching." },
          { text: "Starting two weeks late because of a music festival", bin: "no",
            reaction: "Placement dates come from the Professional Experience calendar. The festival will go on without you." },
          { text: "Doing PE3 before PE2 so you finish sooner", bin: "no",
            reaction: "The PE units must be done in order. Each one builds on the last." }
        ],
        why: "Placements run as full-time blocks on Curtin's placement calendar, in order. Part-time placements and schools where you have existing connections need approval first."
      },
      {
        type: "sort",
        title: "The Pre-Prac Checklist",
        prompt: "Drag each card into the right pile. Some of these are essential. Some are a cry for help.",
        bins: [
          { id: "yes", label: "Sorted before Day 1" },
          { id: "no",  label: "Absolutely not" }
        ],
        items: [
          { text: "Department of Education Nationally Coordinated Criminal History Check (NCCHC)", bin: "yes",
            reaction: "No NCCHC, no placement in WA. It would be the shortest prac in history. About four minutes." },
          { text: "A current Working with Children Check", bin: "yes",
            reaction: "Required before you set foot in a WA classroom, and it lives in your teaching file." },
          { text: "Your Sonia onboarding form, including the Code of Conduct and confidentiality", bin: "yes",
            reaction: "Sonia opens around the start of the study period. Do it as soon as it does, not the night before." },
          { text: "Read the Professional Experience Handbook, including how you're assessed", bin: "yes",
            reaction: "The handbook answers 90% of the questions you're about to email your mentor at midnight." },
          { text: "Contacted the school before your placement starts", bin: "yes",
            reaction: "Your mentor would like to know you exist before you appear in their classroom." },
          { text: "Set up your teaching file and resource file", bin: "yes",
            reaction: "Your mentor and supervisor will ask to see them. \"It's on my other laptop\" is not a file." },
          { text: "Quietly arranged your placement at your aunt's school", bin: "no",
            reaction: "Placements where you have family, have worked or have existing relationships need special approval from the Professional Experience Team." },
          { text: "Picked up paid relief shifts at your placement school", bin: "no",
            reaction: "You can't do casual or relief work at your school during placement unless Curtin agrees. Duty of care stays with your mentor." },
          { text: "Booked a long weekend in Bali for Week 2", bin: "no",
            reaction: "You have to attend every placement day. Your tan will be magnificent. Your attendance record will not." },
          { text: "Followed your future students on TikTok, for research", bin: "no",
            reaction: "That's not research. That's a meeting with the principal." }
        ],
        why: "In WA you need your NCCHC, a Working with Children Check and your Sonia onboarding form before you can start. Then read the handbook, contact the school and get your teaching file ready."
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
          { text: "Sent at 4:30pm on a weekday: \"Dear Jordan, I'm a Curtin pre-service teacher placed in your class from 3 March. Is there anything I can read or prepare before I start?\"",
            correct: true, face: "happy",
            reaction: "Professional, clear, sent at a civilised hour, and you used their actual name. Your mentor is already warming to you." },
          { text: "Sent at 2:47am on Sunday: \"hi who is my mentor? where is the school? what is a lesson plan?\"",
            correct: false, face: "horrified",
            reaction: "Bold to email at 2:47am on a Sunday. Bolder to ask what a lesson plan is." }
        ],
        why: "Your first email sets your reputation before you walk in. Use their name, say who you are and when you start, offer to prepare, and email before 6pm on weekdays."
      },
      {
        type: "sort",
        title: "Getting Ready",
        prompt: "It's 6:30am on Day 1. Sort your morning routine.",
        bins: [
          { id: "yes", label: "Do it" },
          { id: "no",  label: "Please don't" }
        ],
        items: [
          { text: "Shower", bin: "yes",
            reaction: "You'll be leaning over desks all day. Twenty-six noses are counting on you." },
          { text: "Deodorant", bin: "yes",
            reaction: "Classrooms get hot. Deodorant is a kindness to everyone in a two-metre radius." },
          { text: "Brush your teeth", bin: "yes",
            reaction: "You'll be talking to small humans up close. They will tell you if your breath is bad. Loudly." },
          { text: "Clean clothes", bin: "yes",
            reaction: "Clean, ironed-ish and not slept in. Your mentor notices. So do eight-year-olds." },
          { text: "Hair neat and nails clean", bin: "yes",
            reaction: "You're handing out worksheets and pointing at books all day. Hands get looked at." },
          { text: "The sniff test on yesterday's shirt: \"It's fine\"", bin: "no",
            reaction: "It is not fine. By recess, a Year 3 had asked what that smell was." },
          { text: "Half a can of body spray instead of a shower", bin: "no",
            reaction: "The whole corridor now smells like a nightclub bathroom. Two students have asthma." },
          { text: "Straight from the gym to school, no shower", bin: "no",
            reaction: "Your leg day was a success. Your first impression was not." },
          { text: "Garlic prawns and a cigarette for breakfast", bin: "no",
            reaction: "Your mentor took one step back. Then another. Smoking is banned on school grounds anyway." }
        ],
        why: "Personal presentation is assessed on every placement. You're working up close with students and staff all day, so wash, wear clean clothes and go easy on strong scents."
      },
      {
        type: "dressup",
        title: "Dress for Success (Not the Beach)",
        prompt: "Drag clothes onto yourself, or tap them. More than one outfit works. Some very much don't.",
        why: "Curtin's dress code is professional: conservative, respectful and in line with your school's own guidelines. Closed-in shoes keep you safe. Hats are for outside, not class."
      },
      {
        type: "choice",
        speaker: "mentor",
        title: "Day 1 Arrival",
        prompt: "\"School starts at 8:45. See you tomorrow!\" When do you rock up?",
        options: [
          { text: "8:44, sprinting, eating toast", correct: false, face: "unimpressed",
            reaction: "You arrive in a cloud of crumbs as the bell rings. Your mentor has already started the lesson. Without you." },
          { text: "By 8:15 at the latest: at least 30 minutes before school starts, unless your mentor sets another time", correct: true, face: "happy",
            reaction: "Early, calm, organised. Your mentor briefly wonders if you're a real teacher." },
          { text: "10:30. You're not really a morning person.", correct: false, face: "horrified",
            reaction: "The office has rung your university. Twice." }
        ],
        why: "The handbook says arrive at least 30 minutes before school starts (or at a time your mentor sets) and stay for the full school day, including staff meetings."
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
            reaction: "Forty minutes later you've found the cleaner's cupboard and a very confused Year 6." },
          { text: "The front office, to sign in and get your visitor lanyard", correct: true, face: "happy",
            reaction: "Signed in, lanyard on, accounted for. If there's a fire drill, they know you exist." },
          { text: "The staffroom couch. Grab a coffee, feel the vibe.", correct: false, face: "unimpressed",
            reaction: "You're in Deb's chair. Nobody sits in Deb's chair." }
        ],
        why: "Schools must know who's on site for child safety and emergencies. Sign in every day, do the site induction and learn the school's health and safety policies."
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
        type: "choice",
        speaker: "mentor",
        title: "Lesson Plan Deadline",
        prompt: "\"You're teaching maths at 9am on Monday. When will I see the plan?\"",
        options: [
          { text: "\"By 9am Friday.\"", correct: true, face: "happy",
            reaction: "At least 24 hours ahead, and not on the weekend. Your mentor actually has time to give you feedback." },
          { text: "\"Sunday, 11pm. That's still before Monday!\"", correct: false, face: "unimpressed",
            reaction: "That's 10 hours' notice, on a weekend, at night. Your mentor can stop you teaching a lesson they haven't seen in time." },
          { text: "\"I'll hand it to you at 8:55. It'll still be warm from the printer.\"", correct: false, face: "horrified",
            reaction: "Your mentor has decided they'll be teaching maths on Monday. You'll be watching." }
        ],
        why: "Plans go to your mentor at least 24 hours before you teach, so a Monday 9am lesson is due by 9am Friday. Email before 6pm and avoid weekends."
      },
      {
        type: "sort",
        title: "Can My Mentor Ask Me To...?",
        prompt: "Your mentor asks you to do a few things. Which are fair enough, and which are not your job?",
        bins: [
          { id: "yes", label: "Fair enough" },
          { id: "no",  label: "Not your job" }
        ],
        items: [
          { text: "Do the photocopying for tomorrow's lesson", bin: "yes",
            reaction: "Welcome to teaching. The photocopier will become your closest colleague." },
          { text: "Spend a session observing another teacher's class", bin: "yes",
            reaction: "Watching other teachers is one of the best ways to build your toolkit." },
          { text: "Run the attendance roll to the office during class", bin: "yes",
            reaction: "Your mentor stays with the class, you learn where everything is. Everyone wins." },
          { text: "Help set up for the sports carnival", bin: "yes",
            reaction: "Being part of the whole school is part of the job, and part of your assessment." },
          { text: "Run a small group activity while your mentor teaches the rest of the class", bin: "yes",
            reaction: "Small groups are where you build your teaching confidence, with your mentor right there in the room." },
          { text: "Prepare resources and set up the room for a lesson", bin: "yes",
            reaction: "Constructive, experience-building and very teacher-ish." },
          { text: "Wash their car in the staff car park", bin: "no",
            reaction: "It's very shiny. It's also nothing to do with teaching." },
          { text: "Pick up their kids from school on your way home", bin: "no",
            reaction: "Placement is about learning to teach, not covering your mentor's personal life." },
          { text: "Write the whole class's report cards on your own", bin: "no",
            reaction: "Helping with reporting under guidance is fine. Doing their reports for them is not." }
        ],
        why: "Mentors can ask you to do anything constructive that builds your experience as a teacher. They can't use you for personal errands or hand you work that's really theirs. If you're unsure, talk to your supervisor."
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
          { text: "Learning and using students' names", bin: "yes",
            reaction: "It's literally on your assessment rubric. Also, \"Hey, you in the blue\" doesn't build relationships." },
          { text: "Going to the after-school staff meeting", bin: "yes",
            reaction: "A full school day includes staff meetings and professional learning. Bonus: biscuits." },
          { text: "Phone away during class", bin: "yes",
            reaction: "Students notice when you're on your phone. So does your mentor. So does your report." },
          { text: "Posting a class photo captioned \"my little angels 😇\"", bin: "no",
            reaction: "Photos of students online can breach privacy and consent rules. Those angels have parents." },
          { text: "Earbuds in on yard duty", bin: "no",
            reaction: "Yard duty means watching and listening. A fight broke out during your podcast." },
          { text: "Giving students your personal mobile number", bin: "no",
            reaction: "Professional boundaries matter. All contact goes through school channels." },
          { text: "Leaving at 2:30 on Friday because you've \"done your lessons\"", bin: "no",
            reaction: "You're there for the full school day, every day. Your mentor noticed. So did the principal, from the car park." }
        ],
        why: "Your assessment covers punctuality, presentation, initiative, respect for the school and joining in with duties beyond teaching."
      },
      {
        type: "choice",
        speaker: "student",
        title: "The Follow Request",
        prompt: "\"What's your Insta? Can I follow you?\"",
        options: [
          { text: "\"Sure! It's @partyanimal_2003\"", correct: false, face: "shocked",
            reaction: "By lunchtime, Year 4 has seen your schoolies photos. All of them." },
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
        options: [
          { text: "\"Sure!\" and run the class completely solo", correct: false, face: "unimpressed",
            reaction: "Pre-service teachers can't be left alone with students. If something goes wrong, guess who's explaining it." },
          { text: "Politely explain you're not allowed to be left alone with students, and ask if another teacher can stay", correct: true, face: "happy",
            reaction: "Polite, clear, and covered. Your mentor sorts it out in under a minute." },
          { text: "Lock the door and put on a movie", correct: false, face: "horrified",
            reaction: "Twenty-five Year 5s have strong opinions about which movie. A riot has begun." }
        ],
        why: "Your mentor keeps duty of care at all times and must be with you whenever students are present. You can't take that on, even for twenty minutes."
      },
      {
        type: "choice",
        speaker: "mentor",
        title: "Ouch",
        prompt: "You trip over a schoolbag and twist your ankle in class. It's swelling.",
        options: [
          { text: "Walk it off and tell no one", correct: false, face: "unimpressed",
            reaction: "It's twice the size by lunch, and there's no record it happened at school." },
          { text: "Tell the school and Curtin as soon as possible, and log it in RISE", correct: true, face: "happy",
            reaction: "Reported, recorded, sorted. Also, ice." },
          { text: "Film the swelling for TikTok first", correct: false, face: "horrified",
            reaction: "Four Year 4s are in the background. The privacy officer would like a word." }
        ],
        why: "Any accident on placement is reported to the school and the Professional Experience Team as soon as possible, and logged in Curtin's RISE system."
      },
      {
        type: "sequence",
        title: "Sick Day Protocol",
        prompt: "You wake up feeling terrible. Drag the steps into the right order (or use the arrows).",
        steps: [
          "Before 8:00am, tell your mentor, the Principal or Placement Coordinator, and the Curtin Professional Experience Team",
          "Arrange your make-up days with your mentor (straight after the placement ends)",
          "Complete the Pre-Service Teacher Absentee Form in Sonia",
          "Upload a medical certificate (needed if you're away more than 2 days)"
        ],
        failReactions: [
          "Your mentor found out you were sick from a Year 6 student who saw your Instagram story.",
          "You texted at 9:15. Twenty-six Year 4s watched the door for 45 minutes.",
          "Curtin thinks you've vanished. A search party is being organised. It's mostly paperwork."
        ],
        successReaction: "Textbook. The school knew, Curtin knew, the day's being made up and Sonia is happy. Now go back to bed.",
        why: "Every missed day is made up straight after the placement (public holidays and school PD days don't count). The 8am deadline applies to the school and Curtin: Professional.Experience@curtin.edu.au."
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
        why: "Taking feedback positively and acting on it is assessed directly (Standards 6.3 and 7.1)."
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
        type: "sort",
        title: "What's Being Assessed?",
        prompt: "Your mentor and supervisor fill in an assessment form on you. What's actually on it?",
        bins: [
          { id: "yes", label: "On the form" },
          { id: "no",  label: "Not on the form" }
        ],
        items: [
          { text: "Punctuality", bin: "yes", reaction: "Every late arrival gets noticed, and it goes on the form." },
          { text: "Personal presentation", bin: "yes", reaction: "That's why the shower and the closed-in shoes mattered." },
          { text: "Initiative", bin: "yes", reaction: "Don't wait to be told. Offer to help, ask what's next." },
          { text: "Respect for the school's vision, values and approaches", bin: "yes", reaction: "You're a guest in their school. Teach their way." },
          { text: "Plans to your mentor at least 24 hours before the lesson", bin: "yes", reaction: "It's literally its own line on the form." },
          { text: "Reflective practice", bin: "yes", reaction: "Thinking about what worked, what didn't and what you'll change." },
          { text: "Joining in with duties beyond teaching", bin: "yes", reaction: "Yard duty, staff meetings, the sports carnival: it all counts." },
          { text: "Your teaching against the AITSL Graduate Teacher Standards: knowing your students, content, planning, safe classrooms, assessment and professional engagement", bin: "yes",
            reaction: "This is the big one. Every Standard is rated Competent or Not Yet Competent, with a comment from your mentor and supervisor." },
          { text: "How many coffees you buy your mentor", bin: "no", reaction: "Lovely gesture. Zero marks." },
          { text: "How expensive your shoes are", bin: "no", reaction: "Closed-in and tidy is all that matters. Nobody's checking the label." },
          { text: "How many students follow you on TikTok", bin: "no", reaction: "Hopefully none. That's a different conversation entirely." }
        ],
        why: "Each professionalism aspect is rated Above Satisfactory, Satisfactory, Insufficient Opportunity or Unsatisfactory, and each Graduate Teacher Standard is rated Competent or Not Yet Competent."
      },
      {
        type: "choice",
        speaker: "you",
        title: "Who Books the Visit?",
        prompt: "You've been given a university supervisor. Who organises when they come to watch you teach?",
        options: [
          { text: "The day before you'd like them to come", correct: false, face: "shocked",
            reaction: "Supervisors look after lots of students across lots of schools. Their diary filled up in Week 1." },
          { text: "On Day 1: email them your teaching timetable and the lessons you'd like observed, then keep in touch", correct: true, face: "happy",
            reaction: "Organised and proactive. Your supervisor has already decided they like you." },
          { text: "Nobody. They'll just turn up.", correct: false, face: "unimpressed",
            reaction: "They're waiting for your email. You're waiting for their visit. It's now Week 3." },
          { text: "Your mentor will sort it out", correct: false, face: "unimpressed",
            reaction: "Your mentor is teaching 26 kids. It's your job." }
        ],
        why: "Organising supervision visits is your responsibility. Contact your supervisor on Day 1 with your timetable and preferred lessons, and stay in touch for the whole placement."
      },
      {
        type: "sort",
        title: "Pack Your Teaching File",
        prompt: "Your supervisor wants to see your teaching file. What belongs in it?",
        bins: [
          { id: "yes", label: "In the file" },
          { id: "no",  label: "Definitely not" }
        ],
        items: [
          { text: "Your clearances", bin: "yes", reaction: "Clearances live in your teaching file." },
          { text: "Curtin Code of Conduct and insurance forms", bin: "yes", reaction: "Required in every teaching file." },
          { text: "Lesson plans in date order, with learning area, group and date", bin: "yes", reaction: "Indexed, in order, prepared two or three days ahead." },
          { text: "Assessment records", bin: "yes", reaction: "Evidence of what students learned, not just what you taught." },
          { text: "Your reflections plus mentor and supervisor feedback", bin: "yes", reaction: "This is where your growth shows." },
          { text: "Photos of students from your personal phone", bin: "no", reaction: "Student images don't belong on your phone, let alone in a file." },
          { text: "Your half-finished uni assignment", bin: "no", reaction: "Your supervisor wanted lesson plans, not your essay on Vygotsky." },
          { text: "A list of which kids are \"annoying\"", bin: "no", reaction: "That's not an assessment record. That's a complaint waiting to happen." }
        ],
        why: "Your teaching file must always be up to date and ready for your mentor, the principal or your supervisor to look at."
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
        title: "The Debrief",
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
        prompt: "It's Week 2. Things aren't great with your mentor and you're worried. What do you do?",
        options: [
          { text: "Say nothing and hope it sorts itself out", correct: false, face: "unimpressed",
            reaction: "Hope is not a strategy. By Week 4 it's much harder to fix." },
          { text: "Talk to your university supervisor early. If it can't be sorted, it goes to your Unit Coordinator.", correct: true, face: "happy",
            reaction: "Early, professional, through the right channel. Now there's time to fix it." },
          { text: "Post a vague, dramatic TikTok about \"toxic workplaces\"", correct: false, face: "horrified",
            reaction: "Your mentor's niece follows you. Of course she does." }
        ],
        why: "Raise concerns with your supervisor first. The school leadership team and your Unit Coordinator can help too, and Curtin's RISE system takes formal reports."
      },
      {
        type: "choice",
        speaker: "supervisor",
        title: "\"At Risk\"",
        prompt: "\"We're going to put you on an At Risk plan.\"",
        options: [
          { text: "Panic. That means you've failed.", correct: false, face: "shocked",
            reaction: "It doesn't. At Risk is a support process, not a fail. Breathe." },
          { text: "Withdraw from the placement before they can fail you", correct: false, face: "horrified",
            reaction: "Withdrawing counts as self-termination: an automatic fail, and you re-enrol later." },
          { text: "Agree the specific things to improve, sign the At Risk form and work on them over the next 5 days", correct: true, face: "happy",
            reaction: "That's the whole point of the process. Plenty of people pass after an At Risk." }
        ],
        why: "At Risk gives you a written plan and usually 5 days to show improvement. Afterwards you meet again: you continue, the period is extended, or it's a fail."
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
          { text: "Talk through your final assessment with your mentor and write your self-reflection in Sonia", bin: "yes",
            reaction: "The self-reflection is part of the mentor's assessment form. No reflection, no finished report." },
          { text: "Acknowledge your mentor and supervisor reports in Sonia", bin: "yes",
            reaction: "Clicking \"read\" takes four seconds. Chasing it in the holidays takes four weeks." },
          { text: "Return your lanyard, keys and anything you borrowed", bin: "yes",
            reaction: "The office has been looking for that key since Week 1." },
          { text: "Thank your mentor and the office staff", bin: "yes",
            reaction: "The office staff ran the school while you were there. Say thanks." },
          { text: "Make sure no student information is on your personal devices", bin: "yes",
            reaction: "Student information belongs to the school, not your camera roll." },
          { text: "Take the class laminator as a souvenir", bin: "no",
            reaction: "Laminators are sacred. You will be hunted." },
          { text: "Add your students on social media now that prac's \"over\"", bin: "no",
            reaction: "Boundaries don't expire at 3:15 on the last day." },
          { text: "Leave without saying goodbye", bin: "no",
            reaction: "Teaching is a small world. That school might be hiring next year." }
        ],
        why: "How you finish is what people remember. Close the loop in Sonia, protect student privacy and leave on good terms."
      },
      {
        type: "choice",
        speaker: "mentor",
        title: "So, What Did I Get?",
        prompt: "It's your internship. You'd really like to know your mark out of 10.",
        options: [
          { text: "Ask your mentor straight out what mark they gave you", correct: false, face: "unimpressed",
            reaction: "Mentors are asked not to share individual marks. The final grade is confirmed by a Board of Examiners." },
          { text: "Offer your mentor a Tim Tam for each extra mark", correct: false, face: "shocked",
            reaction: "Generous, but it's bribery. Delicious bribery, but bribery." },
          { text: "Ask what you did well and what to work on next", correct: true, face: "happy",
            reaction: "That's the feedback that actually helps you get a job." }
        ],
        why: "Your mentor and supervisor marks are averaged and confirmed by Curtin. Focus the conversation on your strengths and next steps."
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
          { text: "Keep your teaching and resource files, and reflect against the Graduate Teacher Standards", correct: true, face: "happy",
            reaction: "Future you, writing a job application, says thank you." },
          { text: "Copy a mate's reflection and change the names", correct: false, face: "horrified",
            reaction: "Academic integrity has entered the chat." }
        ],
        why: "Every placement builds evidence against the Australian Professional Standards for Teachers. Reflect while it's fresh."
      }
    ]
  }
];

/* Certificate: what students confirm they know. */
const CERT_POINTS = [
  "Showered, neat and conservative, closed-in shoes. (No stilettos.)",
  "Arrive at least 30 minutes before school starts.",
  "Lesson plans to my mentor at least 24 hours ahead.",
  "Sick? Tell the school and Curtin before 8am.",
  "Never alone with students. My mentor keeps duty of care.",
  "Personal socials stay private. Always."
];

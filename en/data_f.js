/* Byeoljitdang Type 120 — 20 facet definitions · strength-level interpretations
   MBTI_F: 5 per axis in order · n facet name / l·r names for each pole / ld·rd one-line description for each pole
   MBTI_ST: per axis [L side 4 levels, R side 4 levels] — level 0 boundary (50–59) 1 moderate (60–74) 2 clear (75–89) 3 strong (90%+) */
window.MBTI_F = [
  /* 0 · E·I */
  { n: "Social Energy", l: "Recharged by company", r: "Recharged in solitude",
    ld: "Being around people fills the tank", rd: "Time away from people fills the tank" },
  { n: "Thinking Out Loud", l: "Sort it out by talking", r: "Sort it out by mulling",
    ld: "Thoughts come together once spoken aloud", rd: "Thoughts come together in quiet mulling" },
  { n: "Recovery Style", l: "Unwind with people", r: "Unwind alone",
    ld: "The harder the day, the more they reach out to someone", rd: "The harder the day, the more they close the door and rest" },
  { n: "First Encounters", l: "Make the first move", r: "Wait to be approached",
    ld: "Starts the conversation even in an unfamiliar room", rd: "Reads the room from the side and waits" },
  { n: "Role in a Group", l: "Talk, lift the mood", r: "Listen and follow along",
    ld: "Leads the conversation and sets the mood", rd: "Listens closely, nods along, holds their place" },

  /* 1 · S·N */
  { n: "Taking In Information", l: "Concrete facts", r: "The big picture",
    ld: "Grabs the facts and details in front of them first", rd: "Grabs the overall picture and context first" },
  { n: "Approach to Problems", l: "Experience and testing", r: "Principles, new methods",
    ld: "Finds answers in what has been tried before", rd: "Starts from the principle and looks for a new way" },
  { n: "Eye on the Future", l: "Here and now", r: "Possibility and what's next",
    ld: "Sees today's concrete reality first", rd: "Sees the possibilities ahead first" },
  { n: "Texture of Talk", l: "Facts and events", r: "Meaning and metaphor",
    ld: "Says exactly what happened", rd: "Talks about what it meant" },
  { n: "Memory and Learning", l: "Repetition and practice", r: "Understanding and applying",
    ld: "Sticks only after repetition and hands-on practice", rd: "Sticks naturally once the principle makes sense" },

  /* 2 · T·F */
  { n: "Decision Yardstick", l: "Logic and trade-offs", r: "People and feelings",
    ld: "Adds up the gain, the loss, and the principle, then decides", rd: "Weighs how it will land on the people involved" },
  { n: "Handling Conflict", l: "Cause, who's right", r: "Feelings, making peace",
    ld: "Works out who is right and wrong first", rd: "Tends the hurt feelings first" },
  { n: "Giving Feedback", l: "Straight facts", r: "With care for feelings",
    ld: "Says it as it is, even if it stings", rd: "Trims the same message so it doesn't bruise" },
  { n: "Processing Emotion", l: "A step back", r: "Feel it with them",
    ld: "Steps back to look at the situation", rd: "Gets swept along in the other person's feelings" },
  { n: "Fairness and Care", l: "One rule for everyone", r: "Weigh circumstances",
    ld: "Applies the same standard to everybody", rd: "Judges with each person's circumstances in mind" },

  /* 3 · J·P */
  { n: "Plans and Schedules", l: "Map it out, keep to it", r: "Move as it comes",
    ld: "Needs a frame in place to feel at ease", rd: "Prefers to decide as things come up" },
  { n: "Deadline Rhythm", l: "Finish early", r: "Sprint at the deadline",
    ld: "Finishing ahead is what settles them", rd: "The fire only lights up when the deadline is close" },
  { n: "Order and Space", l: "A place for everything", r: "Whatever's comfortable",
    ld: "The head only clears when the space is tidy", rd: "If they can find it, that's enough" },
  { n: "Handling Change", l: "Stick to the plan", r: "A change is a nice surprise",
    ld: "A wobbling plan makes them uneasy", rd: "An unplanned turn is oddly exciting" },
  { n: "How They Close Things", l: "Decide and be done", r: "Keep options open",
    ld: "Needs it decided and nailed down to move on", rd: "Keeps the options open and watches a little longer" }
];

window.MBTI_ST = [
  { /* E·I */
    L: [
      "Less an extrovert than a border-dweller who moves between both sides. Time with people lifts the mood, but by the end of the day a stretch alone is needed or something feels untethered. Out and back in, depending on the day's energy.",
      "Outgoing enough to start conversations and lead a room when it's needed, then quietly conserving energy when a stretch drags on. Half of them loves people, half of them wants to be left alone — and both halves are real.",
      "Clearly draws energy from people. After a gathering they come home with more in the tank, not less, and too long alone makes thinking go dull. Talking is how thoughts sort themselves out, and people keep finding their way over.",
      "People are the fuel. Long stretches alone send thinking in circles and make them restless. If no plans exist they create them, and even after a gathering something is left wanting. The one caution: when rest is forgotten, people themselves turn into the work."
    ],
    R: [
      "Less an introvert than a border-dweller moving between outside and inside. They mingle well enough, then need a quiet stretch once home. It isn't that people are unwelcome — it's that staying beside them too long thins the charge.",
      "Time alone is what recharges them, though conversation picks up a little around people they're close to. They shine less in a wide circle than in a small one of familiar faces.",
      "Time alone is a clear need. Without one stretch of the day behind a closed door and in silence, they turn edgy. They prefer a few deep relationships to many shallow ones.",
      "Alone is the default setting. Crowded rooms drain the battery fast; closing the door at home is when breathing finally gets easy. They finish a thought in their head before saying it, and once they're close to someone the words start to flow. The one caution: when there's nowhere to be alone, the whole day falls apart."
    ]
  },
  { /* S·N */
    L: [
      "A border-dweller between fact and possibility. When someone explains, they want the example — but now and then they picture what lies behind it. Half realism, half imagination.",
      "Facts and experience are easier to hold on to, yet they try not to lose the larger context. Feet on the ground, head lifted now and then to look ahead.",
      "Concrete facts and experience are the clear yardstick. Speech is short and exact, and without an example or a number it's hard to believe. They rarely stray far from a proven path, so mistakes are few.",
      "What's in front of them is everything. It's what they have seen and lived, not speculation, and what they know they report down to the detail. Unmatched for accuracy on familiar ground — though new and sudden changes can use a little explaining first."
    ],
    R: [
      "A border-dweller between reality and possibility. They want the example, yet now and then they step back and wonder what it all means.",
      "The big picture and what could be connect more easily, though they still make sure to land on something usable. They speak in ideals, while keeping one foot on what's actually doable.",
      "The big picture and possibility are the clear yardstick. Context arrives before detail, and without a 'why are we doing this' the hands won't move. Thinking in metaphors and connections comes naturally.",
      "Possibility is reality. Meaning and what lies ahead show up before the facts on the table, and speech leaps three steps at once. Ideas overflow — someone else usually needs to handle the landing."
    ]
  },
  { /* T·F */
    L: [
      "A border-dweller between logic and the heart. Even a true point can make them pause if it looks like it might bruise someone.",
      "Judgment mostly leans on logic and principle, but when they see where the other person might get hurt, the wording changes. They dislike coming across as cold.",
      "Logic and principle are the clear yardstick. They're good at setting feelings aside to see clearly, and call a wrong thing wrong. Warmth comes through getting the work done precisely, more than through words.",
      "Only principle and efficiency count. Right and wrong are clear-cut, and vague talk wears thin fast. Once convinced something is right, they push it all the way. The one caution: before delivering the answer, listen one more time to what the other person actually wants — that's what keeps relationships lasting."
    ],
    R: [
      "A border-dweller between logic and the heart. Principle matters, yet who might get hurt in that spot is not something they can walk past.",
      "Judgment leans toward people and feelings, though they know how to be firm when the moment calls for it. Warm-hearted, but not indiscriminately so.",
      "People and feelings are the clear yardstick. Before a decision, 'how will everyone feel about this' comes first, and even a single turn of phrase gets attention. Their empathy is strong, so people keep leaning on them.",
      "People and emotions are everything. Other people's moods land as if they were their own, and in front of someone crying they lose the words. Saying no is hard, so they end up carrying too much. Learning that heart and responsibility are different things makes relationships far easier."
    ]
  },
  { /* J·P */
    L: [
      "A border-dweller between plan and impulse. A frame is welcome, but the day's mood can shift it flexibly.",
      "Planning and order come first, yet when a variable shows up they readjust inside it. They like doing things ahead of time without being rigid about it.",
      "Plans and finishing are the clear yardstick. To-dos get written down and crossed off one by one, and appointments need to be set ahead to feel at ease. It can look uptight from outside, but inside that frame they're steadiest.",
      "It has to run as planned. A shaking plan undoes the day, and unfinished business keeps them awake. This drive gets things done faster than most — just keep a door open now and then so an unplanned bit of joy doesn't get missed."
    ],
    R: [
      "A border-dweller between impulse and plan. Fixed plans feel a little stifling; going purely on a whim feels a little off. Both sides fall short in small ways.",
      "Moving with the moment is more comfortable, yet they try not to miss an appointment that matters. Free, but not completely adrift.",
      "Spontaneity and flexibility are the clear yardstick. Deciding in the moment suits them better than fixing things in advance, and focus climbs as the deadline nears. They're most at ease with options left open.",
      "Live as it flows. A schedule never gets touched, and the eyes only snap open when the deadline is right there. Rigid routines make them gasp for air, yet any curveball gets met with a grin. One thing — handling the cleanup after the deadline — can triple their reputation for reliability."
    ]
  }
];

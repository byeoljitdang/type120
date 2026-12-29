/* Byeoljitdang Type 120 — question data (v3: 4 axes × 5 facets × 6 items = 120 items)
   t: question / optA·optB: one-line anchors for each end / a: axis (0=E·I, 1=S·N, 2=T·F, 3=J·P) / f: facet (0–4)
   d: +1 → A is the leading letter (E,S,T,J), -1 → B is the leading letter
   response v: 1 = very close to A … 3 = right in the middle … 5 = very close to B
   layout: 1–30 E·I / 31–60 S·N / 61–90 T·F / 91–120 J·P · 6 items per facet, 3:3 forward and reverse per facet
   axis total 30 items · an exact tie (90 points) is decided by the last answer that leaned → zero ties */
window.MBTI_Q = [

  /* ══ Energy direction · E·I (1–30) ══ */
  /* Facet 0 · Social energy — A(E) recharges around people / B(I) recharges alone */
  { t: "When the weekend comes with nothing on the calendar, I…", optA: "call someone — anyone — and make a plan", optB: "prefer not to see a soul and spend it alone", a: 0, f: 0, d: 1 },
  { t: "After a day at a crowded party or gathering, how do I feel?", optA: "buzzed — I come home talking even more", optB: "drained — I don't want to say a word", a: 0, f: 0, d: 1 },
  { t: "On a day I'm feeling good, I…", optA: "tell someone about the good news right away", optB: "savor the good mood quietly by myself", a: 0, f: 0, d: 1 },
  { t: "After a whole day without seeing anyone, I feel…", optA: "clear-headed — actually recharged", optB: "fine, but a little hollow somewhere", a: 0, f: 0, d: -1 },
  { t: "When there are people around me all the time, I…", optA: "want to be alone after an hour or so", optB: "focus better with people's voices in the background", a: 0, f: 0, d: -1 },
  { t: "On the evening of a hard day, I…", optA: "let out a sigh of relief once I'm home with the door shut", optB: "feel better after meeting someone and talking it out", a: 0, f: 0, d: -1 },
  /* Facet 1 · Thinking out loud — A(E) talks it out to sort it / B(I) mulls it over */
  { t: "When my head is crowded with thoughts, I…", optA: "sort it out by talking it through with someone", optB: "need quiet time alone to mull it over", a: 0, f: 1, d: 1 },
  { t: "Before making a decision, I…", optA: "ask the people around me and firm up my thinking", optB: "weigh it on my own rather than asking around", a: 0, f: 1, d: 1 },
  { t: "When an idea comes to me in a meeting…", optA: "I say it out loud as it comes", optB: "I polish it in my head before speaking", a: 0, f: 1, d: 1 },
  { t: "When an idea strikes, I…", optA: "organize the thought on my own first", optB: "grow the idea by explaining it to someone", a: 0, f: 1, d: -1 },
  { t: "When a phone call runs long, I…", optA: "want to hang up as soon as the point is made", optB: "keep chatting long after the point is made", a: 0, f: 1, d: -1 },
  { t: "In a class or a lecture, I…", optA: "take notes even when I have a question, and rarely raise my hand", optB: "raise my hand on the spot when something puzzles me", a: 0, f: 1, d: -1 },
  /* Facet 2 · Recovery style — A(E) unwinds beside people / B(I) unwinds in time alone */
  { t: "When stress piles up, I…", optA: "call up a friend and talk it out", optB: "shut myself in my room and see no one", a: 0, f: 2, d: 1 },
  { t: "On the day an exam or a big project is over, I…", optA: "meet up with someone to celebrate or chat", optB: "go straight home and rest properly", a: 0, f: 2, d: 1 },
  { t: "When my mood sinks, what lifts me is…", optA: "silly jokes shared with someone I like", optB: "time alone in a quiet room with nobody around", a: 0, f: 2, d: 1 },
  { t: "When a long holiday stretches ahead of me, I…", optA: "am happiest hanging out alone in an empty house", optB: "fill the calendar in advance with plans with friends", a: 0, f: 2, d: -1 },
  { t: "After a hard day, the first thing I do is…", optA: "put my phone down and make time when nobody can reach me", optB: "reach out to someone and pour out the day", a: 0, f: 2, d: -1 },
  { t: "On a trip, the kind of rest I want looks like…", optA: "a quiet place where I see nobody for a week", optB: "hanging out with local friends or travel companions the whole time", a: 0, f: 2, d: -1 },
  /* Facet 3 · First encounters — A(E) makes the first move / B(I) waits to be approached */
  { t: "When a stranger sits next to me at a place I've never been…", optA: "I'm the one who starts the conversation", optB: "I watch until they say something first", a: 0, f: 3, d: 1 },
  { t: "On my first day at a new club or group, I…", optA: "say hello to several people right away", optB: "stay quiet and take in the vibe first", a: 0, f: 3, d: 1 },
  { t: "When my order comes out wrong at a restaurant, I…", optA: "tell the staff right away and ask for a swap", optB: "eat it anyway, or wait for someone else to mention it", a: 0, f: 3, d: 1 },
  { t: "When I arrive at a party where I barely know anyone…", optA: "I find a spot by the wall and stay out of the way", optB: "I start talking to a few people the moment I walk in", a: 0, f: 3, d: -1 },
  { t: "At a gathering where I don't know anyone, I…", optA: "end up on my own until someone I know shows up", optB: "get talking with strangers in no time", a: 0, f: 3, d: -1 },
  { t: "On my first day at a new job, I…", optA: "smile and answer when someone speaks to me first", optB: "walk up first, ask their names, and say hello", a: 0, f: 3, d: -1 },
  /* Facet 4 · Role in a group — A(E) talks and lifts the mood / B(I) listens and follows along */
  { t: "At a drinking night with friends, I…", optA: "am usually the one talking and keeping the mood up", optB: "am usually the one listening and nodding along", a: 0, f: 4, d: 1 },
  { t: "In a group conversation, my share of the talking…", optA: "is usually the bigger part", optB: "is usually the smaller part", a: 0, f: 4, d: 1 },
  { t: "When silence falls over a group, I…", optA: "can't stand it and bring up a new topic first", optB: "let a little awkwardness pass on its own", a: 0, f: 4, d: 1 },
  { t: "When it's my turn to introduce myself to a group…", optA: "I say a quick line and pass the floor", optB: "I confidently talk about myself at length", a: 0, f: 4, d: -1 },
  { t: "When friends tell a story about me…", optA: "I listen quietly and add one line at the end", optB: "I jump in along the way and turn it into my own story", a: 0, f: 4, d: -1 },
  { t: "In a group chat, I…", optA: "often just quietly read what I missed", optB: "pick the conversation back up when it stalls", a: 0, f: 4, d: -1 },

  /* ══ Information gathering · S·N (31–60) ══ */
  /* Facet 0 · Taking in information — A(S) concrete facts / B(N) the big picture */
  { t: "When something new is explained to me, what catches first is…", optA: "a concrete example I can use right away", optB: "the overall picture and where it could lead", a: 1, f: 0, d: 1 },
  { t: "When I buy something, I…", optA: "compare the specs and reviews carefully", optB: "imagine how it will change my everyday life", a: 1, f: 0, d: 1 },
  { t: "When someone tells me a story, what I want to know first is…", optA: "what happened, when, and where", optB: "why they did it and what it meant underneath", a: 1, f: 0, d: 1 },
  { t: "When I read, what catches my eye first is…", optA: "what the writer is getting at and the point underneath", optB: "the facts, numbers, and dates on the page", a: 1, f: 0, d: -1 },
  { t: "What I remember most from a trip is…", optA: "the atmosphere and feel of the place", optB: "what I ate and where I went", a: 1, f: 0, d: -1 },
  { t: "When I come across a machine I've never seen, I…", optA: "first picture what the whole thing is for", optB: "start by reading the button order in the manual", a: 1, f: 0, d: -1 },
  /* Facet 1 · Approach to problems — A(S) experience and testing / B(N) principles and new methods */
  { t: "When things go sideways, I…", optA: "look up how a similar situation was handled before", optB: "start by digging into the root cause", a: 1, f: 1, d: 1 },
  { t: "When I have to do something similar again, I…", optA: "use the method that worked, as it was", optB: "want to try a new way this time", a: 1, f: 1, d: 1 },
  { t: "When I ask for advice, I…", optA: "want to hear a case that resembles mine", optB: "want an explanation that lays out the principle", a: 1, f: 1, d: 1 },
  { t: "When I learn something new, I…", optA: "need to understand the principle before my hands move", optB: "learn fastest by doing it until it's in my body", a: 1, f: 1, d: -1 },
  { t: "When a problem comes up, my first thought is…", optA: "why did this turn out this way?", optB: "how did I solve this last time?", a: 1, f: 1, d: -1 },
  { t: "When I look at a recipe, I…", optA: "wonder why the steps have to go in that order", optB: "like the ingredients and amounts spelled out exactly", a: 1, f: 1, d: -1 },
  /* Facet 2 · Eye on the future — A(S) here and now / B(N) possibility and what's next */
  { t: "Before the work in front of me right now, what catches my eye is…", optA: "the part I have to finish today", optB: "how far this could go later on", a: 1, f: 2, d: 1 },
  { t: "When I plan a trip, I…", optA: "check the actual routes and prices first", optB: "imagine the atmosphere I'll walk into first", a: 1, f: 2, d: 1 },
  { t: "When salary or terms come up, I…", optA: "compare what I make now against the actual benefits", optB: "picture where I'll be in five years if I take this", a: 1, f: 2, d: 1 },
  { t: "Does a day ever slip away entirely into your imagination?", optA: "Once I fall into imagining, a day goes by in a blink", optB: "It flies by while I do what's in front of me", a: 1, f: 2, d: -1 },
  { t: "When I hear about a new shop or business, I…", optA: "wonder if it'll do well and what fun might come of it", optB: "work out whether the area has demand and what the rent is", a: 1, f: 2, d: -1 },
  { t: "When I write down my day, I…", optA: "note what might happen and what I'd like to try", optB: "note what I actually did and got done", a: 1, f: 2, d: -1 },
  /* Facet 3 · Texture of talk — A(S) facts and events / B(N) meaning and metaphor */
  { t: "When chatting with a friend, the talk usually drifts to…", optA: "who did what and where they went", optB: "what life is about and why people are the way they are", a: 1, f: 3, d: 1 },
  { t: "After a movie or a show, I…", optA: "talk about how that scene felt and who was in it", optB: "talk about what the scene meant and what the creator was after", a: 1, f: 3, d: 1 },
  { t: "When someone explains a hard concept to me…", optA: "an example gets me there right away", optB: "a metaphor or a big frame gives me the feel for it", a: 1, f: 3, d: 1 },
  { t: "When someone cracks a joke mid-conversation, I…", optA: "find myself reading what's underneath the joke", optB: "laugh if it's funny and let the meaning go", a: 1, f: 3, d: -1 },
  { t: "The books and writing I like…", optA: "make me think about what's between the lines", optB: "hand me facts I can put to use right away", a: 1, f: 3, d: -1 },
  { t: "When a friend brings up a worry, the first thing I ask is…", optA: "what this situation might mean to them", optB: "since when, and what happened", a: 1, f: 3, d: -1 },
  /* Facet 4 · Memory and learning — A(S) repetition and practice / B(N) understanding and applying */
  { t: "When I memorize something new, I…", optA: "repeat it until it's in my body", optB: "learn it automatically once I understand the whole flow", a: 1, f: 4, d: 1 },
  { t: "When I remember a route, I…", optA: "remember which building I pass and where I turn", optB: "go by a rough sense of north, south, east, and west", a: 1, f: 4, d: 1 },
  { t: "When I learn to use a machine or an app, I…", optA: "tap around and learn one piece at a time", optB: "read the explanation and map out the whole structure", a: 1, f: 4, d: 1 },
  { t: "When studying for an exam, I…", optA: "connect different topics into a bigger frame", optB: "work through past questions over and over", a: 1, f: 4, d: -1 },
  { t: "When I learn a new exercise, I…", optA: "ask why the posture has to be that way first", optB: "follow the instructor and repeat it many times", a: 1, f: 4, d: -1 },
  { t: "When last night comes to mind, what surfaces first is…", optA: "who I ate with and what we talked about", optB: "what I ate, and where", a: 1, f: 4, d: -1 },

  /* ══ Judgment yardstick · T·F (61–90) ══ */
  /* Facet 0 · Decision yardstick — A(T) logic and trade-offs / B(F) people and feelings */
  { t: "Before a big expense, I…", optA: "work out the gain and the loss on a sheet", optB: "think about how we'll feel once the money is spent", a: 2, f: 0, d: 1 },
  { t: "When choosing between two companies, I…", optA: "compare the terms and the career math first", optB: "check first whether the people and the atmosphere suit me", a: 2, f: 0, d: 1 },
  { t: "When setting a group schedule, I…", optA: "set a principle that works for everyone", optB: "check first who might end up uncomfortable", a: 2, f: 0, d: 1 },
  { t: "When I decide something, the first measure I reach for is…", optA: "who gets hurt by this", optB: "whether this is right and whether it costs too much", a: 2, f: 0, d: -1 },
  { t: "When a friend makes a baffling purchase, I…", optA: "am curious why, and I can understand it", optB: "tell them the math doesn't add up", a: 2, f: 0, d: -1 },
  { t: "If I had to rate a colleague, I…", optA: "see how hard they tried first", optB: "look at the results and the numbers against the standard first", a: 2, f: 0, d: -1 },
  /* Facet 1 · Handling conflict — A(T) cause and who's right / B(F) feelings and making peace */
  { t: "When conflict breaks out, what feels more urgent inside is…", optA: "sorting out who's right and what caused it", optB: "getting everyone's feelings comfortable again", a: 2, f: 1, d: 1 },
  { t: "Right after a big argument with someone, I…", optA: "calmly trace where it went wrong", optB: "worry that their feelings got hurt", a: 2, f: 1, d: 1 },
  { t: "When opinions split within a team, I…", optA: "lay out the pros and cons and decide on evidence", optB: "first soften things so nobody's feelings get bruised", a: 2, f: 1, d: 1 },
  { t: "When the other person gets angry, I…", optA: "try to understand why they got angry first", optB: "question what grounds they have to be angry", a: 2, f: 1, d: -1 },
  { t: "Who usually reaches out first after a fight?", optA: "I do — the regret is bigger, so I put my hand out first", optB: "I put together what went wrong and then say it calmly", a: 2, f: 1, d: -1 },
  { t: "When someone criticizes what I said, my first thought is…", optA: "how hurt they must have felt", optB: "whether the criticism is fair or not", a: 2, f: 1, d: -1 },
  /* Facet 2 · Feedback — A(T) straight facts / B(F) with care for feelings */
  { t: "When giving advice to a close friend, I…", optA: "tell it straight rather than say what's nice to hear", optB: "choose words that won't bruise their feelings", a: 2, f: 2, d: 1 },
  { t: "When I spot a mistake in a colleague's presentation…", optA: "I tell them right after, pointing out where it was wrong", optB: "I let it pass in front of others and tell them gently in private", a: 2, f: 2, d: 1 },
  { t: "When my boss gives a wrong instruction, I…", optA: "say plainly what the problem is", optB: "read their mood and phrase it indirectly", a: 2, f: 2, d: 1 },
  { t: "When someone evaluates my work, I…", optA: "hear the criticism as an attack and dwell on it", optB: "am more curious whether the criticism is accurate", a: 2, f: 2, d: -1 },
  { t: "When a friend fails at something, the first thing I say is…", optA: "'Next time, try it this way' — I hand them a method", optB: "'That must have been awful' — I comfort them first", a: 2, f: 2, d: -1 },
  { t: "When someone clearly does something wrong, I…", optA: "find myself considering their side first", optB: "a wrong is a wrong, and it has to be named", a: 2, f: 2, d: -1 },
  /* Facet 3 · Processing emotion — A(T) a step back / B(F) feel it with them */
  { t: "When watching a sad movie, I…", optA: "tend to notice 'that was well shot'", optB: "get pulled into the lead's feelings and tear up", a: 2, f: 3, d: 1 },
  { t: "When a friend calls me crying, I…", optA: "listen, as if sorting out what happened", optB: "tear up too and feel sad right along with them", a: 2, f: 3, d: 1 },
  { t: "When someone brings up something hard, I…", optA: "first pick apart where the problem is, together", optB: "check how they're feeling first", a: 2, f: 3, d: 1 },
  { t: "When I walk into a room with a heavy mood…", optA: "I sink down into it along with everyone else", optB: "I read the room by working out why it's heavy", a: 2, f: 3, d: -1 },
  { t: "When the villain in a drama gets punished, I…", optA: "feel a lingering pity for that character's life", optB: "feel the story wrapped up well", a: 2, f: 3, d: -1 },
  { t: "When I see two people fighting, I…", optA: "ache inside as I step in to stop it", optB: "see first who did what wrong", a: 2, f: 3, d: -1 },
  /* Facet 4 · Fairness and care — A(T) one rule for everyone / B(F) weigh circumstances */
  { t: "When someone breaks a team rule, I…", optA: "whatever the reason, the rule stands", optB: "hear out the circumstances before deciding", a: 2, f: 4, d: 1 },
  { t: "When I see someone show up late, I…", optA: "late is late, so it should be handled the same way", optB: "wonder first what held them up", a: 2, f: 4, d: 1 },
  { t: "When judging who's right between two people, I…", optA: "plug both into the standard set at the start", optB: "weigh both people's circumstances into it", a: 2, f: 4, d: 1 },
  { t: "When someone treats another person unfairly, I…", optA: "get angry at the lack of care", optB: "end up saying the standard is wrong", a: 2, f: 4, d: -1 },
  { t: "When a strict rule is making someone's life hard, I…", optA: "think the rule should change for the people's sake", optB: "think rules exist for a reason and should be kept", a: 2, f: 4, d: -1 },
  { t: "When a friend who borrowed money blows the due date, I…", optA: "say there must have been a reason — let's give them time", optB: "say a promised date is a promised date", a: 2, f: 4, d: -1 },

  /* ══ Way of living · J·P (91–120) ══ */
  /* Facet 0 · Plans and schedules — A(J) map it out and keep to it / B(P) move as it comes */
  { t: "When I set off on a trip, I…", optA: "feel uneasy without at least a rough itinerary", optB: "it's more fun to go wherever my feet lead", a: 3, f: 0, d: 1 },
  { t: "Before something important, I…", optA: "need it done days ahead to feel calm", optB: "work best in a rush right before the deadline", a: 3, f: 0, d: 1 },
  { t: "When I start something new, I…", optA: "write down what needs doing, then start", optB: "just get my hands on it first", a: 3, f: 0, d: 1 },
  { t: "How I spend a weekend…", optA: "I decide what I feel like doing on the day", optB: "it feels fuller when I've planned it ahead", a: 3, f: 0, d: -1 },
  { t: "When several things pile up at once, I…", optA: "do whatever is within reach, in any order", optB: "sort out the priorities and clear them in order", a: 3, f: 0, d: -1 },
  { t: "When I make a plan, what usually happens to it?", optA: "It often changes on the spot", optB: "I tend to stick to what I set", a: 3, f: 0, d: -1 },
  /* Facet 1 · Deadline rhythm — A(J) finish early / B(P) sprint at the deadline */
  { t: "When something is due in a week, I…", optA: "chip away at it from day one", optB: "put it off since there's still plenty of time", a: 3, f: 1, d: 1 },
  { t: "When do you tend to finish reports or assignments?", optA: "Already done a few days before the deadline", optB: "Focus kicks in the night before it's due", a: 3, f: 1, d: 1 },
  { t: "When an exam is coming up, I…", optA: "make a plan and study ahead of time", optB: "the last-minute cram works best for me", a: 3, f: 1, d: 1 },
  { t: "When there's something I have to do but don't want to…", optA: "my hands only move once the deadline gets close", optB: "even if I don't want to, I finish it early", a: 3, f: 1, d: -1 },
  { t: "If I have a 7 p.m. appointment, I…", optA: "start getting ready at 6", optB: "am already set to walk out by 6", a: 3, f: 1, d: -1 },
  { t: "If there's homework over a break or vacation…", optA: "I count the days left and finish on the last one", optB: "I get it all done within the first week", a: 3, f: 1, d: -1 },
  /* Facet 2 · Order and environment — A(J) a place for everything / B(P) whatever's comfortable */
  { t: "After I use something, I…", optA: "put it back where it belongs to feel at peace", optB: "set it down for now and find it later", a: 3, f: 2, d: 1 },
  { t: "When my desk gets cluttered, I…", optA: "have to tidy it right away before work can resume", optB: "as long as I can find things, it's fine", a: 3, f: 2, d: 1 },
  { t: "Before going grocery shopping, I…", optA: "write down what I'll buy and how many", optB: "just go and grab whatever catches my eye", a: 3, f: 2, d: 1 },
  { t: "The state of my drawers or my bag…", optA: "things are mixed together, so finding something takes a while", optB: "everything has its own compartment — I spot it at a glance", a: 3, f: 2, d: -1 },
  { t: "When tasks pile up, I…", optA: "reach for the ones I feel like doing first", optB: "cross them off one by one in list order", a: 3, f: 2, d: -1 },
  { t: "When clearing out things I no longer need, I…", optA: "I might use it later, so I set it aside for now", optB: "if it isn't being used, it goes right away", a: 3, f: 2, d: -1 },
  /* Facet 3 · Handling change — A(J) stick to the plan / B(P) a change is a nice surprise */
  { t: "When the schedule changes suddenly, I…", optA: "need to redo the plan to settle back down", optB: "actually like the novelty of it", a: 3, f: 3, d: 1 },
  { t: "When a friend suddenly says 'let's hang out today'…", optA: "I have things to do today, so I suggest another day", optB: "'Sure' — and I'm out the door", a: 3, f: 3, d: 1 },
  { t: "When the meeting spot changes at the last minute, I…", optA: "look up the new place again and get it straight", optB: "I'll figure it out on the way — just go", a: 3, f: 3, d: 1 },
  { t: "When an unplanned event comes up, I…", optA: "kind of look forward to it", optB: "get annoyed at having to drop what I was doing", a: 3, f: 3, d: -1 },
  { t: "When a plan falls apart, I…", optA: "'that happens' — and I get over it fast", optB: "my mood sours right there", a: 3, f: 3, d: -1 },
  { t: "On a trip with a whole day suddenly free, I…", optA: "pull out a map, even, and walk a loop around the area", optB: "lounge in the room or wander wherever the mood takes me", a: 3, f: 3, d: -1 },
  /* Facet 4 · How they close things — A(J) decide and be done / B(P) keep options open */
  { t: "When there are several options, I…", optA: "compare them one by one and narrow it down quickly", optB: "keep them all open for now", a: 3, f: 4, d: 1 },
  { t: "My style of finishing things…", optA: "I can't sleep until it's fully done", optB: "once it's roughly there, I move on to the next thing", a: 3, f: 4, d: 1 },
  { t: "When I shop, I…", optA: "pick only what I came to buy", optB: "also grab what catches my eye while browsing", a: 3, f: 4, d: 1 },
  { t: "When I don't get through everything on my plan, I…", optA: "leave the rest open and move on to the next thing", optB: "it nags at me, so I finish it", a: 3, f: 4, d: -1 },
  { t: "On a trip, if tomorrow isn't planned yet, I…", optA: "feel a little thrill — I like it", optB: "it's comfortable only when I know what I'll do", a: 3, f: 4, d: -1 },
  { t: "When a big decision is on the table, I…", optA: "put it off if I can and look into it some more", optB: "decide quickly, lock it in, and move", a: 3, f: 4, d: -1 }
];

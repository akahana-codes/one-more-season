const STORY = {
  title: "ONE MORE SEASON",
  subtitle: "A reapplication",
  lede: "My fall as a Head RA, in about 20 short scenes, with the records behind them.",
  byline: "Matt Hang",
  cover: { src: "assets/photos/GroupPhoto_JRS_2627.jpg", alt: "The JR-S staff in matching light blue Residence Life shirts, posed together in rows", caption: "The JR-S staff, 2026 to 2027." },
  waysThrough: "89 million",   /* checked by tools/count-ways.js */
  start: { trust: 50, community: 50, capacity: 70 },
  statNames: { trust: "Staff Trust", community: "Community Health", capacity: "Capacity" },
  promptNames: { 1: "Why return", 2: "Hardest conflict", 3: "My role on the team", 4: "Representing FSC", 5: "Favorite memory" },
  traits: [
    { id: "driven", label: "Driven", blurb: "Works best backwards from a goal." },
    { id: "encouraged", label: "Encouraged", blurb: "Runs on positive reinforcement." },
    { id: "overthinker", label: "Overthinker", blurb: "Checks twice. Sometimes three times." },
    { id: "nightowl", label: "Night Owl", blurb: "Deepest work late at night or very early." }
  ],
  phases: [
    { id: "aug", name: "August", sub: "Getting set up", hours: 5 },
    { id: "fall", name: "September – October", sub: "Out in the halls", hours: 13 },
    { id: "late", name: "November – December", sub: "The home stretch", hours: 10 }
  ],
  intro: [
    "You're Matt Hang, Head RA for Spivey and JR-S.",
    "You're also SGA's Administrative VP, IFC's VP of PR and Marketing, and on the esports team. And a student.",
    "Most choices cost Hours. The ones you keep are yours. If you run out, you borrow from yourself."
  ],

  /* "Why the stat changed": one line per option, shown after you choose. Keyed scene.option. Describes the game's logic, not claims about real events. */
  why: {
    "moveIn.jr": "Being visible on move-in day builds Community Health. It costs 1 Hour.",
    "moveIn.spivey": "Starting with the residents you know best builds Community Health. It costs 1 Hour.",
    "moveIn.float": "Moving where the day needs you helps residents (Community) and your team (Trust). Same 1 Hour, but a day of running around costs a little Capacity.",
    "calendar.template": "Notes from people who did the job mean fewer gaps later, so Trust rises. It still costs 3 Hours and some Capacity. Driven gives a small Capacity bonus: a clear goal gives you something to push toward.",
    "calendar.ai": "It saves Hours, but the kinks land on teammates' nights. Trust drops.",
    "calendar.sheet": "Building your own earns the team's confidence, but 4 Hours and the extra effort cost Capacity. Overthinker adds a little Trust because the checking shows.",
    "bag.push": "Residents like the idea, so Community Health rises. It is still two more Hours on a plan that already got an answer, and Trust drops because the people you need feel unheard.",
    "bag.shrink": "Listening keeps the partners you need, so Trust rises. A smaller plan is also one that can happen.",
    "bag.drop": "Letting go gives back some Capacity. The team keeps the same bags, so Trust slips.",
    "sensory.all": "Residents get something right away, but CDs who find out late trust you less. Doing every hall at once costs 2 Hours and Capacity.",
    "sensory.small": "Asking first builds Trust, and items that fit the hall build Community. It costs 1 Hour.",
    "sensory.shelve": "Waiting is free and avoids losses. Residents who would have used it go without.",
    "lan.clean": "Cleaning first protects the inspection, so Trust rises a little. The LAN gets what is left of you, so Community Health and Capacity drop.",
    "lan.split": "A quick clean and a shorter LAN is a compromise. Both get less than they need, so the gains are small and Capacity drops.",
    "lan.event": "Every free hour goes to the team, which builds Community. The room fails inspection, so Trust drops. This is a tradeoff you choose, not one you dodge.",
    "swap.quick": "Leaving it costs no Hours, but a stressed teammate who asked for help is still on their own. Trust drops.",
    "swap.check": "Asking around takes 2 Hours, and it takes the problem off a stressed teammate. Checking the calendar afterward catches a spacing problem too. Overthinker adds a bit because this is where checking twice pays.",
    "price.pairs": "Practice sticks better than a talk, so Community rises most. Running the room alone costs 2 Hours and some Capacity.",
    "price.talk": "A short talk respects their time and yours. People get the idea but no practice, so the gain is small.",
    "price.later": "You get some Capacity back. A program that does not happen costs Community, and people remember it later.",
    "point.sga": "A path into campus leadership builds Community and Trust: it shows you take their interest seriously. Encouraged adds Community Health: positive nudges tend to land.",
    "point.greek": "Greek life is a big, social door: the most Community, less Trust because you are handing off, not investing.",
    "point.esports": "A low-pressure place to belong builds Community, and Capacity ticks up. It costs 1 Hour.",
    "point.ra": "Telling someone what the job is really like pays in Trust as much as Community.",
    "drill.match": "Leaving the drill to others frees your evening and your Capacity, but Community slips because you weren't around the people it affects.",
    "drill.quiet": "Being present at a low profile buys a little Trust. It costs 2 Hours and some Capacity for modest return.",
    "drill.help": "Showing up and helping run it builds Trust and Community. It costs 2 Hours and Capacity. Driven gives some Capacity back: you had a clear job.",
    "dec1.skip": "Skipping avoids the scramble, but an empty seat costs Trust even when you've warned people.",
    "dec1.stay": "Waiting for a natural break is a gesture the team notices, so Trust rises. Warming up in a rush costs Capacity.",
    "dec1.leave": "Telling people ahead of time protects most of your Trust. Leaving abruptly can still cost a little, and it takes some Capacity.",
    "dec8.warm": "Being ready helps you and the match. Community drops because you weren't at the event.",
    "dec8.stay": "Staying until the last reasonable moment builds Community. Leaving in time still lets you be ready.",
    "dec8.all": "Staying the whole time gives Community the most, but arriving late and rattled costs Trust and Capacity.",
    "training.list": "Covering every office clearly takes 1 Hour and builds a little Trust. It leaves out the hard part: what to say when you refer someone.",
    "training.handout": "A one-pager and questions costs no Hours and spares a little Capacity. People get the facts but little practice.",
    "training.practice": "Building it so people practice takes 1 Hour and builds the most Trust: the team leaves able to say the referral, not just know the list.",
    "minions.go": "Going costs 1 Hour and does the most for Community Health, with a little Capacity back. This night only appears when your Capacity is 60 or lower: a rested run does not need it.",
    "minions.stop": "A short visit is free. You get a little of both.",
    "minions.rest": "Resting is free and gives back the most Capacity. People notice who was not there, so Community Health dips.",
    "movie.fix": "Fixing it costs 1 Hour and builds Trust and some Community Health: the night runs well and people remember who helped.",
    "movie.howto": "A quick how-to costs no Hours and builds a little Trust. The fix is slower, so the payoff is smaller.",
    "movie.own": "Staying out is free, but a teammate who needed help and did not get it costs a little Trust.",
    "midterm.oneoff": "Calling it a one-off costs almost nothing today and keeps your Hours free. The class is still there in dead week.",
    "midterm.attack": "A plan costs 2 Hours now for very little. It pays off later, in dead week.",
    "midterm.drop": "Dropping something buys Capacity, but the people who relied on you notice. Community falls.",
    "leap.mc": "Hosting well helps Community a little. You keep your evening, so Capacity is untouched.",
    "leap.qa": "Answering questions all weekend helps many people, so Community climbs. It costs 4 Hours.",
    "leap.all": "Taking every job, visible or not, builds the most Community. It also costs the most: 6 Hours and a big Capacity hit.",
    "systems.alone": "It is quicker than explaining, and the team sees things get done, so Trust rises. Capacity falls now, and the load follows you into the rest of the season. Night Owl: late nights keep it going a little longer.",
    "systems.cut": "Dropping something costs no Hours and gives Capacity back. The people depending on it feel it, so Trust and Community both fall.",
    "systems.share": "Handing work off takes the most Hours, because someone has to explain it and check in. The numbers are small, but nothing follows you later. Driven adds a small bonus: a goal makes handoffs clear."
  },
  tutorial: [
    { h: "Hours", t: "Each part gives you a set number of Hours, and most choices cost some. Hours you still have when a part ends are time for yourself: each one gives you 2 Capacity. If you spend more than you have, you borrow from yourself and lose Capacity." },
    { h: "Three numbers", t: "Staff Trust, Community Health and Capacity go from 0 to 100. Capacity is your energy. When Capacity is low, you get fewer Hours in the next part, you gain less, and the heaviest choices are locked. When Trust is high, system work costs less. A shortcut now can cost you later." },
    { h: "Traits and epiphanies", t: "Some choices give you a trait. A trait adds a small bonus when it fits the moment. Some choices end with an epiphany. An epiphany is a lesson you keep, and a few help you once later." },
    { h: "Receipts and no score", t: "Real records appear as you play. You can open Receipts from the top of any page. There is no score and no wrong answer. At the end, you can compare your season with Matt's." },
    { h: "Every run is unique", t: "There are more than 89 million ways through this season." },
    { h: "Short on time?", t: "In any scene, use \"What did Matt do?\" to skip to Matt's real choices for that part. For the short version, use \"At a glance\" on the title page or at the top of the game. It takes about 3 minutes." }
  ],

  scenes: [
    {
      id: "training", phase: 0, kind: "choice", title: "Campus Partners 101", date: "Aug 12", answers: [3],
      text: ["You're asked to lead the Campus Partners and Resources 101 session at Fall RA Training.", "It runs twice back to back, with about eighteen RAs each time. The goal: new RAs know exactly where to send a resident who is struggling, and what to say when they do."],
      options: [
        { id: "list", sets: "toldReferrals", label: "Walk them through the list of offices", hours: 1, fx: { trust: 1 }, tag: "task", result: "You cover every office clearly. The hard part, what to actually say, is left for them to figure out later." },
        { id: "handout", sets: "toldReferrals", label: "Hand out a one-pager and take questions", hours: 0, fx: { trust: 1, capacity: 1 }, tag: "task", result: "It is quick and tidy. The questions are good, but few people try saying a referral out loud." },
        { id: "practice", sets: "practicedReferrals", label: "Build it so they practice: data, a Kahoot, then scenarios", hours: 1, fx: { trust: 4 }, tag: "people", canon: true, result: "You open with the numbers, run a Kahoot as a quick check, then have small groups practice saying the referral out loud." }
      ],
      photo: { src: "assets/photos/Aug12Kahoot.jpg", screen: true, alt: "A Kahoot question on screen: Which student leader is most likely to know when a student is in need of help? The answer marked correct is Residential Advisor.", caption: "A question from the Kahoot, Aug 12." },
      epiphany: { name: "Practice Beats Lecture", text: "People keep what they do. A Kahoot turned the list of offices into a game, and saying the referral out loud made it something they could use. You have just figured out engaged learning." },
      reveal: { then: "What Matt did: built the session from scratch, with a Kahoot knowledge check.", now: "About thirty-six RAs went through it, in two back-to-back rounds." },
      receipts: [{ label: "Campus Partners and Resources 101", detail: "Aug 12: led the session twice back to back, about eighteen RAs a round, about thirty-six in all. It included a Kahoot knowledge check.", source: "Residence Life email (Jul 20) and Matt's records" }]
    },
    {
      id: "moveIn", phase: 0, kind: "choice", title: "Move-In", date: "Aug 22, 6:00 AM", answers: [4],
      text: ["Move-in starts at 6:00 AM. You're covering JR and Spivey, your own section plus backup for the rest of the team."],
      options: [
        { id: "jr", label: "Start in JR", hours: 1, fx: { community: 3 }, tag: "people", result: "You start in JR and stay until things settle." },
        { id: "spivey", label: "Start in Spivey", hours: 1, fx: { community: 3 }, tag: "people", result: "You start with the first-years you know best." },
        { id: "float", label: "Float wherever you're needed", hours: 1, fx: { community: 3, trust: 3, capacity: -1 }, tag: "people", canon: true, result: "You bounce between JR and Spivey all day, helping residents and backing up your team." }
      ],
      perk: { tag: "people", fx: { community: 1 }, note: "Involved, residents already know you: Community Health +1", cf: "Move-In, Aug 22" },
      epiphany: { name: "Involved", text: "You meet residents often, and they know you. That makes it easier to point them to resources and to pick up material for MocTalks." },
      receipts: [{ label: "Move-in shift", detail: "Worked Aug 22 from 6:00 AM through end of day across JR and Spivey.", source: "Matt's records" }]
    },
    {
      id: "calendar", phase: 0, kind: "choice", title: "The On-Call Calendar", date: "August", answers: [3],
      text: ["Every RA on staff, August through December, 134 shifts. You and Priscilla have to decide how to build it.", "As HRA you're the one making sure every night is covered and nobody gets stuck with back-to-back duty."],
      options: [
        { id: "template", label: "Use the template the previous HRAs handed down", hours: 3, fx: { trust: 3, capacity: -8 }, tag: "system", trait: { id: "driven", stat: "capacity", amt: 5, note: "Driven" }, canon: true, result: "Their comments and observations are already in it. That makes the spacing rules, and splitting up the shifts, much simpler." },
        { id: "ai", sets: "rushedCalendar", label: "Have AI create the whole thing from scratch", hours: 1, fx: { trust: -5 }, tag: "task", result: "You have a calendar right away. It also has kinks, and you still have to work them out." },
        { id: "sheet", needs: { capacity: 40 }, label: "Make a Google Sheet from scratch, your own way", hours: 4, fx: { trust: 5, capacity: -8 }, tag: "system", trait: { id: "overthinker", stat: "trust", amt: 3, note: "Overthinker" }, result: "It works exactly how the two of you want. You also write every rule yourselves, and it takes a while." }
      ],
      reveal: { then: "What Matt did: with Priscilla, built the calendar from the template the previous HRAs handed down, then kept revising it.", now: "The log shows 8+ spacing fixes this cycle and no unfilled days." },
      receipts: [
        { label: "On-call calendar", detail: "The full RA staff, 134 shifts, Aug 10 to Dec 21. No night is uncovered in the final schedule.", source: "On-call calendar" },
        { label: "Spacing fixes", detail: "8+ scheduling and spacing fixes logged this cycle.", source: "On-call calendar" }
      ]
    },
    {
      id: "swap", phase: 1, kind: "choice", m: "Let's see what we can do", title: "A Swap Request", date: "Sept 9", answers: [3],
      text: ["An RA needs Thursday, Sept 24 covered.", "The swap can't be done the way it was first submitted. You have your own obligations tonight, and the RA is already stressed."],
      options: [
        { id: "quick", if: [{ flag: "rushedCalendar", cf: "The On-Call Calendar, August", fx: { trust: -3 }, note: "The kinks in the AI calendar make this swap messier: Staff Trust -3" }], label: "Leave it with the RA to sort out", hours: 0, fx: { trust: -2 }, tag: "task", result: "You keep your evening. The RA has one more thing to handle." },
        { id: "check", if: [{ flag: "rushedCalendar", cf: "The On-Call Calendar, August", hours: 1, note: "More to untangle in the AI calendar: 1 Hour more" }], label: "Ask the RAs who marked themselves available", hours: 2, fx: { trust: 4 }, tag: "system", trait: { id: "overthinker", stat: "trust", amt: 3, note: "Overthinker" }, canon: true, result: "You go back to the availability form and ask those RAs directly, and the shift gets covered. The swap leaves one RA with two shifts four days apart. You flag it for a follow-up fix. Swaps now run through a Discord channel, and the emails copy Priscilla and the CD, so team leadership stays on the same page." }
      ],
      photo: { src: "assets/photos/SwapRequestsChannel.jpg", screen: true, alt: "The swap-requests channel in the RA Discord, a list of dated swap posts", caption: "The swap-requests channel." },
      perk: { tag: "system", fx: { trust: 1 }, note: "Catch the Side Effect, you check what else changes: Staff Trust +1", cf: "A Swap Request, Sept 9" },
      epiphany: { name: "Catch the Side Effect", text: "A swap isn't done until you've checked what else it changes, if it affects anyone, and if everyone who should be looped in is in fact looped in." },
      receipts: [{ label: "Swaps handled", detail: "11 shift swaps handled, including one where the swap created a spacing violation that was caught and flagged. Matt started a Discord channel for swap requests and sent the emails with Priscilla and the CD copied, to keep team leadership on the same page.", source: "Swap and coverage log" }]
    },
    {
      id: "rush", phase: 1, kind: "beat", title: "Fall Rush", date: "Sept 14\u201319", answers: [4],
      text: ["You're on the IFC exec board, so this week is yours too.", "Kickoff on Monday, two chapter socials a night from Tuesday to Friday, and Bid Day on Saturday. The gym waits until it's over."],
      photo: { src: "assets/photos/Sep3GrillingGreeks.jpg", alt: "Members of the Panhellenic and Interfraternity councils standing under a tent behind an IFC table", caption: "Grilling Greeks, Sept 3, before Rush." },
      options: [{ id: "go", label: "Continue", hours: 0, fx: { capacity: -6 }, tag: "task", canon: true, result: "The week takes it out of you." }],
      receipts: [{ label: "Fall Rush", detail: "IFC exec board for informal recruitment week: Monday kickoff, evening socials Tuesday to Friday, Bid Day on Saturday.", source: "IFC exec schedule" }]
    },
    {
      id: "ashley", phase: 1, kind: "beat", m: "Great work!", title: "Backing Up the Words", date: "Sept 20", answers: [1, 3],
      text: ["Sept 20. Ashley wins RA of the Month for August.", "The team celebrated her."],
      options: [{ id: "go", label: "Continue", hours: 0, fx: { trust: 5 }, tag: "people", canon: true, result: "" }],
      receipts: [{ label: "RA of the Month, August 2026", detail: "Ashley (JR-S) won RA of the Month for August.", source: "RA of the Month results" }]
    },
    {
      id: "price", phase: 1, kind: "choice", title: "Name Your Price", date: "Sept 25", answers: [3],
      text: ["Your first program of the semester is a negotiation workshop: a job offer that's too low, a rent increase you want to push back on.", "It draws on Never Split the Difference by Chris Voss. The aim is to listen actively, know your goal from start to finish, and have a more professional conversation, especially about wages.", "It's a Friday afternoon. You're the only facilitator, with a room of freshmen who have places to be."],
      photo: { src: "assets/photos/Sep25NameYourPrice.jpg", alt: "A resident, hand on chin, reading Never Split the Difference by Chris Voss", caption: "Name Your Price, Sept 25." },
      options: [
        { id: "pairs", label: "Pair them up and practice real scenarios", hours: 2, fx: { community: 4, trust: 1, capacity: -3 }, tag: "people", canon: true, result: "They practice in pairs, then the whole room talks through what worked. It goes pretty well, even with one facilitator." },
        { id: "talk", label: "Give a short talk and let them go", hours: 1, fx: { community: 2 }, tag: "task", result: "Everyone gets out on time. Nobody says a counteroffer out loud." },
        { id: "later", sets: "missedEvent", label: "Postpone it", hours: 0, fx: { capacity: 5, community: -3 }, tag: "task", result: "You get an afternoon back. The people who planned to come make other plans." }
      ],
      receipts: [{ label: "Name Your Price, Sept 25", detail: "Negotiation workshop for residents, run solo with materials from Career Services. About 20 residents attended.", source: "MocsConnect attendance" }]
    },
    {
      id: "point", phase: 1, kind: "choice", title: "Point Them Somewhere", date: "Fall", answers: [1], m: "What's up chat",
      /* Sample residents, invented on purpose and labelled that way on screen. One is picked per run. fit = the option that suits them (the canon pick for that run). */
      profiles: [
        { fit: "sga", t: "Sample resident (made up): second-year. Has a running list of things campus should fix and wants to know who to tell." },
        { fit: "greek", t: "Sample resident (made up): first-year. Came here knowing nobody and wants a big group to belong to." },
        { fit: "esports", t: "Sample resident (made up): first-year. Up late playing ranked, and would rather not play alone." },
        { fit: "ra", t: "Sample resident (made up): second-year. Already walks lost first-years to class, and asks how you got this job." }
      ],
      text: ["A resident mentions something they're curious about.", { profile: true }, "Residents know you by now, and you spend time in a few different worlds, so you can usually tell which one fits. Where do you send them?"],
      options: [
        { id: "sga", if: [{ flag: "missedEvent", cf: "Name Your Price, Sept 25", fx: { community: -2 }, note: "The program you postponed comes up: Community Health -2" }], label: "Student Government", hours: 1, fx: { community: 4, trust: 3 }, tag: "people", trait: { id: "encouraged", stat: "community", amt: 2, note: "Encouraged" }, canon: true, result: "They come to a meeting." },
        { id: "greek", if: [{ flag: "missedEvent", cf: "Name Your Price, Sept 25", fx: { community: -2 }, note: "The program you postponed comes up: Community Health -2" }], label: "Greek life", hours: 1, fx: { community: 5, trust: 1 }, tag: "people", result: "They go to an info night." },
        { id: "esports", if: [{ flag: "missedEvent", cf: "Name Your Price, Sept 25", fx: { community: -2 }, note: "The program you postponed comes up: Community Health -2" }], label: "Esports", hours: 1, fx: { community: 4, capacity: 2 }, tag: "people", result: "They check out the team." },
        { id: "ra", if: [{ flag: "missedEvent", cf: "Name Your Price, Sept 25", fx: { community: -2 }, note: "The program you postponed comes up: Community Health -2" }], label: "Becoming an RA", hours: 1, fx: { community: 3, trust: 4 }, tag: "people", result: "You tell them what the job is really like and let them think about it." }
      ],
      canonResult: "You ask what they like first, then point them to whichever fits.",
      perk: { tag: "people", fx: { trust: 1 }, note: "Matchmaker, you know who fits where: Staff Trust +1", cf: "Point Them Somewhere, Fall" },
      epiphany: { name: "Matchmaker", text: "Being involved in a lot of places helps you see which one fits which person." },
      receipts: []
    },
    {
      id: "movie", phase: 1, kind: "choice", title: "Spooky Movie Night", date: "Oct 14", answers: [3],
      text: ["Oct 14. Another RA on the team is running Spooky Movie Night: Donuts, Popcorn & Frights.", "The tech is acting up, and residents are about to start checking in."],
      options: [
        { id: "fix", sets: "helpedTeammate", label: "Step in and fix the tech", hours: 1, fx: { trust: 3, community: 2 }, tag: "task", canon: true, result: "You get the tech working. About 40 residents check in, and the rest of the night runs smoothly." },
        { id: "howto", label: "Send a quick how-to and stay on your own work", hours: 0, fx: { trust: 1 }, tag: "task", result: "You send the steps. It gets sorted, but slowly, and the start of the night is bumpy." },
        { id: "own", sets: "leftTeammate", label: "Leave it to the RA running it", hours: 0, fx: { trust: -2 }, tag: "task", result: "You stay out of it. It works out in the end, but you were not part of it." }
      ],
      photo: { src: "assets/photos/Oct14MovieNight.jpg", alt: "Matt climbing onto an orange mantel beside a wall-mounted TV, with people at a table behind", caption: "Getting the TV working, Oct 14." },
      epiphany: { name: "The One Who Fixes It", text: "You get a reputation as the person to call for last-minute problems." },
      reveal: { then: "What Matt did: helped the RA running the night with the tech issues.", now: "About 40 residents checked in, and the rest of the night ran smoothly." },
      receipts: [{ label: "Spooky Movie Night, Oct 14", detail: "Oct 14: helped another RA on the team with tech issues at Spooky Movie Night: Donuts, Popcorn & Frights. About 40 residents checked in and the rest of the night ran smoothly. Matt has a reputation as a troubleshooter for last-minute problems.", source: "Matt's records" }]
    },
    {
      id: "leap", phase: 1, kind: "choice", title: "Camp LEAP", date: "Oct 16–18", answers: [4],
      text: ["Camp LEAP. FSC is hosting a student leadership conference with 175+ attendees.", "You're assigned to host Friday's Opening Ceremony. Everything else is up to you."],
      photo: { src: "assets/photos/LEAP.jpg", alt: "Four RAs in Camp LEAP shirts next to a cardboard campsite display", caption: "Camp LEAP, Opening Ceremony day." },
      options: [
        { id: "mc", label: "Host the ceremony and head out", hours: 2, fx: { community: 3 }, tag: "task", result: "The ceremony goes well and you get your evening back." },
        { id: "qa", label: "Host, then answer questions around the conference", hours: 4, fx: { community: 5, trust: 3, capacity: -3 }, tag: "people", result: "You spend the weekend pointing people where they need to go." },
        { id: "all", needs: { capacity: 40 }, label: "Host, answer questions, and help with set-up and take-down", hours: 6, fx: { community: 6, trust: 3, capacity: -14 }, tag: "people", canon: true, result: "You take whatever jobs come up, big or small, including the setup and cleanup." }
      ],
      receipts: [{ label: "Camp LEAP", detail: "Opening Ceremony host (Fri Oct 16, 175+ attendees), answered questions, and helped with set-up and take-down through the weekend.", source: "Matt's records" }]
    },
    {
      id: "midterm", phase: 1, kind: "choice", title: "The Midterm", date: "Late Oct", answers: [2], showIf: { stat: "capacity", max: 42 },
      text: ["You've been running on fumes, and it shows somewhere other than the hall.", "Your Macroeconomic Theory midterm comes back. It's one of the worst grades you've gotten."],
      options: [
        { id: "oneoff", label: "Call it a one-off and keep going", hours: 0, fx: { capacity: -1 }, sets: "calledOneOff", tag: "task", result: "You tell yourself it's one exam. The same pace carries on, and the tiredness with it." },
        { id: "attack", label: "Make a real recovery plan", hours: 2, fx: { capacity: 1 }, sets: "studyPlan", tag: "system", canon: true, result: "You stop treating it as a one-off. You set a study cadence for the rest of the semester and go on the attack." },
        { id: "drop", label: "Drop something to make room", hours: 1, fx: { community: -4, capacity: 4 }, tag: "task", result: "You step back from some of what you were doing. You get the time. A few people notice you're not around." }
      ],
      epiphany: { name: "Go on the Attack", text: "A bad result is information. The answer is a plan, not a bigger sigh. It is time to get active." },
      receipts: [{ label: "Macro midterm", detail: "Midterm came back as one of the worst grades Matt has gotten. Decided to build a recovery plan for the rest of the semester instead of treating it as a one-off.", source: "Matt's records" }]
    },
    {
      id: "minions", phase: 1, kind: "choice", title: "Spooky Bingo", date: "Oct 29", answers: [3], showIf: { stat: "capacity", max: 60 },
      text: [
        "Oct 29, 7 to 9 PM. Spooky Bingo, with a Minions theme, is held on behalf of Hunter.",
        { t: "You postponed your own program earlier this fall. This is a chance to be there.", when: { flag: "missedEvent" } },
        "You can go, or you can use the evening to rest."
      ],
      photo: { src: "assets/photos/MinionsOct29.jpg", alt: "A group in yellow shirts and overalls with Minion costume touches, hands in the air, in a hall", caption: "Spooky Bingo, Oct 29." },
      options: [
        { id: "go", label: "Join in, mingle, and help staff where needed", hours: 1, fx: { capacity: 3, community: 4 }, tag: "people", canon: true, result: "You join in, mingle, and help out here and there where staff need it. For a while nothing needs fixing, and you leave with more energy than you came with." },
        { id: "stop", label: "Stop by for a few minutes", hours: 0, fx: { capacity: 1, community: 2 }, tag: "people", result: "You say hello, stay a little while, and head out." },
        { id: "rest", label: "Skip it and rest", hours: 0, fx: { capacity: 6, community: -2 }, tag: "task", result: "You get a quiet night. The event goes on without you." }
      ],
      receipts: [{ label: "People first", detail: "Attended RAs' own events and involvements while on call, on top of 20 credit hours, other commitments and a social life.", source: "Matt's records" }, { label: "Spooky Bingo, Oct 29", detail: "Oct 29, 7 to 9 PM: Spooky Bingo, with a Minions theme, held on behalf of Hunter. Joined in, mingled, and helped staff here and there.", source: "Matt's records" }]
    },
    /* draw: 0 or 1. Each run meets one of the two SGA scenes, picked at the start. */
    {
      id: "bag", phase: 2, draw: 0, kind: "choice", title: "The On-Call Bag", date: "Nov 2", answers: [4],
      text: ["As SGA's Administrative VP, you've been working on putting first-aid kits in the residence halls.", "Campus Safety sits down with you and takes the plan apart. An RA shouldn't have to treat an injured person, and Safety's golf carts already carry stocked med kits."],
      options: [
        { id: "push", label: "Keep pushing for a kit in every hall", hours: 2, fx: { trust: -2, community: 4, capacity: -4 }, tag: "task", result: "You go back with the same plan and a longer case for it. The concerns are still the same ones." },
        { id: "shrink", label: "Cut it down to what helps an RA on call", hours: 1, fx: { trust: 3, community: 1, capacity: -2 }, tag: "system", canon: true, result: "You drop the hall kits and rebuild the list around the on-call bag: bandages, gloves, masks, a flashlight, a way to charge a phone." },
        { id: "drop", label: "Let it go", hours: 0, fx: { trust: -2, capacity: 2 }, tag: "task", result: "You get the time back. The bags stay the way they are." }
      ],
      reveal: { then: "What Matt did: sent Campus Safety the shorter list, then sent Residence Life a full proposal with prices for all four communities.", now: "The plan is handed off. As of December 2026, Campus Safety says it's working on it." },
      receipts: [{ label: "On-call bag restock", detail: "Began as first-aid kits for the halls. Rebuilt around the RA on-call bag after a Nov 2 meeting with Campus Safety. Item list sent Nov 16, full proposal sent by Nov 30. Handed off to Campus Safety and Residence Life; Safety reports it is in progress.", source: "SGA project notes" }]
    },
    {
      id: "systems", phase: 2, kind: "choice", title: "Mine to Carry", date: "November", answers: [2],
      text: ["As Head RA, you support a staff of sixteen. Outside ResLife you have SGA, IFC and esports, and each one comes with its own risks and rewards.", "Somewhere along the way you started treating every expectation as yours to carry alone. If something slipped, you figured you hadn't done enough."],
      options: [
        { id: "alone", label: "Carry all of it yourself", hours: 1, fx: { trust: 6, capacity: -6, community: -2 }, sets: "carriedAlone", tag: "task", trait: { id: "nightowl", stat: "capacity", amt: 4, note: "Night Owl" }, result: "It works for a while. Then something small slips and you take it personally." },
        { id: "cut", label: "Drop something", hours: 0, fx: { trust: -4, community: -4, capacity: 5 }, tag: "task", result: "One area gets less than it should." },
        { id: "share", if: [{ flag: "practicedReferrals", cf: "Campus Partners 101, Aug 12", hours: -1, note: "The team already practiced this in August: 1 Hour less" }, { flag: "toldReferrals", cf: "Campus Partners 101, Aug 12", hours: 1, note: "The team heard about this in August but did not practice it: 1 Hour more" }], label: "Hand pieces to the team and check in", hours: 3, fx: { capacity: 2, trust: 3, community: 2 }, tag: "people", trait: { id: "driven", stat: "capacity", amt: 4, note: "Driven" }, canon: true, result: "You hand pieces to the team, set up check-ins, and stop treating every miss as yours." }
      ],
      reveal: { then: "At first: you carried every expectation alone, and took every slip personally.", now: "Now: being a role model doesn't mean doing everything myself. It means trusting my team to do it alongside me." },
      perk: { fx: { capacity: 1 }, note: "Trust the Team, someone else has a piece of it: Capacity +1", cf: "Mine to Carry, November" },
      epiphany: { name: "Trust the Team", text: "Being a leader doesn't mean doing everything yourself. It means doing what you should when you can, and leaving the others to do their parts." },
      receipts: [{ label: "Shared load", detail: "Moved from carrying every expectation alone to handing off and checking in, with the on-call calendar, trackers and logs as the structure.", source: "Matt's records" }]
    },
    {
      id: "lan", phase: 2, kind: "choice", m: "Suboptimal", title: "LAN Weekend", date: "Nov 14\u201315", answers: [2],
      text: ["An esports LAN, an in-person event with your team, is this weekend. It's also the weekend of RA health and safety inspections.", "Your room has laundry on the floor. Cleaning it takes time you'd otherwise give the team at the event."],
      photo: { src: "assets/photos/EsportsLanNov13.jpg", alt: "Matt in a headset and team jersey playing at a LAN event", caption: "LAN weekend." },
      options: [
        { id: "clean", label: "Clean the room first and give the LAN what's left", hours: 1, fx: { trust: 2, community: -3, capacity: -3 }, tag: "task", result: "Your room passes. You make the LAN in pieces, and the team sees the gaps." },
        { id: "split", label: "Do a quick clean, then head to the LAN", hours: 2, fx: { trust: 1, community: 1, capacity: -6 }, tag: "system", result: "You clean what you can in a hurry and get to the event a little behind." },
        { id: "event", needs: { capacity: 30 }, label: "Put every free hour into the LAN", hours: 3, fx: { trust: -2, community: 3, capacity: -6 }, tag: "people", canon: true, result: "You give the event all your free time. The laundry stays on the floor, and the room fails inspection." }
      ],
      receipts: [{ label: "LAN weekend", detail: "The esports LAN fell on the same weekend as RA health and safety inspections. Matt chose to put his free time into the event and failed the inspection over laundry on the floor.", source: "Matt's records" }]
    },
    {
      id: "drill", phase: 2, kind: "choice", m: "Is everyone alright?", title: "Drill Night", date: "Nov 17", answers: [3],
      text: ["Fire drill night. The drill starts at 9. Priscilla made the first one back on Oct 13, when you had a match and had to leave before it started at 8. This one is yours to be at.", "It's also the night of your esports playoff opener (NECC), and it's a Tuesday, so the RA team meeting slot is in the way too."],
      options: [
        { id: "match", label: "Trust the team with the drill and go to the match", hours: 1, fx: { community: -3, capacity: 2 }, tag: "task", result: "You get to the match on time. The drill goes on without you, and you hear about it afterward." },
        { id: "quiet", if: [{ flag: "carriedAlone", cf: "Mine to Carry, November", fx: { capacity: -3 }, note: "You are still carrying everything yourself: Capacity -3" }], label: "Be there, but stay in the background", hours: 2, fx: { trust: 1, capacity: -3 }, tag: "system", result: "You're present and mostly out of the way. It's fine, and it's not much more than that." },
        { id: "help", if: [{ flag: "carriedAlone", cf: "Mine to Carry, November", fx: { capacity: -3 }, note: "You are still carrying everything yourself: Capacity -3" }], label: "Be there, help run it, and float around Spivey", hours: 2, fx: { trust: 3, community: 2, capacity: -4 }, tag: "system", trait: { id: "driven", stat: "capacity", amt: 2, note: "Driven" }, canon: true, result: "You help facilitate, float around Spivey, and help write a few incident reports along the way." }
      ],
      receipts: [{ label: "Fire drills", detail: "Two drills this fall. Priscilla made the first on Oct 13; Matt had an esports match and had to leave before it began at 8 PM. Matt made the second on Nov 17, which began at 9 PM, helped facilitate, floated around Spivey and helped write a few incident reports.", source: "Matt's records" }]
    },
    {
      id: "sensory", phase: 2, draw: 1, kind: "choice", title: "The Sensory Pilot", date: "Nov 23", answers: [4],
      text: ["SGA and Student Disability Services are planning a small pilot: simple decompression items in residence hall lobbies.", "You bring it to Residence Life. The worry there is a fair one: things left out in a lobby get taken or broken."],
      options: [
        { id: "all", label: "Put the same kit in every hall at once", hours: 2, fx: { community: 2, trust: -2, capacity: -4 }, tag: "task", result: "Every lobby gets one. Some fit the space and some don't, and the CDs hear about it late." },
        { id: "small", label: "Start small, one hall at a time, with each CD", hours: 1, fx: { community: 2, trust: 1, capacity: -2 }, tag: "people", canon: true, result: "You ask which spot fits each hall, plan to bring in the CDs one by one, and let real use decide whether it grows." },
        { id: "shelve", label: "Shelve it until someone can watch the items", hours: 0, fx: { community: -2, capacity: 2 }, tag: "task", result: "Nothing goes missing. Nothing goes out, either." }
      ],
      reveal: { then: "What Matt did: met with Residence Life about locations, then wrote the pilot up with Disability Services.", now: "Disability Services approved the plan. It moved to spring 2027 so it could be done well, and it isn't in the halls yet." },
      receipts: [{ label: "Sensory pilot", detail: "SGA and Student Disability Services, residence hall lobbies. Residence Life meeting Nov 23, plan approved by Disability Services Dec 1, planned for spring 2027 one hall at a time.", source: "SGA project notes" }]
    },
    {
      id: "martins", phase: 2, kind: "beat", title: "Tea and Social", date: "Nov 30", answers: [4],
      text: ["You and three fellow RAs go to a tea and social with President Jeremy P. Martin and Tia Martin.", "You talk ResLife and campus with the other student leaders there.", "A shuttle to the Walk to End Alzheimer's comes up in the conversation. You have a direct part in making it happen, and it runs with roughly a shuttle-full of students, athletes and two Mocettes."],
      photo: { src: "assets/photos/AtTheMartins.jpg", alt: "RAs and student leaders gathered in a living room at the tea and social", caption: "Tea and social, Nov 30." },
      options: [{ id: "go", label: "Continue", hours: 0, fx: { trust: 2, community: 2 }, tag: "people", canon: true, result: "" }],
      receipts: [{ label: "Tea and social", detail: "Nov 30: met with President Martin, Tia Martin and student leaders about ResLife and campus. A student shuttle to the Walk to End Alzheimer's was discussed there. Matt had a direct part in making it happen, and it ran, carrying roughly a shuttle-full of students, athletes and two Mocettes.", source: "Matt's records" }]
    },
    {
      id: "dec1", phase: 2, kind: "choice", m: "Gotta go Chat", title: "Round 2", date: "Dec 1", answers: [2],
      text: ["It's the Tuesday of dead week. Your NECC Round 2 match is at 8 PM, and the RA team meeting runs 7 to 9.", "You've told your CD ahead of time that you'll have to leave."],
      options: [
        { id: "skip", if: [{ flag: "calledOneOff", cf: "The Midterm, late October", fx: { capacity: -3 }, note: "Dead week, and nothing changed after the midterm: Capacity -3" }, { flag: "studyPlan", cf: "The Midterm, late October", fx: { capacity: 3 }, note: "Your study plan holds up in dead week: Capacity +3" }], label: "Skip the meeting", hours: 0, fx: { trust: -5 }, tag: "task", result: "You warm up on time. The team notices the empty seat." },
        { id: "stay", if: [{ flag: "calledOneOff", cf: "The Midterm, late October", fx: { capacity: -3 }, note: "Dead week, and nothing changed after the midterm: Capacity -3" }, { flag: "studyPlan", cf: "The Midterm, late October", fx: { capacity: 3 }, note: "Your study plan holds up in dead week: Capacity +3" }], label: "Stay until a natural break, then go", hours: 1, fx: { trust: 3, capacity: -4 }, tag: "people", result: "You wait for a good stopping point and leave a little later than you'd like. You warm up in a rush." },
        { id: "leave", if: [{ flag: "calledOneOff", cf: "The Midterm, late October", fx: { capacity: -3 }, note: "Dead week, and nothing changed after the midterm: Capacity -3" }, { flag: "studyPlan", cf: "The Midterm, late October", fx: { capacity: 3 }, note: "Your study plan holds up in dead week: Capacity +3" }, { flag: "helpedTeammate", cf: "Spooky Movie Night, Oct 14", fx: { trust: 1 }, note: "You showed up for a teammate in October: leaving costs no Staff Trust" }, { flag: "leftTeammate", cf: "Spooky Movie Night, Oct 14", fx: { trust: -2 }, note: "You left a teammate to handle it alone in October: Staff Trust -2" }], label: "Leave when it's time", hours: 1, fx: { trust: -1, capacity: -3 }, tag: "task", canon: true, result: "You'd told them ahead of time. You still felt like it was abrupt, and it stayed with you afterward." }
      ],
      epiphany: { name: "Say It Ahead, Then Leave Well", text: "Telling people ahead of time is the part that works. How you leave is the part that's still yours to get right." }
    },
    {
      id: "walk", phase: 2, kind: "beat", title: "The Walk", date: "Dec 5", answers: [4],
      text: ["Dec 5. The shuttle that came up at the tea runs to the Walk to End Alzheimer's.", "The esports team is there too, in red."],
      photo: { src: "assets/photos/WalkForAlzheimersDec5.jpg", alt: "Members of the esports team in red Mocs Esports shirts posing outside a building, with a purple inflatable behind them", caption: "FSC Esports at the Walk to End Alzheimer's, Dec 5." },
      options: [{ id: "go", label: "Continue", hours: 0, fx: { community: 1 }, tag: "people", canon: true, result: "" }],
      receipts: [{ label: "Walk to End Alzheimer's", detail: "Dec 5: the esports team took part in the Walk to End Alzheimer's. The student shuttle first discussed at the Nov 30 tea ran that weekend.", source: "Matt's records" }]
    },
    {
      id: "dec8", phase: 2, kind: "choice", title: "The Finals", date: "Dec 8", answers: [3],
      text: ["The NECC finals against Full Sail Armada are at 8 PM. Your community event is the same evening.", "Most of the time, a conflict like this wasn't a real problem, because you'd talked it through with your CD on the schedule ahead of time."],
      options: [
        { id: "warm", label: "Skip the event and head straight to warm up", hours: 1, fx: { community: -4, capacity: 2 }, tag: "task", result: "You're ready and focused. The community event goes on without you." },
        { id: "stay", if: [{ flag: "carriedAlone", cf: "Mine to Carry, November", fx: { capacity: -3 }, note: "You are still carrying everything yourself: Capacity -3" }], label: "Stay at the event until 30 minutes before the game", hours: 1, fx: { community: 3, capacity: -2 }, tag: "people", canon: true, result: "You're at the event until about 30 minutes before the match, then go. FSC finishes second." },
        { id: "all", if: [{ flag: "carriedAlone", cf: "Mine to Carry, November", fx: { capacity: -3 }, note: "You are still carrying everything yourself: Capacity -3" }], label: "Stay for the whole event and join late", hours: 1, fx: { community: 4, trust: -2, capacity: -5 }, tag: "people", result: "You stay until the end and arrive with no time to spare. The team feels it." }
      ],
      receipts: [{ label: "Tuesday conflicts", detail: "RA team meetings and NECC matches shared Tuesday evenings. Conflicts were handled by communicating ahead of time with the CD. Dec 1: left the meeting for the Round 2 match despite telling them in advance. Dec 8: stayed at the community event until 30 minutes before the finals.", source: "Matt's records" }]
    },
    {
      id: "memory", phase: 2, kind: "beat", quiet: true, title: "The Part That Stuck", date: "Oct 23", answers: [5],
      text: [
        "Back to October 23.",
        "Wii Party 3 with a few friends on staff, then a McDonald's run at 12 AM. Everyone ordered their favorite, and you got three McChickens.",
        "Somewhere in there, Tyree says you and Priscilla were part of why he applied for HRA.",
        "He tells you more over Thanksgiving. You still remember it."
      ],
      photo: { src: "assets/photos/McDonaldsRun.jpg", alt: "Four friends crammed in a car making faces at the camera", caption: "#TheBestCommunity #JRSonTop" },
      options: [{ id: "go", label: "Continue", hours: 0, fx: { trust: 2, community: 2 }, tag: "people", canon: true, result: "" }],
      receipts: [{ label: "Nov 26 check-in", detail: "On call on Thanksgiving: stayed on campus, checked in on the team as HRA and as a friend, and spent the late night talking with RAs who stayed.", source: "Matt's records" }, { label: "Oct 23, late night", detail: "Wii Party 3 and a 12 AM McDonald's run with a few friends on staff.", source: "Matt's records" }]
    }
  ],
  /* Outside the hall: one page, opened from the title or the Season Review. Every fact is already in a scene or the fact ledger. */
  outside: {
    intro: "The rest of the week, and where it met the hall.",
    roles: [
      { name: "Student Government", role: "Administrative Vice President", did: "Worked on restocking the RA on-call bags with Campus Safety, and on a sensory pilot with Student Disability Services.", met: "Both projects are for the residence halls. Neither is finished yet." },
      { name: "Interfraternity Council", role: "VP of PR and Marketing", did: "Grilling Greeks on Sept 3, then Fall Rush from Sept 14 to 19.", met: "Rush ended on a Saturday. Name Your Price was the next Friday." },
      { name: "Esports", role: "Team manager and player", did: "An esports LAN in November, then the collegiate playoffs (NECC). The team finished second on Dec 8.", met: "A fire drill, a room inspection and a team meeting all landed on match days." },
      { name: "Classes", role: "20 credit hours", did: "A full class load all fall.", met: "On-call shifts and RA events had to fit around it." }
    ]
  },
  /* Fall 2026, wrapped: Matt's own numbers and lines (12/21). */
  wrapped: {
    numbers: [
      { value: "8", label: "on-call shifts worked, with 8 reports in on time" },
      { value: "19 of 20", label: "weekly reports in on time" },
      { value: "76", label: "residents across 3 events, plus 1 passive program" }
    ],
    lines: ["A strong community, a great team, and some of the best memories."]
  },
  whyReturn: "Last year, my section of Spivey was home to eight scholar-athletes and a future international banker, robotics engineer, and rock band manager. This year, my section of Spivey is home to six scholar-athletes, two future Sigma Chis, a future software engineer and school principal, and a few students still figuring things out. For the next few years, Florida Southern is home for all of them. They shape this school, for better or worse, and it shapes them. Getting to play a small part in that exchange is what I'd come back for. I'd like to carry it into a new space, with students further along, so I've seen the full range before I graduate. I've been lucky with the team and CDs around me, and that is a big part of why a good year feels possible.",
  stillNotSolved: "Do you ever feel like there isn't enough time in the day? We all have the same 24 hours to spread across work, having a social life, and upskilling to move forward to the next opportunity. We all have, or had, different expectations for how life in college is meant to be, yet anytime I see a side-quest I couldn't make with friends or a gaming VC I couldn't make, I sometimes wonder what my time at FSC could have looked like had I not chosen to be an RA. While I logically know it to be otherwise, sometimes it feels like everyone moved on while I stayed in Spivey for 3 years. For my last year here, I'd like to be an RA somewhere new.",
  epilogue: [
    "Over the past few weeks, applicants have told me how excited they are to interview and to move on to the next stage.",
    "Being an RA shaped my experience as a student here, and being able to set others on that path was surreal."
  ],
  glance: {
    intro: "A three-minute view: what the work looked like in numbers, the five written answers, and the photos.",
    numbers: [
      { value: "134", label: "on-call shifts scheduled for the whole staff, Aug 10 to Dec 21" },
      { value: "0", label: "nights left uncovered" },
      { value: "11", label: "shift swaps handled" },
      { value: "8+", label: "scheduling and spacing fixes" },
      { value: "175+", label: "attendees at the Camp LEAP Opening Ceremony" },
      { value: "16", label: "RAs on the staff supported" }
    ],
    note: "A Residence Life shoutout also credited me with the most RA application referrals."
  },
  referral: {
    headline: "Seeing that I had a role to play in getting people to apply was satisfying."
  }
};
if (typeof module !== "undefined") module.exports = STORY;

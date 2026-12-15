const STORY = {
  title: "ONE MORE SEASON",
  subtitle: "A reapplication",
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
    { id: "aug", name: "August", sub: "Getting set up", hours: 4 },
    { id: "fall", name: "September – October", sub: "Out in the halls", hours: 11 },
    { id: "late", name: "November – December", sub: "The home stretch", hours: 10 }
  ],
  intro: [
    "You're Matt Hang, Head RA for Spivey and JR-S.",
    "You're also SGA's Administrative VP, IFC's VP of PR and Marketing, and on the esports team. And a student.",
    "Every choice costs Hours. If you run out, Capacity covers the rest."
  ],

  /* "Why the stat changed": one line per option, shown after you choose. Keyed scene.option. Describes the game's logic, not claims about real events. */
  why: {
    "moveIn.jr": "Being visible on move-in day builds Community Health. It costs 1 Hour.",
    "moveIn.spivey": "Starting with the residents you know best builds Community Health. It costs 1 Hour.",
    "moveIn.float": "Moving where the day needs you helps residents (Community) and your team (Trust). Same 1 Hour, but a day of running around costs a little Capacity.",
    "calendar.backwards": "Rules first means fewer gaps later, so Trust rises. It costs 3 Hours and some Capacity. Driven gives a small Capacity bonus: working backwards from a goal gives you something to push toward.",
    "calendar.fast": "Fast saves Hours, but the problems land on teammates' nights. Trust drops.",
    "calendar.twice": "Checking twice earns the team's confidence, but 4 Hours and the extra effort cost Capacity. Overthinker adds a little Trust because the checking shows.",
    "lan.clean": "Cleaning first protects the inspection, so Trust rises a little. The LAN gets what is left of you, and Capacity drops.",
    "lan.split": "A quick clean and a shorter LAN is a compromise. Both get less than they need, so the gains are small and Capacity drops.",
    "lan.event": "Every free hour goes to the team, which builds Community. The room fails inspection, so Trust drops. This is a tradeoff you choose, not one you dodge.",
    "swap.quick": "Quick keeps the line moving. Trust rises a little, but nobody checked the side effects.",
    "swap.check": "The extra Hour catches a spacing problem before it becomes someone's bad week. Trust rises more. Overthinker adds a bit because this is exactly where checking twice pays.",
    "show.both": "Showing up and staying reachable builds Trust and Community. Doing two things at once costs Capacity. Encouraged adds Trust because the team notices who shows up.",
    "show.ifc": "You keep the IFC commitment and lose the moment. A small Trust gain, nothing for Community.",
    "show.rest": "Rest restores Capacity. People notice an empty seat, so Trust slips.",
    "point.sga": "A path into campus leadership builds Community and Trust: it shows you take their interest seriously. Encouraged adds Trust: positive nudges tend to land.",
    "point.greek": "Greek life is a big, social door: the most Community, less Trust because you are handing off, not investing.",
    "point.esports": "A low-pressure place to belong builds Community and costs you nothing, so Capacity ticks up.",
    "point.ra": "Telling someone what the job is really like takes 2 Hours and pays in Trust more than Community.",
    "drill.match": "Leaving the drill to others frees your evening and your Capacity, but Community slips because you weren't around the people it affects.",
    "drill.quiet": "Being present at a low profile buys a little Trust. It costs 2 Hours and some Capacity for modest return.",
    "drill.help": "Showing up and helping run it builds Trust and Community. It costs 2 Hours and Capacity. Driven gives some Capacity back: you had a clear job.",
    "dec1.skip": "Skipping avoids the scramble, but an empty seat costs Trust even when you've warned people.",
    "dec1.stay": "Waiting for a natural break is a gesture the team notices, so Trust rises. Warming up in a rush costs Capacity.",
    "dec1.leave": "Telling people ahead of time protects most of your Trust. Leaving abruptly costs a little anyway, and some Capacity.",
    "dec8.warm": "Being ready helps you and the match. Community drops because you weren't at the event.",
    "dec8.stay": "Staying until the last reasonable moment builds Community. Leaving in time still lets you be ready.",
    "dec8.all": "Staying the whole time gives Community the most, but arriving late and rattled costs Trust and Capacity.",
    "midterm.oneoff": "Treating it as a one-off keeps your Hours free but not your Capacity: staying tired costs more.",
    "midterm.attack": "A plan costs 2 Hours now and gives Capacity back, because a clear plan is less tiring than a vague worry.",
    "midterm.drop": "Dropping something buys Capacity, but the people who relied on you notice. Community falls.",
    "leap.mc": "Hosting well helps Community a little. You keep your evening, so Capacity is untouched.",
    "leap.qa": "Answering questions all weekend helps many people, so Community climbs. It costs 4 Hours.",
    "leap.all": "Taking every job, visible or not, builds the most Community. It also costs the most: 6 Hours and a big Capacity hit.",
    "systems.alone": "Carrying everything works until it doesn't. Capacity falls and Community suffers because you are stretched too thin to show up. Night Owl: late nights keep it going a little longer.",
    "systems.cut": "Dropping something protects your hours, but the people depending on it feel it. Trust and Community both fall.",
    "systems.share": "Sharing the load takes 3 Hours up front, then returns Capacity and Trust, and the team gets to own part of the work. Driven adds a small bonus: a goal makes handoffs clear."
  },
  tutorial: [
    { h: "Hours", t: "Each choice costs Hours. Each phase gives you a set number of Hours. If you use more Hours than you have, you lose Capacity." },
    { h: "Three numbers", t: "Staff Trust, Community Health and Capacity go from 0 to 100. Capacity is your energy. When Capacity is low, you get fewer Hours in the next phase, you gain less, and the heaviest choices are locked. When Trust is high, system work costs less. A shortcut now can cost you later." },
    { h: "Traits and epiphanies", t: "Some choices give you a trait. A trait adds a small bonus when it fits the moment. Some scenes end with an epiphany. An epiphany is a lesson you keep." },
    { h: "Receipts and no score", t: "Real records appear as you play. You can open the Receipts drawer at any time. There is no score and no wrong answer. At the end, you can compare your season with Matt's." },
    { h: "Short on time?", t: "In any scene, use \"What did Matt do?\" to skip to Matt's real choices for that phase. On the title screen, use \"Read it straight\" to read the whole season with no choices." }
  ],

  scenes: [
    {
      id: "moveIn", phase: 0, kind: "choice", title: "Move-In", date: "Aug 22, 6:00 AM", answers: [4],
      text: ["Move-in starts at 6:00 AM. You're covering JR and Spivey, your own section plus backup for the rest of the team."],
      options: [
        { id: "jr", label: "Start in JR", hours: 1, fx: { community: 4 }, tag: "people", result: "You start in JR and stay until things settle." },
        { id: "spivey", label: "Start in Spivey", hours: 1, fx: { community: 4 }, tag: "people", result: "You start with the first-years you know best." },
        { id: "float", label: "Float wherever you're needed", hours: 1, fx: { community: 4, trust: 3, capacity: -1 }, tag: "people", canon: true, result: "You bounce between JR and Spivey all day, helping residents and backing up your team." }
      ],
      epiphany: { name: "Involved", text: "You meet residents often, and they know you. That makes it easier to point them to resources and to pick up material for MocTalks." },
      receipts: [{ label: "Move-in shift", detail: "Worked Aug 22 from 6:00 AM through end of day across JR and Spivey.", source: "Matt's records" }]
    },
    {
      id: "calendar", phase: 0, kind: "choice", title: "The On-Call Calendar", date: "August", answers: [3],
      text: ["Every RA on staff, August through December, 134 shifts.", "As HRA you're the one making sure every night is covered and nobody gets stuck with back-to-back duty."],
      options: [
        { id: "backwards", label: "Start from the goal: no gaps, spacing rules first", hours: 3, fx: { trust: 3, capacity: -8 }, tag: "system", trait: { id: "driven", stat: "capacity", amt: 5, note: "Driven" }, canon: true, result: "You set the spacing rules first and then fill in names." },
        { id: "fast", sets: "rushedCalendar", label: "Fill it in quickly and fix problems later", hours: 1, fx: { trust: -4 }, tag: "task", result: "It's done fast. The spacing fixes pile up afterward." },
        { id: "twice", needs: { capacity: 40 }, label: "Build it twice to check it", hours: 4, fx: { trust: 5, capacity: -6 }, tag: "system", trait: { id: "overthinker", stat: "trust", amt: 3, note: "Overthinker" }, result: "Two versions, one keeper. It's solid and it took a while." }
      ],
      reveal: { then: "What Matt did: built the calendar for the whole team and kept revising it.", now: "The log shows 8+ spacing fixes this cycle and no unfilled days." },
      receipts: [
        { label: "On-call calendar", detail: "The full RA staff, 134 shifts, August through December. No unfilled days found in the logged calendar.", source: "On-call calendar" },
        { label: "Spacing fixes", detail: "8+ scheduling and spacing fixes logged this cycle.", source: "On-call calendar" }
      ]
    },
    {
      id: "swap", phase: 1, kind: "choice", title: "A Swap Request", date: "Sept 9", answers: [3],
      text: ["An RA needs Thursday, Sept 24 covered, and the request comes to you by text.", "You could set it up in a minute."],
      options: [
        { id: "quick", if: [{ flag: "rushedCalendar", fx: { trust: -3 }, note: "The rushed calendar is why this swap gets messy: Staff Trust -3" }], label: "Set up the swap and move on", hours: 1, fx: { trust: 2 }, tag: "task", result: "Done fast. Nobody checked what the new dates do to the calendar." },
        { id: "check", if: [{ flag: "rushedCalendar", hours: 1, note: "More to untangle after the rushed calendar: 1 Hour more" }], label: "Set it up, then check what it does to the calendar", hours: 2, fx: { trust: 4 }, tag: "system", trait: { id: "overthinker", stat: "trust", amt: 3, note: "Overthinker" }, canon: true, result: "The swap leaves one RA with two shifts four days apart. You flag it for a follow-up fix. Swaps now run through a Discord channel, and the emails copy Priscilla and the CD, so team leadership stays on the same page." }
      ],
      photo: { src: "assets/photos/SwapRequestsChannel.jpg", alt: "The swap-requests channel in the RA Discord, a list of dated swap posts", caption: "The swap-requests channel." },
      epiphany: { name: "Catch the Side Effect", text: "A swap isn't done until you've checked what else it changes." },
      receipts: [{ label: "Swaps handled", detail: "6 RA-submitted swap requests facilitated, including one where the swap created a spacing violation that was caught and flagged. Matt started a Discord channel for swap requests and sent the emails with Priscilla and the CD copied, to keep team leadership on the same page.", source: "Swap and coverage log" }]
    },
    {
      id: "ashley", phase: 1, kind: "beat", title: "Backing Up the Words", date: "Sept 20", answers: [1, 3],
      text: ["Sept 20. Ashley wins RA of the Month for August.", "The team celebrated her."],
      options: [{ id: "go", label: "Continue", hours: 0, fx: { trust: 5 }, tag: "people", canon: true, result: "" }],
      receipts: [{ label: "RA of the Month, August 2026", detail: "Ashley (JR-S) won RA of the Month for August.", source: "RA of the Month results" }]
    },
    {
      id: "show", phase: 1, kind: "choice", title: "Which Night Do You Show Up For?", date: "Fall", answers: [3],
      text: ["One evening this fall, three things want the same night.", "You're on call, IFC needs you, and an RA on your team is hosting a sorority event."],
      options: [
        { id: "both", needs: { capacity: 30 }, label: "Go to the event and keep the on-call phone on you", hours: 2, fx: { trust: 5, community: 3, capacity: -9 }, tag: "people", trait: { id: "encouraged", stat: "trust", amt: 4, note: "Encouraged" }, canon: true, result: "You're there and reachable. You tell people to get creative with how they handle problems, and to think about applying for HRA." },
        { id: "ifc", sets: "missedEvent", label: "Do IFC first and text your support", hours: 1, fx: { trust: 2 }, tag: "task", result: "IFC gets done. You miss the event." },
        { id: "rest", sets: "missedEvent", label: "Stay in", hours: 0, fx: { capacity: 10, trust: -3 }, tag: "task", result: "You get some rest. People notice who came." }
      ],
      reveal: { then: "What Matt did: went to RA events and involvements, including while on call, on top of 20 credit hours, other commitments and a social life.", now: "On Nov 27, an on-call day over Thanksgiving, he stayed on campus and checked in on the team, then spent the late night talking with the RAs who stayed." },
      receipts: [
        { label: "People first", detail: "Attended RAs' own events and involvements while on call, on top of 20 credit hours, other commitments and a social life.", source: "Matt's records" },
        { label: "Nov 27 check-in", detail: "On-call day over Thanksgiving: stayed on campus, checked in on the team as HRA and as a friend, and spent the late night talking with RAs who stayed.", source: "Matt's records" }
      ],
      photo: { src: null, alt: "Matt with Tyree, Lillian, Rose and Megan", caption: "With Tyree, Lillian, Rose and Megan." }
    },
    {
      id: "point", phase: 1, kind: "choice", title: "Point Them Somewhere", date: "Fall", answers: [1],
      text: ["A resident mentions something they're curious about.", "Residents know you by now, and you spend time in a few different worlds, so you can usually tell which one fits. Where do you send them?"],
      options: [
        { id: "sga", if: [{ flag: "missedEvent", fx: { community: -2 }, note: "People remember who was not there: Community Health -2" }], label: "Student Government", hours: 1, fx: { community: 5, trust: 3 }, tag: "people", trait: { id: "encouraged", stat: "community", amt: 2, note: "Encouraged" }, canon: true, canonResult: "You ask what they like first, then point them to whichever fits.", result: "They come to a meeting." },
        { id: "greek", if: [{ flag: "missedEvent", fx: { community: -2 }, note: "People remember who was not there: Community Health -2" }], label: "Greek life", hours: 1, fx: { community: 6, trust: 1 }, tag: "people", result: "They go to an info night." },
        { id: "esports", if: [{ flag: "missedEvent", fx: { community: -2 }, note: "People remember who was not there: Community Health -2" }], label: "Esports", hours: 1, fx: { community: 5, capacity: 2 }, tag: "people", result: "They check out the team." },
        { id: "ra", if: [{ flag: "missedEvent", fx: { community: -2 }, note: "People remember who was not there: Community Health -2" }], label: "Becoming an RA", hours: 2, fx: { community: 4, trust: 4 }, tag: "people", result: "You tell them what the job is really like and let them think about it." }
      ],
      epiphany: { name: "Matchmaker", text: "Being involved in a lot of places helps you see which one fits which person." },
      receipts: []
    },
    {
      id: "leap", phase: 1, kind: "choice", title: "Camp LEAP", date: "Oct 16–18", answers: [4],
      text: ["Camp LEAP. FSC is hosting a student leadership conference with 175+ attendees.", "You're assigned to host Friday's Opening Ceremony. Everything else is up to you."],
      photo: { src: "assets/photos/LEAP.jpg", alt: "Four RAs in Camp LEAP shirts next to a cardboard campsite display", caption: "Camp LEAP, Opening Ceremony day." },
      options: [
        { id: "mc", label: "Host the ceremony and head out", hours: 2, fx: { community: 4 }, tag: "task", result: "The ceremony goes well and you get your evening back." },
        { id: "qa", label: "Host, then answer questions around the conference", hours: 4, fx: { community: 8, trust: 3 }, tag: "people", result: "You spend the weekend pointing people where they need to go." },
        { id: "all", needs: { capacity: 40 }, label: "Host, answer questions, and help with set-up and take-down", hours: 6, fx: { community: 10, trust: 3, capacity: -14 }, tag: "people", canon: true, result: "You take whatever jobs come up, big or small, including the setup and cleanup." }
      ],
      receipts: [{ label: "Camp LEAP", detail: "Opening Ceremony host (Fri Oct 16, 175+ attendees), answered questions, and helped with set-up and take-down through the weekend.", source: "Matt's records" }]
    },
    {
      id: "midterm", phase: 1, kind: "choice", title: "The Midterm", date: "Late Oct", answers: [2], showIf: { stat: "capacity", max: 42 },
      text: ["You've been running on fumes, and it shows somewhere other than the hall.", "Your Macroeconomic Theory midterm comes back. It's the worst grade in the class."],
      options: [
        { id: "oneoff", label: "Call it a one-off and keep going", hours: 0, fx: { capacity: -4 }, tag: "task", result: "You tell yourself it's one exam. The same pace carries on, and the tiredness with it." },
        { id: "attack", label: "Make a real recovery plan", hours: 2, fx: { capacity: 3 }, tag: "system", canon: true, result: "You stop treating it as a one-off. You set a study cadence for the rest of the semester and go on the attack." },
        { id: "drop", label: "Drop something to make room", hours: 1, fx: { community: -4, capacity: 4 }, tag: "task", result: "You step back from some of what you were doing. You get the time. A few people notice you're not around." }
      ],
      epiphany: { name: "Go on the Attack", text: "A bad result is information. The answer is a plan, not a bigger sigh." },
      receipts: [{ label: "Macro midterm", detail: "Midterm came back as the worst grade in the class. Decided to build a recovery plan for the rest of the semester instead of treating it as a one-off.", source: "Matt's records" }]
    },
    {
      id: "systems", phase: 2, kind: "choice", title: "Mine to Carry", date: "November", answers: [2],
      text: ["As Head RA, you support a staff of sixteen. Outside ResLife you have SGA, IFC and esports, and each one comes with its own risks and rewards.", "Somewhere along the way you started treating every expectation as yours to carry alone. If something slipped, you figured you hadn't done enough."],
      options: [
        { id: "alone", label: "Carry all of it yourself", hours: 1, fx: { capacity: -12, community: -4 }, tag: "task", trait: { id: "nightowl", stat: "capacity", amt: 4, note: "Night Owl" }, result: "It works for a while. Then something small slips and you take it personally." },
        { id: "cut", label: "Drop something", hours: 1, fx: { trust: -4, community: -6 }, tag: "task", result: "One area gets less than it should." },
        { id: "share", label: "Hand pieces to the team and check in", hours: 3, fx: { capacity: 6, trust: 3, community: 4 }, tag: "people", trait: { id: "driven", stat: "capacity", amt: 4, note: "Driven" }, canon: true, result: "You hand pieces to the team, set up check-ins, and stop treating every miss as yours." }
      ],
      reveal: { then: "At first: you carried every expectation alone, and took every slip personally.", now: "Now: being a role model doesn't mean doing everything myself. It means trusting my team to do it alongside me." },
      epiphany: { name: "Trust the Team", text: "Being a role model doesn't mean doing everything myself. It means trusting my team to do it alongside me." },
      receipts: [{ label: "Shared load", detail: "Moved from carrying every expectation alone to handing off and checking in, with the on-call calendar, trackers and logs as the structure.", source: "Matt's records" }]
    },
    {
      id: "lan", phase: 2, kind: "choice", title: "LAN Weekend", date: "Nov 14\u201315", answers: [2],
      text: ["The PBC LAN is this weekend, and it's also the weekend of RA health and safety inspections.", "Your room has laundry on the floor. Cleaning it takes time you'd otherwise give the team at the event."],
      photo: { src: "assets/photos/EsportsLanNov13.jpg", alt: "Matt in a headset and team jersey playing at a LAN event", caption: "PBC LAN weekend." },
      options: [
        { id: "clean", label: "Clean the room first and give the LAN what's left", hours: 1, fx: { trust: 2, community: -2, capacity: -3 }, tag: "task", result: "Your room passes. You make the LAN in pieces, and the team sees the gaps." },
        { id: "split", label: "Do a quick clean, then head to the LAN", hours: 2, fx: { trust: 1, community: 1, capacity: -5 }, tag: "system", result: "You clean what you can in a hurry and get to the event a little behind." },
        { id: "event", needs: { capacity: 30 }, label: "Put every free hour into the LAN", hours: 3, fx: { trust: -2, community: 4, capacity: -6 }, tag: "people", canon: true, result: "You give the event all your free time. The laundry stays on the floor, and the room fails inspection." }
      ],
      receipts: [{ label: "LAN weekend", detail: "The PBC LAN fell on the same weekend as RA health and safety inspections. Matt chose to put his free time into the event and failed the inspection over laundry on the floor.", source: "Matt's records" }]
    },
    {
      id: "drill", phase: 2, kind: "choice", title: "Drill Night", date: "Nov 17", answers: [3],
      text: ["Fire drill night, 7 to 9 PM. Priscilla made the first one back on Oct 13. This one is yours to be at.", "It's also the night of your NECC playoff opener, and it's a Tuesday, so the RA team meeting slot is in the way too."],
      options: [
        { id: "match", label: "Trust the team with the drill and go to the match", hours: 1, fx: { community: -2, capacity: 2 }, tag: "task", result: "You get to the match on time. The drill goes on without you, and you hear about it afterward." },
        { id: "quiet", label: "Be there, but stay in the background", hours: 2, fx: { trust: 1, capacity: -2 }, tag: "system", result: "You're present and mostly out of the way. It's fine, and it's not much more than that." },
        { id: "help", label: "Be there, help run it, and float around Spivey", hours: 2, fx: { trust: 3, community: 2, capacity: -4 }, tag: "system", trait: { id: "driven", stat: "capacity", amt: 2, note: "Driven" }, canon: true, result: "You help facilitate, float around Spivey, and help write a few incident reports along the way." }
      ],
      receipts: [{ label: "Fire drills", detail: "Two drills this fall, about 7 to 9 PM each. Priscilla made the first on Oct 13. Matt made the second on Nov 17, helped facilitate, floated around Spivey and helped write a few incident reports.", source: "Matt's records" }]
    },
    {
      id: "martins", phase: 2, kind: "beat", title: "Tea and Social", date: "Nov 30", answers: [4],
      text: ["You and three fellow RAs go to a tea and social with President Jeremy P. Martin and Tia Martin.", "You talk ResLife and campus with the other student leaders there.", "A shuttle to the Walk to End Alzheimer's comes up in the conversation. It ends up running, with roughly a shuttle-full of students, athletes and two Mocettes."],
      photo: { src: "assets/photos/AtTheMartins.jpg", alt: "RAs and student leaders gathered in a living room at the tea and social", caption: "Tea and social, Nov 30." },
      options: [{ id: "go", label: "Continue", hours: 0, fx: { trust: 2, community: 3 }, tag: "people", canon: true, result: "" }],
      receipts: [{ label: "Tea and social", detail: "Nov 30: met with President Martin, Tia Martin and student leaders about ResLife and campus. A student shuttle to the Walk to End Alzheimer's was discussed there and later ran, carrying roughly a shuttle-full of students, athletes and two Mocettes.", source: "Matt's records" }]
    },
    {
      id: "dec1", phase: 2, kind: "choice", title: "Round 2", date: "Dec 1", answers: [2],
      text: ["It's the Tuesday of dead week. Your NECC Round 2 match is at 8 PM, and the RA team meeting runs 7 to 9.", "You've told your CD ahead of time that you'll have to leave."],
      options: [
        { id: "skip", label: "Skip the meeting", hours: 0, fx: { trust: -4 }, tag: "task", result: "You warm up on time. The team notices the empty seat." },
        { id: "stay", label: "Stay until a natural break, then go", hours: 1, fx: { trust: 3, capacity: -3 }, tag: "people", result: "You wait for a good stopping point and leave a little later than you'd like. You warm up in a rush." },
        { id: "leave", label: "Leave when it's time", hours: 1, fx: { trust: -1, capacity: -3 }, tag: "task", canon: true, result: "You'd told them ahead of time. You still left abruptly, and it stayed with you afterward." }
      ],
      epiphany: { name: "Say It Ahead, Then Leave Well", text: "Telling people ahead of time is the part that works. How you leave is the part that's still yours to get right." }
    },
    {
      id: "dec8", phase: 2, kind: "choice", title: "The Finals", date: "Dec 8", answers: [3],
      text: ["The NECC finals against Full Sail Armada are at 8 PM. Your community event is the same evening.", "Most of the time, a conflict like this wasn't a real problem, because you'd talked it through with your CD on the schedule ahead of time."],
      options: [
        { id: "warm", label: "Skip the event and head straight to warm up", hours: 1, fx: { community: -3, capacity: 2 }, tag: "task", result: "You're ready and focused. The community event goes on without you." },
        { id: "stay", label: "Stay at the event until 30 minutes before the game", hours: 1, fx: { community: 4, capacity: -2 }, tag: "people", canon: true, result: "You're at the event until about 30 minutes before the match, then go. FSC finishes second." },
        { id: "all", label: "Stay for the whole event and join late", hours: 1, fx: { community: 5, trust: -2, capacity: -4 }, tag: "people", result: "You stay until the end and arrive with no time to spare. The team feels it." }
      ],
      receipts: [{ label: "Tuesday conflicts", detail: "RA team meetings and NECC matches shared Tuesday evenings. Conflicts were handled by communicating ahead of time with the CD. Dec 1: left the meeting for the Round 2 match despite telling them in advance. Dec 8: stayed at the community event until 30 minutes before the finals.", source: "Matt's records" }]
    },
    {
      id: "memory", phase: 2, kind: "beat", quiet: true, title: "The Part That Stuck", date: "Oct 23", answers: [5],
      text: [
        "Back to October 23.",
        "Wii Party 3 with Tyree, Priscilla and Asher, then a McDonald's run at 12 AM. Everyone ordered their favorite, and you got three McChickens.",
        "Somewhere in there, Tyree says you and Priscilla were part of why he applied for HRA.",
        "He tells you more over Thanksgiving. You feel warm about it."
      ],
      photo: { src: "assets/photos/McDonaldsRun.jpg", alt: "Four friends crammed in a car making faces at the camera", caption: "#TheBestCommunity #JRSonTop" },
      options: [{ id: "go", label: "Continue", hours: 0, fx: { trust: 2, community: 3 }, tag: "people", canon: true, result: "" }],
      receipts: [{ label: "Oct 23, late night", detail: "Wii Party 3 and a 12 AM McDonald's run with Tyree, Priscilla and Asher.", source: "Matt's records" }]
    }
  ],
  whyReturn: "Last year, Spivey 215–222 was home to eight scholar-athletes and a future international banker, robotics engineer, and rock band manager. This year, Spivey 101–109 is home to six scholar-athletes, two future Sigma Chis, a future software engineer and school principal, and a few students still figuring things out. For the next few years, Florida Southern is home for all of them. They shape this school, for better or worse, and it shapes them. Getting to play a small part in that exchange is what I'd come back for, and I'd like to carry it into a new space, with students further along, so I've seen the full range before I graduate. I've been lucky with the team and CDs around me, and that is a big part of why a good year feels possible.",
  stillNotSolved: "Trying to be there for everyone, to watch out for others and care for them, means being unable to be there for someone else. That comes with pros and cons.",
  epilogue: [
    "Over the past few weeks, applicants have told me how excited they are to interview and to move on to the next stage.",
    "Being an RA shaped my experience as a student here, and being able to set others on that path was surreal."
  ],
  referral: {
    headline: "Seeing that I had a role to play in getting people to apply was satisfying.",
    jo: "Congrats to @Matt for the most RA Application referrals!",
    note: "Recognition from Jo, posted on Discord."
  }
};
if (typeof module !== "undefined") module.exports = STORY;

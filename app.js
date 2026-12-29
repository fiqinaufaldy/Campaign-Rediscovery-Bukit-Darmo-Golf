/* =========================================================
   Bukit Darmo Golf — Creative Brief & Plan
   Interactive Single-Page Workspace (localStorage v3)
   ========================================================= */

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const STORAGE_KEYS = {
  themes: 'bdg-v17-themes',
  briefs: 'bdg-v17-briefs',
  milestones: 'bdg-v17-milestones',
  themeDirtyIds: 'bdg-v17-theme-pending-sync',
};
 
const PHOTO_PRESETS = {
  golfExperience: 'assets/golf-experience.webp',
  golfBrief1: 'assets/friendly-rivalry-real-bragging-rights.webp', golfBrief2: 'assets/2-ba-golfers-vs-1-pro.webp', golfBrief3: 'assets/guess-the-yardage.webp', golfBrief4: 'assets/risk-it-or-play-it-safe.webp', golfBrief5: 'assets/mystery-club-challenge.webp',
  rangeTheme: 'assets/driving-range-experience.webp', golfExperience: 'assets/golf-experience.webp',
  golfBrief1: 'assets/friendly-rivalry-real-bragging-rights.webp', golfBrief2: 'assets/2-ba-golfers-vs-1-pro.webp', golfBrief3: 'assets/guess-the-yardage.webp', golfBrief4: 'assets/risk-it-or-play-it-safe.webp', golfBrief5: 'assets/mystery-club-challenge.webp',
  rainStory: 'assets/the-rain-story.webp',
  differentTheme: 'assets/the-things-that-make-us-different.webp',
  finaleTheme: 'assets/the-finale.webp',
  finaleBrief1: 'assets/what-brings-you-back.webp',
  finaleBrief2: 'assets/why-we-keep-coming-back.webp',
  finaleBrief3: 'assets/more-than-what-you-see.webp',
  finaleBrief4: 'assets/its-never-just-a-game.webp',
  finaleBrief5: 'assets/this-is-bukit-darmo-golf.webp',
  moreBrief1: 'assets/little-wonders-of-bukit-darmo-golf.webp',
  moreBrief2: 'assets/well-connected-more-to-experience.webp',
  moreBrief3: 'assets/more-to-the-course.webp',
  moreBrief4: 'assets/picture-perfect-moments.webp',
  moreBrief5: 'assets/your-golf-event-starts-here.webp',
  range1: 'assets/a-fresh-look-for-your-next-practice.webp', range2: 'assets/your-next-golf-hangout.webp', range3: 'assets/every-golfer-starts-somewhere.webp', range4: 'assets/make-every-swing-count.webp', range5: 'assets/every-golf-group-has-one.webp',
  rainBrief1: 'assets/back-to-the-course.webp', rainBrief2: 'assets/while-the-rain-falls.webp', rainBrief3: 'assets/dont-let-the-rain-ruin-your-game.webp', rainBrief4: 'assets/the-hands-behind-the-course.webp', rainBrief5: 'assets/what-happens-beneath-the-green.webp',
};
const briefPhotoKey = brief => brief?.photo || 'course';
const briefPhotoSource = brief => PHOTO_PRESETS[briefPhotoKey(brief)] || (brief?.photo && /^[a-f0-9-]+\.(jpg|png|webp|gif|avif)$/.test(brief.photo) ? `http://127.0.0.1:4179/photo/${encodeURIComponent(brief.photo)}` : PHOTO_PRESETS.course);
const briefPhotoMarkup = brief => {
  const a = brief?.photoAdjust || {};
  return `<img class="photo-image" src="${esc(briefPhotoSource(brief))}" alt="${esc(brief?.title || 'Campaign brief photo')}" loading="lazy" style="object-fit:${a.fit === 'contain' ? 'contain' : 'cover'};object-position:${Number(a.x ?? 50)}% ${Number(a.y ?? 50)}%;aspect-ratio:${a.ratio === 'original' ? 'auto' : esc(a.ratio || '16/9')};transform:scale(${Math.max(1, Math.min(3, Number(a.zoom) || 1))})">`;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

const SEED_BRIEFS = [
  {
    id: 'b1',
    themeId: 'rain',
    order: 1,
    title: 'Back to the Course',
    cat: 'Golf Experience / Cinematic',
    duration: '30–60 SEC',
    status: 'Ready',
    startMonth:1, spanMonths:2,
    storyFocus: 'The first swing after Golf Operations reopens the course.',
    summary: 'Capture the anticipation as golfers wait out a shower at Bukit Darmo Golf, then the joy of picking up their round once Golf Operations gives the all-clear.',
    concept: 'The Game Continues After the Rain',
    hook: 'Remember that first swing after the rain?',
    key: 'Fresh fairways, cooler air, and the joy of picking up where you left off.',
    objective: 'Build excitement around the experience of returning to a refreshed golf course after rainfall.',
    ost: 'After the Rain, the Game Goes On.',
    cta: 'Rediscover the Joy of Golf at Bukit Darmo Golf.',
    focus: [
      ['Siren Sends Us In', 'Open on black with a brief weather siren. Show the golfers returning from the course to shelter.'],
      ['Rain Sweeps the Fairway', 'From shelter, show heavy rain sweeping across the empty fairway and water splashing on the green as the rain eases.'],
      ['All Clear to Play', 'Show Golf Operations inspecting the course and giving the group the all-clear to resume play.'],
      ['First Swing After Rain', 'Follow the same golfer back to the ball for the first swing; end on the group picking up their round.'],
    ],
    visual: [
      'Open with rain on the roof and quiet glances between the golfers.',
      'Let the first strike of the ball cue the shift to a brighter, faster edit.',
      'Pair close-ups of the group with a wide view of the same fairway at BDG.',
    ],
    safety: [
      'Stop play and filming in exposed areas when the weather alarm sounds. Film the wait only from shelter.',
      'Show the actual clearance from Golf Operations after inspection. Resume play and course filming only when authorized.',
    ],
    photo: 'rainBrief1',
  },
  {
    id: 'b2',
    themeId: 'rain',
    order: 2,
    title: 'While the Rain Falls',
    cat: 'Cinematic / Golf Experience',
    duration: '30–45 SEC',
    status: 'Ready',
    startMonth:1, spanMonths:2,
    storyFocus: 'The sounds of a round at BDG in a light drizzle.',
    summary: 'Explore the quieter side of golf at Bukit Darmo Golf through rain tapping on an umbrella, soft footsteps, and the sound of a putt during a round in light drizzle, with play and filming approved by Golf Operations.',
    concept: 'The Beauty of Golf in a Light Drizzle',
    hook: 'What does Bukit Darmo Golf look like in a light drizzle?',
    key: 'A little rain changes the rhythm of the game.',
    objective: 'Show the calm beauty of playing golf at Bukit Darmo Golf in a light drizzle, when Golf Operations confirms conditions are safe.',
    ost: 'A Different View. The Same Love for Golf.',
    cta: "What's your favorite moment on the course?",
    focus: [
      ['Rain on the Umbrella', 'Start close on the canopy and let the first few drops fill the soundtrack.'],
      ['Footsteps on the Fairway', 'Track two golfers walking together, then cut to their shoes brushing the grass.'],
      ['The Putt', 'Follow the tap of the putter, the roll of the ball, and the sound as it drops into the cup.'],
      ['A Shared Moment', 'Hold on a quiet laugh between playing partners as the sound of rain returns.'],
    ],
    visual: [
      'Open with close-ups of raindrops on an umbrella and leaves, then reveal golfers moving through the fairway.',
      'Capture the textures of wet grass and greens with natural light and gentle camera movement.',
      'Move from intimate details to one wide shot that shows the calm beauty and setting of Bukit Darmo Golf.',
      'Keep natural rain and course ambience soft beneath the visuals.',
    ],
    safety: [
      'Film only in light drizzle when Golf Operations has approved both play and filming.',
      'Stop and seek shelter at any warning or sign of unsafe conditions, including lightning, strong winds, or hazardous standing water.',
    ],
    photo: 'rainBrief2',
  },
  {
    id: 'b3', themeId: 'rain', order: 3, title: "Don't Let the Rain Ruin Your Game",
    cat: 'Educational / Golf Tips', duration: '60–90 SEC', status: 'Ready', startMonth:1, spanMonths:2,
    storyFocus: 'Four practical tips for a round in wet conditions.',
    summary: 'Share four practical tips for a round in light rain: prepare the right gear, keep the grip dry, check footing, and adjust club choice for wet-turf rollout. Film and play only when Golf Operations confirms conditions are safe.',
    concept: 'Tips and Strategies for Playing Golf in Wet Conditions',
    hook: 'Wet fairways, slippery grips, and unpredictable shots. What should you do differently?',
    key: 'When conditions change, your preparation and decisions should change too.',
    objective: 'Give golfers practical, pro-verified guidance for a safe round in light rain, only when Golf Operations approves play and filming.',
    ost: 'Play Smart in Wet Conditions.',
    cta: 'Save These Tips for Your Next Round.',
    focus: [
      ['Prepare Your Essentials', 'Before the round, pack a spare towel, rain glove, umbrella, and waterproof bag cover. Show how each item is stored and kept within reach.'],
      ['Keep Your Grip Dry', 'Show the golfer wiping moisture from the grip before a shot and using a rain glove when needed.'],
      ['Watch Your Footing', 'Have a golf pro demonstrate a balanced stance and how to check stable footing before a shot. Use an approved practice area; do not simulate a slip.'],
      ['Adjust Your Distance', 'Mark where the ball lands and stops, then ask a golf pro how the actual lie and wet-turf rollout affect club choice for this shot. Keep the guidance specific to the demonstrated conditions.'],
    ],
    visual: [
      'Give each tip a number and a short label as the demonstration begins.',
      'Use two markers for landing and stopping points, then cut to the pro explaining the shot.',
      'End on a four-item checklist viewers can pause and save.',
    ],
    safety: [
      'Have a golf professional verify each tip and demonstrate the shot on an approved practice area.',
      'Follow Golf Operations guidance. Stop during warnings or unsafe weather, and never stage a slip or a risky swing.',
      'Keep golfers, crew, and equipment on stable footing. Protect cameras and batteries from water, and keep cables away from wet walkways and swing areas.',
    ],
    photo: 'rainBrief3',
  },
  {
    id: 'b4',
    themeId: 'rain',
    order: 4,
    title: 'The Hands Behind the Course',
    cat: 'Storytelling / Human Interest',
    duration: '30–45 SEC',
    status: 'Ready',
    startMonth:1, spanMonths:2,
    storyFocus: 'One grounds crew member shows an after-rain check and how it helps keep the course ready.',
    summary: 'Follow one member of the Bukit Darmo Golf maintenance team during a real after-rain inspection. Show one task and how it supports the course, making clear that this member represents the wider team.',
    concept: 'The People Who Keep the Course Ready',
    hook: 'Who makes sure the course is ready before your first swing?',
    key: 'Behind every round is a team that cares for every detail.',
    objective: 'Build appreciation for the maintenance team by showing one member’s verified after-rain task and how the work supports the course golfers return to.',
    ost: 'Before Your First Swing, Their Work Has Already Begun.',
    cta: 'Get to Know the People Behind Your Round.',
    focus: [
      ['Meet the Crew Member', 'Introduce one grounds crew member by name and role as they prepare for a real post-rain check. Make clear they are part of the wider maintenance team.'],
      ['The First Check', 'Show the actual first check after rain and the condition they assess. Confirm the task and explanation with Golf Operations.'],
      ['A Detail Golfers Miss', 'Film the crew member performing that task, then use one concise line to explain how it supports a course condition golfers rely on.'],
      ['Through Their Eyes', 'Return to the same patch of fairway in a wide shot as the crew member moves on.'],
    ],
    visual: [
      'Open on working hands, then reveal the face and name of the person behind them.',
      'Use one short, single-sentence interview answer over matching work footage to keep the story within 30–45 seconds.',
      'Keep natural voices and tool sounds clear. End on the course from the crew member’s viewpoint.',
    ],
    safety: [
      'Get permission to film the crew member and their work. Follow the team’s post-rain access instructions and do not interrupt active maintenance.',
      'Film from a safe distance around moving equipment, water, and wet or sloped ground; keep the crew and filming team on stable footing.',
      'Show real tasks and confirm the explanation with Golf Operations before publication.',
    ],
    photo: 'rainBrief4',
  },
  {
    id: 'b5',
    themeId: 'rain',
    order: 5,
    title: 'Where Does the Rain Go?',
    cat: 'Educational / Documentary',
    duration: '30–45 SEC',
    status: 'Ready',
    startMonth:1, spanMonths:2,
    storyFocus: 'The route rainwater takes through the drainage system at BDG.',
    summary: 'Trace rainwater from a recognizable area of the course to a confirmed drainage destination. Use verified locations, real footage, a simple diagram for hidden sections, and an Operations explanation.',
    concept: 'Following the Journey of Rainwater',
    hook: 'When rain falls on a golf course, where does all that water end up?',
    key: 'What happens beneath the surface plays an important role in caring for the course above.',
    objective: 'Help viewers understand how Bukit Darmo Golf manages rainwater and why drainage matters for course maintenance.',
    ost: 'Follow the Journey of Rainwater.',
    cta: 'What part of the course would you like us to explore next?',
    focus: [
      ['Where the Rain Lands', 'Open on drops hitting one recognizable stretch of turf at Bukit Darmo Golf.'],
      ['Where Water Enters', 'Follow the water to a drainage point identified by Golf Operations. Show it in relation to the turf.'],
      ['Follow the Flow', 'Trace the route with real footage at accessible, verified points. Use a labeled diagram to connect sections hidden from view.'],
      ['Where It Ends Up', 'Show the confirmed destination. Ask Operations to explain one verified way the route supports course maintenance.'],
    ],
    visual: [
      'Build a clear visual route from the course surface to the confirmed destination. Use a diagram to represent sections that cannot be filmed directly.',
      'Match each verified point in the diagram to a real landmark in the footage, and label the entry point and destination.',
      'Have an Operations team member explain the route and its maintenance relevance in everyday language. Return to the opening view for the close.',
    ],
    safety: [
      'Confirm the route, destination, and illustrations with Golf Operations before publication.',
      'Film only from approved locations. Stay out of drains and restricted areas.',
      'Avoid unverified claims about drainage capacity, recovery time, or when play can resume.',
    ],
    photo: 'rainBrief5',
  },
  { id:'r201', themeId:'morning', order:1, title:'A Fresh Look for Your Next Practice', cat:'Facility Renovation / Facility Showcase', duration:'30–60 SEC', status:'Ready', startMonth:2, spanMonths:2, storyFocus:'Reveal the verified updates, then show the refreshed range in use.', summary:'Show what has changed at the driving range through verified renovation details and matching before-and-after angles when archive footage exists. End with golfers using the refreshed space.', concept:'A Fresh Look for Practice', hook:'The driving range has a fresh look. What changed?', key:'A closer look at the updates behind your next practice at Bukit Darmo Golf.', objective:'Help viewers recognize the confirmed facility improvements and picture their next session at the range.', ost:"See What's New at the Driving Range.", cta:'Plan your next practice at Bukit Darmo Golf.', focus:[['Before and After','Pair archived footage with matching current angles; skip the comparison if no usable footage exists.'],['Updated Details','Show only confirmed improvements, including the walls, grass areas, and Sultan carpet.'],['Practice in Progress','Show golfers using the range naturally, with permission and without disrupting other visitors.'],['The Full Reveal','Finish with a wide view of the updated facility in use.']], visual:['Confirm every renovation item and material name with Operations before filming.','Match camera angles for before-and-after shots when archive footage exists; otherwise move from verified details to a wide reveal.','Film only in approved areas and protect visitor privacy.'], safety:['Confirm the renovation scope and material names with Operations.','Film with range approval, obtain consent from featured participants, and avoid disrupting visitors.'], photo:'range1' },
  { id:'r202', themeId:'morning', order:2, title:'Your Next Golf Hangout', cat:'Golf Lifestyle / Social Experience', duration:'30–60 SEC', status:'Ready', startMonth:2, spanMonths:2, storyFocus:'Friends practice together and enjoy the moments between swings.', summary:'Follow a group of friends through a relaxed range session: arriving, taking turns, encouraging one another, and sharing a moment between swings.', concept:'A Range Session with Friends', hook:'Looking for a new way to spend time with your friends?', key:'A driving range visit can be about more than practice—it can be time together.', objective:'Show the range as a welcoming group outing for golfers with different experience levels.', ost:'More Than Practice. Time Together.', cta:'Bring your friends for a session at the Bukit Darmo Golf Driving Range.', focus:[['Meet at the Range','Show friends arriving and settling in before the first shot.'],['Take Your Turn','Let each person try at their own pace and encourage one another.'],['Between the Swings','Capture natural conversation, laughter, and small celebrations.'],['One More Together','Close on the group sharing a final moment after practice.']], visual:['Keep performances relaxed and capture genuine interactions between turns.','Balance wide group shots with close-ups of encouragement and reactions.','Show a range session as social and welcoming without implying that golf skill is required to join.'], safety:['Coordinate participants, filming times, and bay access with Golf Operations.','Keep all participants behind the active hitting line and avoid disrupting other visitors.'], photo:'range2' },
  { id:'r203', themeId:'morning', order:3, title:'Every Golfer Starts Somewhere', cat:'Golf Introduction / Beginner Experience', duration:'30–60 SEC', status:'Ready', startMonth:2, spanMonths:2, storyFocus:'A welcoming first range session, from basic setup to a first swing.', summary:'Follow a beginner through a first range visit: learn a simple setup, receive one clear tip, try a first swing, and enjoy a small step forward.', concept:'Everyone Has a First Swing', hook:'Trying golf for the first time? Start with one swing.', key:'A welcoming first session makes golf easier to try.', objective:'Make first-time practice feel approachable through simple steps and patient instructor support.', ost:'Your First Swing Starts Here.', cta:'Visit Bukit Darmo Golf and try your first swing.', focus:[['First Visit','Introduce the beginner and the range in a welcoming way.'],['Set Up Simply','Show equipment basics and one easy setup cue.'],['The First Swing','Capture the attempt and a clear instructor tip.'],['A Small Step Forward','End with genuine progress or enjoyment, not a perfect-shot promise.']], visual:['Keep instructions short, practical, and easy for a first-timer to follow.','Show genuine reactions and the instructor’s guidance without staging a perfect result.','Use clear close-ups of setup and a wide shot that establishes the range.'], safety:['Have an instructor supervise and verify all golf guidance.','Use an approved bay, follow range rules, and protect nearby visitors from the swing area.'], photo:'range3' },
  { id:'r204', themeId:'morning', order:4, title:'Make Every Swing Count', cat:'Golf Education / Practice Tips', duration:'45–60 SEC', status:'Ready', startMonth:2, spanMonths:2, storyFocus:'Simple steps for a more focused range session.', summary:'Turn a range visit into a focused routine: warm up, choose a target, repeat a manageable shot, and review one takeaway.', concept:'Practice with a Clear Plan', hook:'Do you arrive at the range with a plan?', key:'A clear target and repeatable routine make practice more intentional.', objective:'Share practical, instructor-verified tips golfers can use during a safe and focused practice session.', ost:'Practice with a Purpose.', cta:'Save this routine for your next range visit.', focus:[['Warm Up First','Start with easy swings and prepare for the session.'],['Pick a Target','Choose one visible target before each set of shots.'],['Repeat the Routine','Use the same simple setup and focus on solid contact.'],['Keep One Takeaway','Finish by noting one thing to carry into the next session.']], visual:['Number each tip and show the action before adding a short label.','Use one instructor to demonstrate each step in a clear, consistent frame.','Keep the advice practical; avoid promising a guaranteed score or distance improvement.'], safety:['Have a golf professional verify every tip and demonstration.','Film in an approved bay, follow range rules, and keep equipment and participants clear of active swings.'], photo:'range4' },
  { id:'r205', themeId:'morning', order:5, title:'Every Golf Group Has One', cat:'Golf Entertainment / Relatable Comedy', duration:'25–45 SEC', status:'Ready', startMonth:2, spanMonths:2, storyFocus:'Four playful characters bring a familiar golf group to life.', summary:'A light, affectionate sketch of four familiar range personalities: the Perfectionist, Power Hitter, Coach, and Chill One. Invite viewers to choose which one feels like them.', concept:'Every Group Has Its Characters', hook:'Which one shows up in your golf group?', key:'Different personalities make a shared range session more fun.', objective:'Create relatable entertainment that invites comments without putting any golfer down.', ost:'Which Golfer Are You?', cta:'Tag your golf group and pick your type.', focus:[['The Perfectionist','Adjusts the setup, tries again, and checks one more time.'],['The Power Hitter','Gets most excited when a shot flies long.'],['The Coach','Offers a tip after checking that it is welcome.'],['The Chill One','Enjoys the session without tracking every shot.'],['All Together','Bring the group together for a warm, playful finish.']], visual:['Keep the humor affectionate and based on familiar habits, never on a person’s appearance or ability.','Use brief character labels, quick transitions, and natural reactions.','End with a simple audience prompt asking which character they recognize.'], safety:['Use consenting participants and keep all character actions clearly staged and safe.','Film only in approved bays; never stage a swing across another person or into a restricted area.'], photo:'range5' },
  { id:'g301', themeId:'perfect', order:1, title:'Friendly Rivalry, Real Bragging Rights', cat:'Golfer Circle / Golf Lifestyle / Entertainment', duration:'30–60 SEC', status:'Ready', startMonth:4, spanMonths:1, storyFocus:"Friendly rivalry and banter among friends.", summary:"A little banter turns into a contest as friends compare scorecards. The final score decides who gets bragging rights until the next round.", concept:"When Friends Become Rivals", hook:"A casual round turns serious when the scorecard comes out. Who will come out on top?", key:"A little friendly competition makes every round with friends more fun.", objective:"Capture the friendship, playful competition, and spontaneous reactions that make a round with friends memorable.", ost:"Friends on the Course. Rivals on the Scorecard.", cta:"Tag the friend who always turns a casual round into a competition.", focus:[["Just Another Round","Friends arrive, warm up, and joke before teeing off."],["The Challenge Begins","Catch one friend challenging the others as the scorecard comes out."],["Every Stroke Counts","Pair a crucial putt with the group’s nervous looks and teasing."],["The Last Laugh","Reveal the score, the celebration, and a joke about a rematch."]], visual:["Cut from relaxed warm-ups to close-ups of the scorecard as the rivalry builds.","Keep the banter audible and hold on the group’s reactions after key shots."], safety:["Confirm the scoring rules and how the winner will be determined before filming.","Keep the rivalry playful and authentic. Do not stage unsafe swings or pressure participants."], photo:'golfBrief1', translations:{"id":{"storyFocus":"Persaingan seru dan candaan antarteman.","summary":"Tampilkan bagaimana permainan santai berubah jadi persaingan saat para sahabat mulai mencatat skor. Ikuti candaan, ketegangan saat melakukan putt penentu, dan hasil akhir yang bisa dibanggakan sampai putaran berikutnya.","concept":"Saat Teman Jadi Lawan","hook":"Permainan santai berubah serius begitu skor mulai dihitung. Siapa yang bakal unggul?","key":"Persaingan kecil membuat setiap putaran bersama teman semakin seru.","objective":"Tampilkan keakraban, persaingan seru, dan reaksi spontan yang membuat satu putaran bersama teman begitu berkesan.","ost":"Teman di Lapangan. Saingan di Kartu Skor.","cta":"Tandai teman yang selalu mengubah permainan santai jadi pertandingan.","focus":[["Putaran Santai Bersama Teman","Rekam para sahabat saat tiba, pemanasan, dan bercanda sebelum pukulan pertama."],["Tantangan Pun Dimulai","Tangkap momen ketika seorang pemain mengajak temannya beradu skor."],["Setiap Pukulan Berarti","Padukan putt penting dengan ekspresi tegang dan godaan teman."],["Tawa di Akhir Permainan","Tampilkan skor akhir, selebrasi, dan candaan soal tanding ulang."]],"visual":["Beralih dari pemanasan santai ke detail kartu skor saat persaingan memanas.","Pertahankan suara candaan dan beri waktu untuk melihat reaksi kelompok setelah pukulan penting."],"safety":["Pastikan aturan skor dan cara menentukan pemenang sebelum syuting.","Jaga persaingan tetap seru dan alami. Jangan mengarahkan ayunan yang berbahaya atau menekan peserta."]}}},
  { id:'g302', themeId:'perfect', order:2, title:'Two Golfers vs. One Pro', cat:'Golf Challenge / Competitive Entertainment', duration:'60–90 SEC', status:'Ready', startMonth:4, spanMonths:1, storyFocus:"Two golfers put their teamwork to the test against a pro.", summary:"Two golfers team up against a professional. In a scramble format, they both hit, choose the best position, and play the next shot from there. Follow the score to the final result.", concept:"Teamwork vs. Professional Skill", hook:"Two golfers. One pro. Can teamwork win?", key:"Teamwork can create better shot options, but the result is decided on the course.", objective:"Build excitement around the contrast between teamwork and professional expertise.", ost:"2 vs. 1 — Teamwork vs. Skill", cta:"Who would you team up with to take on a pro?", focus:[["Meet the Players","Introduce the two teammates and their professional opponent."],["Rules of Play","Both teammates hit, pick the better position, then both play from there. The pro plays one ball. Lowest score wins."],["Teamwork in Action","Show the pair discussing which ball to use, then cut to the pro’s response."],["The Deciding Shot","Show the score before a crucial shot and hold for the result."],["The Final Score","Compare the totals and capture both sides’ reactions."]], visual:["Highlight the selected ball and show where both teammates play next.","Update the scoreboard after each hole. Cut between team discussions and the pro’s reactions."], safety:["Confirm the scramble format, number of holes, scoring, and tie rules.","Keep the camera crew clear of active shots and pause filming if play or course conditions become unsafe."], photo:'golfBrief2', translations:{"id":{"storyFocus":"Kerja sama dua golfer menghadapi keahlian seorang profesional.","summary":"Dua pegolf bekerja sama menghadapi seorang profesional. Dalam format scramble, keduanya memukul lalu memilih posisi bola terbaik untuk pukulan berikutnya. Ikuti skor hingga hasil akhir.","concept":"Kerja Sama Tim vs. Keahlian Profesional","hook":"Dua golfer. Satu profesional. Bisakah kerja sama tim membawa kemenangan?","key":"Kerja sama tim bisa memberi pilihan pukulan lebih baik, tetapi hasilnya tetap ditentukan di lapangan.","objective":"Bangun ketegangan lewat adu strategi tim melawan keahlian pegolf profesional.","ost":"2 vs. 1 — Kerja Sama vs. Keahlian","cta":"Siapa yang kamu ajak satu tim untuk melawan pegolf profesional?","focus":[["Kenali Para Pemain","Perkenalkan kedua rekan setim dan pegolf profesional yang mereka hadapi."],["Kenali Aturan Main","Keduanya memukul lalu memilih posisi bola terbaik. Keduanya memukul lagi dari sana. Sang profesional memainkan bolanya sendiri. Skor terendah menang."],["Saat Tim Beraksi","Rekam diskusi tim saat memilih bola, lalu tampilkan respons sang profesional."],["Pukulan Penentu Hasil","Tampilkan skor sebelum pukulan penting dan ikuti bola hingga berhenti."],["Skor Akhir Pertandingan","Bandingkan total skor dan rekam reaksi kedua pihak."]],"visual":["Tandai bola pilihan tim dan tunjukkan posisi pukulan berikutnya.","Perbarui papan skor setelah setiap hole. Selang-selingkan diskusi tim dan reaksi sang profesional."],"safety":["Pastikan format scramble, jumlah hole, sistem skor, dan aturan seri.","Jauhkan kru kamera dari jalur pukulan aktif dan hentikan syuting jika permainan atau kondisi lapangan menjadi tidak aman."]}}},
  { id:'g303', themeId:'perfect', order:3, title:'Can You Guess the Distance?', cat:'Golf Challenge / Golf Knowledge / Entertainment', duration:'30–45 SEC', status:'Ready', startMonth:4, spanMonths:1, storyFocus:"How accurately can golfers judge distance?", summary:"Golfers estimate the distance to one target, then viewers get a chance to guess before the rangefinder reading is revealed.", concept:"Trust Your Eyes", hook:"No rangefinder. Just your eyes. How far is it?", key:"Estimating distance helps golfers read the course and choose a shot.", objective:"Encourage audience participation while testing golfers’ distance judgment.", ost:"How Many Yards?", cta:"How close was your guess to the actual distance? Tell us in the comments!", focus:[["Spot the Target","Show the players’ position and mark the target from their viewpoint."],["Make Your Guess","Record each player’s estimate in yards."],["Your Turn Now","Hold the target in frame for three seconds so viewers can guess."],["Reveal the Distance","Show the rangefinder reading and highlight the closest guess."]], visual:["Keep the same viewpoint and add a three-second countdown before the reveal.","Compare each guess with the measured distance in yards."], safety:["Use the same starting point and target for every player. Verify the rangefinder reading and use yards throughout.","Keep the measured distance hidden until every player and viewer has had time to guess.","Keep players and the camera crew clear of active shots and within approved playing areas."], photo:'golfBrief3', translations:{"id":{"storyFocus":"Menguji ketepatan dalam memperkirakan jarak.","summary":"Para pegolf menebak jarak ke satu sasaran, lalu penonton ikut menebak sebelum hasil alat pengukur jarak ditampilkan.","concept":"Percaya pada Matamu","hook":"Tanpa alat ukur, cukup pakai mata. Berapa jaraknya?","key":"Menaksir jarak membantu pegolf membaca lapangan dan menentukan pukulan.","objective":"Ajak penonton ikut menebak sambil menguji kejelian golfer dalam memperkirakan jarak.","ost":"Berapa Yard?","cta":"Seberapa dekat tebakanmu dengan jarak sebenarnya? Tulis di komentar!","focus":[["Temukan Titik Sasaran","Tunjukkan posisi pemain dan tandai sasaran dari sudut pandang mereka."],["Saatnya Menebak Jarak","Rekam tebakan setiap pemain dalam yard."],["Sekarang Giliran Kamu","Tahan gambar sasaran selama tiga detik agar penonton bisa menebak."],["Ungkap Jarak Sebenarnya","Tampilkan hasil rangefinder dan sorot tebakan terdekat."]],"visual":["Pertahankan sudut pandang yang sama dan tampilkan hitung mundur tiga detik sebelum jawaban muncul.","Bandingkan setiap tebakan dengan hasil pengukuran dalam yard."],"safety":["Gunakan titik awal dan sasaran yang sama untuk semua pemain. Verifikasi hasil rangefinder dan gunakan yard secara konsisten.","Rahasiakan jarak sebenarnya sampai semua pemain dan penonton mendapat waktu untuk menebak.","Pastikan pemain dan kru kamera berada di luar jalur pukulan aktif serta tetap di area permainan yang diizinkan."]}}},
  { id:'g304', themeId:'perfect', order:4, title:'Risk It or Play It Safe?', cat:'Golf Challenge / Course Strategy / Competitive Entertainment', duration:'60–90 SEC', status:'Ready', startMonth:4, spanMonths:1, storyFocus:"Two strategies for playing the same hole.", summary:"Two evenly matched golfers play one hole from the same tee, each with their own ball. One takes an aggressive line to shorten the approach. The other aims for a safer part of the fairway. The lowest total score wins. Equal scores mean a tie.", concept:"Two Strategies, One Hole", hook:"Same hole, two routes. Which one would you take?", key:"A smart choice starts with reading the hole, your position, and the shot you can play.", objective:"Show how different course management decisions influence the outcome of a hole.", ost:"Aggressive vs. Conservative", cta:"Would you take the aggressive route or play it safe?", focus:[["Read the Hole","From the tee, show the green, the hazards and the landing area for each route."],["Choose Your Strategy","Have one golfer explain the potential shortcut across the dogleg and the other explain why a longer approach from the fairway is worth it."],["Two Different Routes","Track both drives. Mark where each ball stops and compare the distance and angle left to the green."],["Compare the Results","Follow both players until they hole out. Show the final scores and ask how each tee shot shaped the rest of the hole."]], visual:["Draw the routes in two distinct colors and label each strategy.","Use split screen to compare ball positions after key shots.","Update each player’s stroke count after each shot. Show penalties separately and include them in the final totals. Display the winner or a tie."], safety:["Pair golfers of similar ability. Choose a hole with two safe, playable lines, preferably a par 4 with a dogleg. Adapt the route graphics to the actual layout.","Use the same tee and have each golfer play their own ball until holed. Count all strokes and penalties. The lower total wins. Equal totals stand as a tie.","Keep players and the camera crew clear of active shots. Never direct a player to attempt a route they consider unsafe.","Present the outcome as one example. Do not claim that either strategy always wins."], photo:'golfBrief4', translations:{"id":{"storyFocus":"Dua strategi berbeda dalam menghadapi satu hole.","summary":"Dua pegolf dengan kemampuan seimbang memainkan satu hole dari tee yang sama dengan bola masing-masing. Satu memilih jalur agresif agar pukulan ke green lebih pendek. Lawannya mengincar bagian fairway yang lebih aman. Skor terendah menang. Jika skor sama, hasilnya seri.","concept":"Dua Strategi, Satu Hole","hook":"Hole yang sama, dua jalur berbeda. Kamu akan memilih yang mana?","key":"Pilihan yang tepat dimulai dengan membaca hole, posisi bola, dan pukulan yang mampu kamu lakukan.","objective":"Tunjukkan bagaimana pilihan strategi di lapangan memengaruhi hasil permainan pada satu hole.","ost":"Agresif vs. Main Aman","cta":"Kamu akan mengambil jalur berisiko atau memilih cara yang lebih aman?","focus":[["Baca Kondisi Hole","Dari tee, perlihatkan green, rintangan, dan area sasaran untuk masing-masing jalur."],["Tentukan Strategi Bermain","Minta satu pegolf menjelaskan peluang memotong tikungan fairway dan lawannya menjelaskan alasan memilih jalur aman meski jarak ke green lebih jauh."],["Dua Jalur Berbeda","Ikuti kedua pukulan pertama. Tandai posisi akhir bola, lalu bandingkan jarak dan sudut pukulan menuju green."],["Bandingkan Hasil Permainan","Ikuti keduanya sampai bola masuk lubang. Tampilkan skor akhir dan tanyakan bagaimana pukulan pertama memengaruhi sisa permainan."]],"visual":["Gambarkan kedua jalur dengan warna berbeda dan beri label pada masing-masing strategi.","Gunakan layar terbagi untuk membandingkan posisi bola setelah pukulan penting.","Perbarui jumlah pukulan tiap pemain setelah setiap pukulan. Tampilkan penalti secara terpisah dan masukkan ke total akhir. Tunjukkan pemenang atau hasil seri."],"safety":["Pilih dua pegolf dengan kemampuan seimbang dan satu hole dengan dua jalur yang aman dimainkan. Utamakan par 4 dengan tikungan (dogleg). Sesuaikan grafis dengan bentuk hole sebenarnya.","Mulai dari tee yang sama. Setiap pegolf memainkan bolanya sendiri sampai masuk lubang. Hitung seluruh pukulan dan penalti. Total terendah menang. Jika sama, pertandingan berakhir seri.","Jauhkan pemain dan kru kamera dari jalur pukulan aktif. Jangan meminta pemain mencoba jalur yang mereka anggap tidak aman.","Sajikan hasil sebagai satu contoh. Jangan menyatakan bahwa salah satu strategi selalu menang."]}}},
  { id:'g305', themeId:'perfect', order:5, title:'Mystery Club Challenge', cat:'Golf Challenge / Entertainment / Skill Competition', duration:'45–60 SEC', status:'Ready', startMonth:4, spanMonths:1, storyFocus:"Adapting to a mystery club.", summary:"One mystery club is drawn for three golfers to share. Each player gets two attempts at the same target. Their closest attempt decides the winner.", concept:"One Club. Three Golfers. Two Chances.", hook:"Three golfers. One mystery club. Who can get closest?", key:"A different club can change how each golfer approaches the same shot.", objective:"Showcase creativity, adaptability, and unexpected results through a playful golf challenge.", ost:"One Club. Two Chances. Closest Wins.", cta:"Which club should they draw for the next challenge?", focus:[["Draw the Club","Reveal the randomly drawn club and capture spontaneous reactions."],["Set the Target","Show the shared target and explain that each player’s best of two shots counts."],["The First Attempt","Show each golfer’s first shot and its distance from the target."],["One Last Chance","Show what each player changes for the second attempt."],["Closest Shot Wins","Compare each player’s best distance and reveal the winner."]], visual:["Build suspense before the draw, then hold on the players’ reactions.","Keep the target visible and show both attempts side by side. Highlight each player’s best result."], safety:["Use the same starting point, target, ball type, and measurement method for every player.","Give each golfer two attempts. Count the shot closest to the target. If players tie, give each tied player one extra shot from the same starting point. The closest shot wins.","Choose the mystery club from a safe, playable selection that all participants can use."], photo:'golfBrief5', translations:{"id":{"storyFocus":"Menguji kemampuan beradaptasi dengan stik misteri.","summary":"Satu stik misteri diundi untuk dipakai bersama oleh tiga pegolf. Setiap pemain mendapat dua kesempatan menuju sasaran yang sama. Pukulan terdekat menentukan pemenang.","concept":"Satu Stik. Tiga Golfer. Dua Kesempatan.","hook":"Tiga pegolf. Satu stik misteri. Siapa yang bisa paling dekat?","key":"Stik yang berbeda dapat mengubah cara setiap pegolf menghadapi pukulan yang sama.","objective":"Tampilkan kreativitas, kemampuan beradaptasi, dan hasil tak terduga lewat tantangan golf yang seru.","ost":"Satu Stik. Dua Kesempatan. Terdekat Menang.","cta":"Stik apa yang ingin kamu lihat diundi untuk tantangan berikutnya?","focus":[["Undi Stik Misteri","Tampilkan hasil undian stik dan reaksi spontan para pemain."],["Tentukan Titik Sasaran","Tunjukkan sasaran yang sama dan jelaskan bahwa hanya pukulan terbaik dari dua percobaan yang dihitung."],["Percobaan Pertama Setiap Pemain","Tampilkan pukulan pertama setiap golfer dan jarak bola dari sasaran."],["Satu Kesempatan Terakhir","Tampilkan penyesuaian setiap pemain pada percobaan kedua."],["Pukulan Terdekat Menang","Bandingkan jarak terbaik setiap pemain dan umumkan pemenangnya."]],"visual":["Bangun rasa penasaran sebelum undian, lalu sorot reaksi pemain.","Pastikan sasaran terlihat dan tampilkan kedua hasil berdampingan. Sorot hasil terbaik setiap pemain."],"safety":["Gunakan titik awal, sasaran, jenis bola, dan metode pengukuran yang sama untuk semua pemain.","Beri setiap pegolf dua kesempatan dan hitung pukulan yang paling dekat dengan sasaran. Jika hasil seri, setiap pemain yang seri mendapat satu pukulan tambahan dari titik awal yang sama. Pukulan terdekat menang.","Undi stik misteri dari pilihan stik yang aman dan dapat digunakan oleh semua peserta."]}}},
  { id:'f401', themeId:'green', order:1, title:'A Day at Bukit Darmo Golf', cat:'Golf Experience / Customer Journey / Brand Showcase', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus:'The complete experience on and off the course.', summary:'Follow the guest journey from arrival and registration to preparation, the course, the clubhouse, and dining.', concept:'The Complete Golf Experience at Bukit Darmo Golf', hook:'Think a golf experience starts and ends on the course?', key:'Bukit Darmo Golf offers more than what you see on the course.', objective:'Show the full guest experience at BDG.', ost:'A DAY AT BUKIT DARMO GOLF.', cta:'Experience More at Bukit Darmo Golf.', focus:[['The Arrival & Registration','Welcome and check-in.'],['Getting Ready for the Game','Prepare for the round.'],['The Golf Course Experience','Show play and course moments.'],['After the Round','Capture the post-round pause.'],['The Dining Experience','Close on food and company.']], visual:['Follow a natural guest journey with polished, cinematic coverage.'], safety:['Coordinate access with club teams and guests.'], photo:'course' },
  { id:'f402', themeId:'green', order:2, title:'Always Another Reason to Play', cat:'Golf Experience / Educational Storytelling / Entertainment', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus:'The rewarding loop of challenge and progress.', summary:'Explore the small wins, new challenges, and progress that keep golfers coming back.', concept:'Understanding the Endless Attraction of Golf', hook:'Why do we keep coming back to a game we can never fully master?', key:'There is always a new challenge and another reason to play.', objective:'Show why golfers enjoy returning to the game.', ost:'ALWAYS ANOTHER REASON TO PLAY.', cta:"There's Always Another Reason to Play.", focus:[['The Satisfaction of a Good Shot','Celebrate a satisfying shot.'],['A Game You Can Never Fully Master','Show the next challenge.'],['The Joy of Progress','Capture practice and improvement.'],['More Than Just the Game','End with a shared moment.']], visual:['Use playful game-style progress callouts.'], safety:['Keep claims about performance grounded in the filmed story.'], photo:'ball' },
  { id:'f403', themeId:'green', order:3, title:"It's Never Just a Game", cat:'Golf Lifestyle / Emotional Storytelling / Human Interest', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus:'Connections, challenges, and growth through golf.', summary:'A human story about the friendships, personal challenges, and moments around the game.', concept:'Discover What Golf Means Beyond the Game', hook:"It's never just about hitting a ball. It's everything that happens along the way.", key:'Golf brings connection and growth beyond the score.', objective:'Show the emotional and social meaning golf can hold.', ost:"IT'S NEVER JUST A GAME.", cta:'Experience Everything Beyond the Game at Bukit Darmo Golf.', focus:[['The Connections','Show genuine time together.'],['The Challenges','Capture effort and setbacks.'],['The Personal Growth','Show learning and progress.'],['The Moments Beyond the Game','End on a meaningful shared moment.']], visual:['Use intimate documentary moments and natural sound.'], safety:['Get participant consent for personal stories.'], photo:'cart' },
  { id:'f404', themeId:'green', order:4, title:'What Brings You Back?', cat:'Golfer Testimonial / Brand Storytelling / Customer Experience', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus:'Why golfers choose BDG again.', summary:'Golfer voices share what makes them return, supported by relevant course and club visuals.', concept:'The Reasons Golfers Choose to Return to Bukit Darmo Golf', hook:'What makes golfers keep choosing Bukit Darmo Golf?', key:'Every golfer has a reason to return.', objective:'Build an authentic brand story through golfer perspectives.', ost:'WHAT BRINGS YOU BACK?', cta:"What's Your Reason to Return?", focus:[['Meet the Golfers','Introduce a few different golfers.'],['Their Reasons to Return','Capture short, honest answers.'],['Show What They Talk About','Pair answers with relevant visuals.'],['Different Golfers, Different Reasons','Close on a range of perspectives.']], visual:['Use concise interviews and natural b-roll.'], safety:['Get consent and avoid scripting testimonials as factual claims.'], photo:'maintenance' },
  { id:'m401', themeId:'more', order:1, title:'Little Wonders of Bukit Darmo Golf', cat:'Nature / Wildlife / Cinematic Storytelling', duration:'45–60 SEC', status:'Ready', startMonth:3, spanMonths:3, storyFocus:"Small signs of life between shots", concept:"A Pause Between Swings", summary:"A golfer pauses between shots to notice the small signs of life around the course: rustling leaves, birds by the pond, and ripples on the water.", objective:"Help viewers notice the wildlife and quiet details they might walk past at Bukit Darmo Golf.", hook:"Did you hear that just before the swing?", key:"A pause between shots gives you time to notice who else shares the course.", ost:"Between Two Swings", cta:"What have you spotted on your round at BDG?", focus:[["A Moment of Stillness","Start on a golfer looking up as leaves rustle."],["Movement Among Branches","Follow a moving branch. Hold on a squirrel only if one appears."],["Above the Fairway","Trace a passing shadow to the treetops or a bird in flight."],["Ripples on Water","Frame the pond from the bank and let the ripples spread."],["Back to Play","Return to the same golfer and let the sound of impact close the scene."]], visual:["Let each natural sound lead into the next close-up. Leave a beat of silence before the swing."], safety:["Keep a respectful distance from wildlife. Never feed, touch, call, or block an animal's path.","Never stage wildlife encounters or disturb nests, plants, or water habitats to get footage.","Verify species identification before naming any animal. If wildlife does not appear, use natural details, course scenery, or ambient sound instead.","Film from safe, permitted areas. Do not enter ponds, planted zones, or restricted parts of the course to get closer."], photo:'moreBrief1' , translations:{"id":{"summary":"Seorang pegolf berhenti sejenak di antara pukulan untuk memperhatikan tanda-tanda kehidupan di sekitar lapangan: daun yang bergemerisik, burung di tepi kolam, dan riak air.","safety":["Jaga jarak dari satwa. Jangan memberi makan, menyentuh, memanggil, atau menghalangi jalur satwa.","Jangan merekayasa pertemuan dengan satwa atau mengganggu sarang, tanaman, dan habitat air demi mendapatkan gambar.","Pastikan jenis satwa sebelum menyebut namanya. Jika satwa tidak muncul, gunakan detail alam, pemandangan lapangan, atau suara sekitar sebagai pengganti.","Rekam dari area lapangan yang aman dan diizinkan. Jangan masuk ke kolam, area tanaman, atau bagian lapangan terbatas demi mengambil gambar lebih dekat."]}}},
  { id:'m402', themeId:'more', order:2, title:'More to Explore Around BDG', cat:'Location USP / Accessibility / Urban Lifestyle / Destination Showcase', duration:'60–75 SEC', status:'Ready', startMonth:3, spanMonths:3, concept: "An Urban Golf Destination in West Surabaya", storyFocus: "Access to BDG, a visit to Fairway Nine Mall and a green escape in West Surabaya.", summary: "Trace the roads to Bukit Darmo Golf, then follow golfers to Fairway Nine Mall after their round. Show the golf cart journey only if approved. Frame The Adhiwangsa and nearby destinations before returning to the quiet fairways.", objective: "Position Bukit Darmo Golf as an accessible urban golf destination in West Surabaya by showing its links to Fairway Nine Mall, nearby attractions and the contrast between city life and the green course.", hook: "Looking for a golf destination that's easy to reach and offers more beyond the game?", key: "A Golf Destination Connected to the City, with More Ways to Experience.", ost: "More Than a Round in West Surabaya.", cta: "Explore what’s nearby after your round.", focus: [["Strategic Location and Accessibility","Map access via Gerbang Tol Satelit, HR Muhammad, Mayjen Sungkono and Jalan Bukit Darmo Golf. Include Bukit Darmo Golf Estate only after confirming public access and estate rules."],["Golf and Mall Integration","Follow golfers from the last green to Fairway Nine Mall. Film the cart ride only once the route and arrangements are approved. Show the entrance and friends meeting for coffee or lunch."],["Around Bukit Darmo Golf","Locate Fairway Nine Mall, The Adhiwangsa and Pakuwon Mall on the map. Match selected landmarks to street views of hotels, homes and businesses."],["The Urban Escape","Move from traffic and towers to trees, open fairways and water. End on a wide view of the course framed by the skyline."]], visual: ["Open with an aerial view of West Surabaya. Keep BDG visible as clean animated lines trace verified routes.","Cut from each map marker to driving footage at the same junction or landmark. Avoid promises about speed or traffic.","Let city sounds give way to course ambience as the camera moves from buildings to greenery."], safety: ["Verify routes, venue names and filming permissions. Avoid unverified travel times or claims of direct access.","Plan the production around four main storytelling elements: accessibility, golf and mall integration, surrounding destinations, and the urban escape experience.","Prepare a location shooting map before production to determine the most efficient filming sequence.","Identify suitable shooting points around Fairway Nine Mall and The Adhiwangsa to establish the urban surroundings.","Capture additional B-roll of surrounding roads, buildings, mall exteriors, golf course landscapes, and urban-to-green transitions."], photo:'moreBrief2' , translations:{"id":{"ost":"Lebih dari Sekadar Satu Putaran Golf di Surabaya Barat.","cta":"Jelajahi tempat-tempat di sekitar setelah bermain.","safety":["Periksa rute, nama tempat, dan izin rekam. Hindari klaim waktu tempuh atau akses langsung yang belum terverifikasi.","Susun produksi dengan berpegang pada empat unsur utama penceritaan: aksesibilitas, keterpaduan golf dengan pusat perbelanjaan, destinasi di sekitar, dan pengalaman jeda dari suasana perkotaan.","Sebelum produksi, siapkan peta lokasi syuting untuk menentukan urutan pengambilan gambar yang paling efisien.","Tentukan titik pengambilan gambar yang sesuai di sekitar Fairway Nine Mall dan The Adhiwangsa untuk memperlihatkan lingkungan perkotaan di sekitarnya.","Ambil B-roll tambahan berupa jalan dan gedung di sekitar, eksterior mal, lanskap lapangan golf, serta transisi visual dari suasana kota ke area hijau."]}}},
  { id:'m403', themeId:'more', order:3, title:'Discover the Full Course Experience', cat:'Golf Course Showcase / Golf Experience / Educational', duration:'60–90 SEC', status:'Ready', startMonth:3, spanMonths:3, concept: "Discover the Course, Facilities, and Playing Experience", storyFocus: "Explore playing surfaces, hole layouts, practice facilities and challenges across the 18 holes.", summary: "Explore Bukit Darmo Golf from the texture of its greens to the variety of its 18 holes. Visit practice and clubhouse facilities, then see how players approach selected par 3, par 4 and par 5 holes.", objective: "Help golfers picture a full visit and understand how the layout, facilities and playing conditions shape the experience.", hook: "Think you already know everything about Bukit Darmo Golf?", key: "Every Course Has Its Own Character. Discover What Makes Ours Different.", ost: "MORE TO THE COURSE. 18 Holes. Countless Playing Experiences.", cta: "Discover the Course at Bukit Darmo Golf.", focus: [["The Playing Surface","Move from a wide fairway to details of the tee box, grass, bunker sand and putting surface."],["Every Hole Has Character","Show selected par 3, par 4 and par 5 layouts from tee to green. Identify the water, bunkers or bends that distinguish them."],["Beyond the Course","Show golfers using the Aquatic Driving Range, practice bays, putting green and chipping area. Include available carts, lockers and clubhouse facilities."],["The Golfing Challenge","Let a golfer explain a choice of club or landing area, then follow the shot to its result."],["The Complete Playing Experience","Connect warm-up, tee shots, approaches and the final putt with candid moments between playing partners."]], visual: ["Pair wide hole views with close-ups of turf and ball movement. Label selected holes with verified numbers and par values.","Use short transitions between practice and play. Show facilities in use and let natural swing and impact sounds come through."], safety: ["Scout representative holes with a golf professional. Verify layouts, par values and technical descriptions before filming.","Confirm which facilities are open and available to film. Avoid repeating the driving range renovation or drainage stories.","Get consent and choose camera positions clear of active play."], photo:'moreBrief3' },
  { id:'m404', themeId:'more', order:4, title:'Picture-Perfect Moments', cat:'Visual & Lifestyle / Photography / Golf Lifestyle', duration:'30–60 SEC', status:'Ready', startMonth:3, spanMonths:3, concept: "Discover the Most Photogenic Spots at Bukit Darmo Golf", storyFocus: "A tour of scenic photo spots, golf style and candid moments at BDG.", summary: "Discover photo opportunities across Bukit Darmo Golf, from sweeping fairways to waterside views and the clubhouse. Mix golf fashion, group portraits and spontaneous laughter with the finished photos.", objective: "Inspire visitors to find a setting that suits their style and capture memories worth sharing.", hook: "Looking for your next picture-perfect spot?", key: "More Than a Golf Photo. Moments Worth Capturing.", ost: "PICTURE-PERFECT MOMENTS.", cta: "Capture Your Moments at Bukit Darmo Golf.", focus: [["Scenic Fairway Views","Open with a golfer framed by the fairway, tree line and skyline. Reveal the landscape photo."],["Signature Photo Spots","Move between selected views of the Aquatic Driving Range, water features and clubhouse. Give each location a distinct composition."],["Golf Lifestyle and Fashion","Cut from outfit and accessory details to portraits with clubs and bags. Capture the group between poses."],["The Perfect Angle","Show how a small change in viewpoint or light brings the background into the portrait."],["Moments Worth Sharing","End with a gallery of landscapes, portraits and candid shots from different spots as friends pick their favorites."]], visual: ["Introduce each spot with a wide view. Match the camera movement to a still photo with a subtle shutter sound.","Alternate styled portraits with candid moments. Keep colors and lighting consistent across the final gallery."], safety: ["Scout several locations at the planned shooting time. Check light, backgrounds and access before choosing angles.","Plan outfits and props with participants. Clear both video and still photo use with everyone featured.","Use approved spots during breaks and avoid blocking play or access to facilities."], photo:'moreBrief4' },
  { id:'m405', themeId:'more', order:5, title:'Your Golf Event Starts Here', cat:'Golf Gathering / Event Venue Showcase / Promotional', duration:'45–60 SEC', status:'Ready', startMonth:3, spanMonths:3, concept: "Bukit Darmo Golf as a Destination for Golf Gatherings and Events", storyFocus: "From casual gobar outings to tournaments, corporate events and themed challenges.", summary: "Bring together footage from golf gatherings, tournaments and corporate events at Bukit Darmo Golf. Follow the action from registration to awards, with themed challenges, networking and shared celebrations along the way.", objective: "Help communities, companies and organizers picture their own golf event and start planning it with the club.", hook: "Planning a golf gathering or tournament? Bring it to Bukit Darmo Golf!", key: "Whatever Brings Your Golfers Together, Start It at Bukit Darmo Golf.", ost: "YOUR GOLF EVENT STARTS HERE. GOBAR. TOURNAMENTS. CORPORATE EVENTS. MORE.", cta: "Plan Your Next Golf Event at Bukit Darmo Golf.", focus: [["Bring Your Group Together","Show a casual gobar, community gathering or company outing through greetings, group photos and the first tee shot."],["Host Your Tournament","Cut from registration, event branding and briefing to the start, leaderboard and trophy presentation."],["Create Your Experience","Feature approved footage of themed formats such as Par-tigo, longest drive or putting contests where these took place."],["Beyond the Tournament","Capture networking, laughter and shared celebrations at the clubhouse. Include dining when it was part of the event."],["Your Next Event","Combine highlights from different events and finish with the planning invitation and a verified contact channel."]], visual: ["Use a brisk montage of different events. Label each format so viewers can distinguish a friendly outing, a company event and a tournament.","Balance competition with conversation and celebration. Match colors across archive footage and new shots, then hold the closing invitation."], safety: ["Review available archives such as PGC Golf, Par-tigo, Garuda 17 Swingfest and Metro Golf League. Confirm reuse rights and film missing scenes as needed.","Verify event formats, facilities, support and contacts with the club. Identify options subject to arrangement and avoid promising unconfirmed packages.","Obtain organizer and participant consent. Protect registration data and avoid disrupting play."], photo:'moreBrief5' },
];

const FINALE_BRIEF_UPDATES = [
  { id:'f401', themeId:'green', order:1, title:'A Day at Bukit Darmo Golf', cat:'Golf Experience / Customer Journey / Brand Showcase', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus: "From clubhouse registration to a meal after the round.", summary: "Follow a golfer from the welcome at reception through the locker room, warm-up and 18 holes. See how the facilities and staff shape the day, then join the group for food, drinks and conversation at the clubhouse.", objective: "Show visitors what they can enjoy before, during and after a round at Bukit Darmo Golf, from personal service to clubhouse dining.", concept: "The Complete Golf Experience at Bukit Darmo Golf", hook: "Think a golf experience starts and ends on the course?", key: "There's more to experience beyond the 18 holes.", ost: "MORE THAN WHAT YOU SEE.", cta: "Experience More at Bukit Darmo Golf.", focus: [["Arrival and Registration","Follow the golfer from the clubhouse entrance to the reception desk. Capture the greeting and check-in."],["Getting Ready to Play","Show a change of shoes, equipment checks and a warm-up at the driving range or putting green."],["The Golf Experience","Follow the cart from the first tee. Mix fairway shots, an approach and a putt with views of the course and exchanges between players."],["After the Round","Follow the group off the final green and back to the clubhouse for a moment of rest."],["The Dining Experience","Show the restaurant, dishes and drinks being served. End on a relaxed conversation around the table."]], visual: ["Track the same golfer through each location. Match movements across cuts so the visit feels continuous.","Mix wide views with close-ups of equipment, swings and food. Let clubhouse chatter, cart movement and ball strikes carry the transitions."], safety: ["Cast one or two golfers. Schedule reception, locker room, practice area, cart, course and restaurant scenes in visit order.","Confirm available services with staff and plan dishes and drinks with the restaurant team.","Get participant consent, protect privacy in changing areas and keep filming clear of regular play."], photo:'course' },
  { id:'f402', themeId:'green', order:2, title:'Always Another Reason to Play', cat:'Golf Experience / Educational Storytelling / Entertainment', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus: "Four reasons golfers keep coming back to the game.", summary: "A presenter explores the thrill of a great shot, the challenge of a game no one fully masters, the joy of improving and the time spent together beyond play. Pixel art turns these moments into achievements, levels and new challenges.", objective: "Help golfers and newcomers understand why a difficult, unpredictable game keeps drawing people back.", concept: "Understanding the Endless Attraction of Golf", hook: "Why do we keep coming back to a game we can never fully master?", key: "There's always another shot, another challenge, and another reason to come back.", ost: "WHY WE KEEP COMING BACK.", cta: "There's Always Another Reason to Play.", focus: [["The Perfect Shot","After several tries, capture a clean strike and the golfer’s reaction. Flash “Achievement Unlocked” on impact."],["The Endless Challenge","Change the lie or distance. Have the presenter explain how a new situation calls for a different shot. Add “New Level. New Challenge.”"],["The Joy of Progress","Compare practice footage over time. Mark a real improvement in accuracy or consistency with a “Level Up” graphic."],["Beyond the Game","Let the graphics fade as friends walk together, share a laugh and plan their next round."]], visual: ["Cut between the presenter speaking to camera and real examples on the range and course. Give each reason its own visual beat.","Use one pixel-art style for achievement badges, progress bars and level changes. Keep faces and ball flight visible."], safety: ["Rehearse all four points with one presenter. Prepare graphics and sound cues before filming.","Capture genuine attempts and reactions. Use comparable footage for progress shots and leave space in frame for graphics.","Confirm filming areas and participant consent. Keep the presenter and crew outside active hitting areas."], photo:'ball' },
  { id:'f403', themeId:'green', order:3, title:"It's Never Just a Game", cat:'Golf Lifestyle / Emotional Storytelling / Human Interest', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus: "Friendships, personal challenges, growth and time away from daily routines.", summary: "Follow golfers as they make friends, face a difficult shot and learn to be patient with themselves. A quiet walk and a conversation after the round reveal what the game brings to their lives.", objective: "Show how golf gives people room to connect, develop resilience and enjoy time away from their everyday routines.", concept: "Discover What Golf Means Beyond the Game", hook: "It's never just about hitting a ball. It's everything that happens along the way.", key: "Golf is more than a game. It's everything that comes with it.", ost: "IT'S NEVER JUST A GAME.", cta: "Experience Everything Beyond the Game at Bukit Darmo Golf.", focus: [["The Connections","Capture introductions on the tee, a shared walk and the small gestures that turn playing partners into friends."],["The Challenges","Stay with a golfer after a missed shot. Watch them take a breath, read the lie and decide how to recover."],["The Personal Growth","Return to a practice routine. Show patience through repetition and a golfer’s growing confidence as they make an adjustment."],["Beyond the Game","Let the pace settle on an open fairway, a quiet pause and an unhurried conversation after play."]], visual: ["Build an emotional arc from conversation through frustration and renewed focus to a moment of calm.","Alternate close-ups of faces and gestures with wide views. Leave space for footsteps, breathing and natural conversation."], safety: ["Choose golfers with different backgrounds. Observe real interactions and avoid scripting setbacks or reactions.","Plan time for practice, play and candid moments afterward. Get consent before recording personal conversations.","Confirm filming positions and avoid interrupting players’ routines."], photo:'cart' },
  { id:'f404', themeId:'green', order:4, title:'What Brings You Back?', cat:'Golfer Testimonial / Brand Storytelling / Customer Experience', duration:'45–60 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus: "Regular golfers explain why they choose Bukit Darmo Golf.", summary: "Four or five golfers share what brings them back to Bukit Darmo Golf. Pair their own words about the course, facilities, location, atmosphere and community with the places and people they describe.", objective: "Let prospective visitors hear what different golfers value about BDG through firsthand accounts of their visits.", concept: "The Reasons Golfers Choose to Return to Bukit Darmo Golf", hook: "What makes golfers keep choosing Bukit Darmo Golf?", key: "Every golfer has a reason to come back. What's yours?", ost: "WHAT BRINGS YOU BACK?", cta: "What's Your Reason to Return?", focus: [["Meet the Golfers","Introduce regulars as they arrive, prepare their equipment and get ready to play."],["Their Reasons to Return","Invite each golfer to discuss one or two things they value about the course, facilities, location, atmosphere, people or overall experience."],["See Their Stories","Keep each voice on the soundtrack while showing the green, facility, familiar face or ritual they describe."],["Different Golfers, Different Reasons","Bring contrasting answers together and close by asking viewers what brings them back."]], visual: ["Open with a candid answer. Use short name captions and cut from each speaker to matching footage.","Keep voices clear over course ambience. Give each golfer one distinct thought in the final cut."], safety: ["Invite four or five regular golfers with varied backgrounds. Share open questions in advance and let them answer in their own words.","Check interview sound and obtain permission to use names, images and quotes.","Verify factual claims about services and facilities. Preserve each speaker’s meaning when editing."], photo:'maintenance' },
  { id:'f405', themeId:'green', order:5, title:'This Is Bukit Darmo Golf', cat:'Brand Film / Cinematic Showcase / Campaign Finale', duration:'60–90 SEC', status:'Ready', startMonth:5, spanMonths:2, storyFocus:"A closing portrait of the course, the people and the stories that define Bukit Darmo Golf.", concept:"A Celebration of Everything That Makes Bukit Darmo Golf", summary:"Close Rediscover Bukit Darmo Golf 2027 with a cinematic journey from the fairways and facilities to the people who bring them to life. Weave behind-the-scenes footage and highlights from across the campaign into a story of first swings, friendly competition and friendships that grow beyond the game.", objective:"Give viewers a lasting sense of what makes Bukit Darmo Golf distinctive by bringing the course, its team and the experiences golfers share into one closing film.", hook:"Every golf course has a story. This is ours.", key:"More than a golf course. A place where countless stories come together.", ost:"THIS IS BUKIT DARMO GOLF.", cta:"Rediscover Bukit Darmo Golf.", focus:[["The Place","Open with an aerial view of Bukit Darmo Golf. Move across its fairways, greens and facilities, lingering on features that make the course recognizable."],["The People","Follow the team preparing the course and facilities for the day. Revisit familiar faces from earlier films and show the care behind their work."],["The Game","Cut from a practice swing at the range to a tee shot, an approach and a decisive putt. Capture the satisfaction of improving and the thrill of friendly competition."],["The Connections","Stay with the golfers after the putt. Capture a shared laugh, a conversation on the walk back and the moments friends spend together after the round."],["The Identity","Bring back the strongest images of the course, facilities, team and golfers. Reveal “THIS IS BUKIT DARMO GOLF.” Close on the logo and “18 HOLES, COUNTLESS STORIES.”"]], visual:["Begin with quiet aerial views and wide landscapes. Move closer to hands at work, faces and details of play.","Connect footage from across the campaign with match cuts and smooth transitions. Use speed ramps and slow motion sparingly.","Build the pace and cinematic score toward an emotional finale. Let footsteps, swings, ball strikes and course ambience come through.","Keep color grading consistent and text minimal. Let the invitation lead into the final logo and tagline."], safety:["Organize footage by campaign theme and confirm reuse rights and participant permissions.","Choose distinctive moments from each theme. Avoid repeating familiar shots too often.","Plan extra aerial, facility, team and golfer footage only where the edit needs it.","Check accuracy with the teams featured and follow course access and safety instructions during filming.","Match aspect ratios, image quality and color across clips. Check that the final logo and tagline are clearly legible."], photo:'finaleTheme' },
];

const FINALE_BRIEF_PHOTOS = { f401: 'finaleBrief3', f402: 'finaleBrief2', f403: 'finaleBrief4', f404: 'finaleBrief1', f405: 'finaleBrief5' };
for (const updatedBrief of FINALE_BRIEF_UPDATES) {
  updatedBrief.photo = FINALE_BRIEF_PHOTOS[updatedBrief.id] || updatedBrief.photo;
  const existingIndex = SEED_BRIEFS.findIndex((brief) => brief.id === updatedBrief.id);
  if (existingIndex >= 0) SEED_BRIEFS[existingIndex] = updatedBrief;
  else SEED_BRIEFS.push(updatedBrief);
}

const SEED_THEMES = [
  {
    id: 'rain',
    name: 'The Rain Story',
    accentWord: 'The Rain',
    restWord: 'Story',
    period: 'JAN – FEB',
    periodFull: 'January – February 2027',
    startMonth: 1,
    spanMonths: 2,
    desc: 'The golfing experience during the rainy season.',
    tagline: 'A New Perspective. A Better Golf Experience.',
    quote: 'Rain is part of nature. How we manage it makes the difference.',
    photo: 'rainStory',
    overview: [
      'The Rain Story is a content series under the main campaign Rediscover Bukit Darmo Golf 2027, highlighting different aspects of Bukit Darmo Golf during the rainy season.',
      'Five short films explore the return to play, golf in a light drizzle, wet-weather tips, the people who care for the course, and the journey of rainwater through BDG.',
    ],
    flowIntro: 'The series opens with golfers returning after rain. It then explores the sounds of a drizzle and practical tips for wet conditions before taking us behind the scenes with the grounds crew and tracing the path of rainwater.',
    recommendations: [
      'Film rain or post-rain course activity only with Operations approval; stop exposed-area play and filming immediately when an alarm or unsafe condition occurs.',
      'Resume golf footage after rainfall only once Operations inspects and officially clears the course.',
      'Show genuine maintenance work and confirm the details with the team before publication.',
      'Use actual, accessible drainage infrastructure; have Operations verify any explanation, route, or illustration.',
      'Keep campaign branding consistent across all five videos.',
    ],
    conclusion: [
      'The Rain Story reveals five sides of Bukit Darmo Golf in rainy season: the return to play, the experience, useful tips, the people, and the system beneath the course.',
      'Together, these stories give golfers a fresh perspective on the place and care behind every round.',
    ],
  },
  {
    id: 'morning',
    name: 'Driving Range Experience',
    accentWord: 'Driving Range',
    restWord: 'Experience',
    period: 'FEB – MAR',
    periodFull: 'February – March 2027',
    startMonth: 2,
    spanMonths: 2,
    desc: 'Practice, learn, socialize, and enjoy golf at BDG.',
    tagline: 'A New Perspective. A Better Golf Experience.',
    quote: 'A New Perspective. A Better Golf Experience.',
    photo: 'rangeTheme',
    overview: ['The Driving Range Experience presents BDG as a place to practice, learn, socialize, and enjoy golf.', 'Five short videos explore the renovated facility, a golf hangout with friends, first-time golf, practical practice tips, and familiar golf-group personalities.'],
    flowIntro: 'A connected sequence from the refreshed facility to the people and moments that make practice enjoyable.',
    recommendations: ['Confirm renovation details and before footage with Operations.', 'Coordinate group and beginner shoots with range staff; avoid disrupting visitors.', 'Verify practice tips with an instructor and follow range safety rules.', 'Keep brand identity and storytelling consistent across all five videos.'],
    conclusion: ['From a first visit to a better swing, the driving range is where golfers learn, friends connect, and every practice has a purpose.'],
  },
  {
    id: 'perfect',
    name: 'Golf Experience', accentWord: 'Golf', restWord: 'Experience',
    period: 'APRIL 2027', periodFull: 'April 2027', startMonth: 4, spanMonths: 1,
    desc: 'One game. Countless connections.', tagline: 'One Game. Countless Connections.', photo: 'golfExperience',
    quote: 'Every challenge brings a little competition, a lot of laughter, and another reason to play together.',
    overview: [
      'Golf Experience explores the fun of playing together at Bukit Darmo Golf, where friendly rivalries, unexpected challenges, and shared moments make every round memorable.',
      'Across five short videos, golfers put their skills, instincts, and strategies to the test, from competing against a professional to taking on a mystery club challenge.',
    ],
    flowIntro: 'Five stories explore the social and competitive sides of golf through friendly rivalries, skill-based challenges, and playful surprises.',
    recommendations: [
      'Explain the rules, the goal, and how the winner is decided before each challenge begins.',
      'Capture spontaneous reactions, friendly banter, and natural interactions between players.',
      'Use on-screen graphics to show scores, distances, and results so viewers can follow the action.',
      'Give every participant a fair chance within the format of each challenge.',
      'Coordinate filming locations, timing, and safety with Golf Operations to avoid disrupting other golfers.',
    ],
    conclusion: ['From friendly rivalries to unexpected challenges, Golf Experience celebrates the moments that bring golfers closer together. At Bukit Darmo Golf, every round is a chance to compete, laugh, and create memories with friends.'],
    translations: { id: BDG_CAMPAIGN_ID.perfect },
  },
  {
    id: 'more', name: 'What Makes Bukit Darmo Golf Different?', accentWord: 'What Makes', restWord: 'Bukit Darmo Golf Different?',
    period: 'MAR – MAY', periodFull: 'March – May 2027', startMonth: 3, spanMonths: 3,
    desc: "Explore the wildlife, city views, 18 holes, photo spots and golf events that give BDG its character.",
    tagline: "A Closer Look at What Makes Bukit Darmo Golf Different.",
    quote: "Discover More Than the Game at Bukit Darmo Golf.",
    overview: ["What makes Bukit Darmo Golf different? Five films in the Rediscover Bukit Darmo Golf 2027 campaign explore the course and its place in West Surabaya.","Start with wildlife along the fairways and ponds. Follow the roads connecting the club to nearby destinations, then return to explore the character of the 18 holes and the facilities where golfers practice.","The last two films look at how people make the place their own, from finding a favorite photo spot to bringing a community or company together for a golf event."],
    flowIntro: "From March to May 2027, the series moves from nature and the surrounding city to the playing experience, photography and events. Each film gives viewers a different reason to visit.",
    recommendations: ["Scout the course and nearby locations. Confirm which features, facilities and activities can be filmed.","01 · Observe wildlife before filming. Verify species and keep enough distance to avoid disturbing animals.","02 · Check public access routes, nearby landmarks and filming permissions. Confirm the golf cart route and arrangements with Fairway Nine Mall before showing the trip.","03 · Walk selected holes with course staff and a golf professional. Check par values, playing surfaces and practice facilities.","04 · Scout photo spots at the planned shooting time to check light, backgrounds and angles.","05 · Clear footage from past gatherings, tournaments and themed events. Verify available formats, facilities and support before promoting them.","Review The Rain Story and driving range renovation footage to avoid repeating scenes. Schedule shared locations and participants across shoots.","Obtain participant, organizer and property permissions. Verify factual claims and keep branding and color consistent across all five films."],
    conclusion: ["A bird beside a pond, a skyline beyond the fairway and a choice of shots from the tee each reveal a different side of Bukit Darmo Golf.","Those same spaces become backdrops for photographs and meeting places for friends, communities and companies. Together, the five films show what visitors can discover, play and organize here."],
    photo: "differentTheme",
  },
  {
    id: 'green',
    name: 'Rediscover Bukit Darmo Golf',
    accentWord: 'Rediscover Bukit Darmo Golf',
    restWord: '',
    period: 'MAY – JUN',
    periodFull: 'May – June 2027',
    startMonth: 5,
    spanMonths: 2,
    desc: 'A celebration of every experience. A story behind every return.',
    tagline: 'A Celebration of Every Experience. A Story Behind Every Return.',
    quote: '18 Holes, Countless Stories. Every Experience Brings Us Back.',
    photo: 'finaleTheme',
    overview: ["Rediscover Bukit Darmo Golf brings the 2027 campaign to its peak in five films. Stories from the rain-soaked fairways, the driving range and rounds among friends come together against the backdrop of West Surabaya.","Follow a golfer from check-in to a meal at the clubhouse. Explore why the game keeps drawing people back, how it shapes friendships and personal growth, and why regulars choose Bukit Darmo Golf.","In This Is Bukit Darmo Golf, the voices of returning golfers meet the faces of the team behind the course. Highlights from every theme come together in one final portrait of the club."],
    flowIntro: "The first four films follow a golfer’s day, explore the appeal of the game, trace the friendships it builds and ask what brings players back. The fifth, This Is Bukit Darmo Golf, draws on every theme in the campaign.",
    recommendations: ["A Day at Bukit Darmo Golf — Follow the same golfer from registration through post-round dining.","Always Another Reason to Play — Rehearse the four reasons with a presenter and prepare a consistent set of pixel-art graphics.","It's Never Just a Game — Capture genuine interactions, personal challenges and signs of growth without staging reactions.","What Brings You Back? — Invite regulars with different backgrounds to share their own reasons for returning.","This Is Bukit Darmo Golf — Organize cleared footage from every campaign theme and film any missing scenes.","Plan shared filming days around players, locations and facilities. Confirm service availability with the teams involved.","Get participant permissions and coordinate filming times and safe access with course staff.","Keep branding, color grading and visual style consistent across all five films."],
    conclusion: ["A visit begins at reception and carries on long after the final putt. Each film adds a reason to return, from the satisfaction of a better shot to the people waiting on the first tee.","The campaign comes full circle in This Is Bukit Darmo Golf. A first swing at the range, a shared laugh on the green and the work that goes into every round tell the story of one club through many voices.","18 Holes, Countless Stories. Every Experience Has a Story to Tell."],
  },
];

const SEED_MILESTONES = [
  { id: 'm1', label: 'Golf Ops Safety Review', done: true },
  { id: 'm2', label: 'Rain Shoot Window', done: false },
  { id: 'm3', label: 'Drainage Interview', done: false },
  { id: 'm4', label: 'Maintenance Crew Coordination', done: false },
  { id: 'm5', label: 'Final Brand Identity Check', done: false },
];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

// A month entered in Sheets may arrive as midnight in the spreadsheet's time zone.
function normalizeThemePeriods(theme) {
  for (const [copy, locale] of [[theme, 'en-GB'], [theme.translations?.id, 'id-ID']]) {
    for (const field of ['period', 'periodFull']) {
      const value = copy?.[field];
      if (!/^\d{4}-\d{2}-\d{2}(?:T[\d:.]+(?:Z|[+-]\d{2}:?\d{2}))?$/.test(value)) continue;
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) continue;
      const label = date.toLocaleDateString(locale, { month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
      copy[field] = field === 'period' ? label.toUpperCase() : label;
    }
  }
  return theme;
}

function themeForSheet(theme) {
  // Sheets strips the text prefix on read. Keep it out of the editor and JSON backup.
  const row = { ...theme };
  for (const field of ['period', 'periodFull']) {
    if (/^[a-z]+\s+\d{4}$/i.test(row[field])) row[field] = "'" + row[field];
  }
  return row;
}

let themes = loadJSON(STORAGE_KEYS.themes, SEED_THEMES).map(normalizeThemePeriods);
const storedThemeDirtyIds = loadJSON(STORAGE_KEYS.themeDirtyIds, []);
let themeDirtyIds = new Set(Array.isArray(storedThemeDirtyIds) ? storedThemeDirtyIds.map(String) : []);
let briefs = loadJSON(STORAGE_KEYS.briefs, SEED_BRIEFS);
briefs = briefs.map((brief) => /^m40[1-5]$/.test(brief.id) ? { ...brief, photo: `moreBrief${brief.id.slice(-1)}` } : brief);
const finaleSeedBriefs = SEED_BRIEFS.filter((brief) => brief.themeId === 'green');
const finaleBriefById = new Map(finaleSeedBriefs.map((brief) => [brief.id, brief]));
briefs = briefs.map((brief) => (finaleBriefById.has(brief.id) ? { ...finaleBriefById.get(brief.id), pillar: brief.pillar } : brief));
for (const finaleBrief of finaleSeedBriefs) {
  if (!briefs.some((brief) => brief.id === finaleBrief.id)) briefs.push(finaleBrief);
}
let milestones = loadJSON(STORAGE_KEYS.milestones, SEED_MILESTONES);
localStorage.removeItem('bdg-v17-assets');
let sheetReady = false; // true setelah data spreadsheet berhasil dibaca
let remoteSaveTimer = null;
let lastRemoteSave = Promise.resolve();

const state = {
  briefLanguage: 'en',
  route: 'home',
  themeId: 'rain',
  briefId: 'b1',
  planFilter: 'all',
  editingThemeId: null,
  editingBriefId: null,
  dragBriefId: null,
};

let saveVersion = 0;
let teamPin = '';
let sheetReadPending = false;
let noticeTimer;
let confirmedPillars = new Map();
let confirmedBriefPhotos = new Map();

const briefPhotoSnapshot = brief => JSON.stringify([
  brief?.photo || null,
  brief?.photoAdjust && typeof brief.photoAdjust === 'object' ? brief.photoAdjust : null,
]);
const briefPhotoMap = rows => new Map(rows.map(brief => [String(brief.id), briefPhotoSnapshot(brief)]));

function syncNotice(kind, message) {
  const el = $('#syncNotice');
  if (!el) return;
  clearTimeout(noticeTimer);
  el.dataset.kind = kind;
  el.textContent = message;
  el.hidden = false;
  if (kind === 'saved') noticeTimer = setTimeout(() => { el.hidden = true; }, 3200);
}

function pillarMap(rows) {
  return new Map(rows.map(b => [String(b.id), String(b.pillar || '').trim()]));
}

const THEME_SYNC_FIELDS = ['id', 'name', 'accentWord', 'restWord', 'period', 'periodFull', 'startMonth', 'spanMonths', 'desc', 'tagline', 'quote', 'photo', 'photoAdjust', 'overview', 'flowIntro', 'recommendations', 'conclusion', 'translations'];
const themeSnapshot = theme => JSON.stringify(THEME_SYNC_FIELDS.map(field => {
  const value = theme?.[field];
  return field === 'translations' && (!value || typeof value !== 'object') ? null : (value ?? null);
}));
function markThemesPending(ids) {
  ids.forEach(id => themeDirtyIds.add(String(id)));
  localStorage.setItem(STORAGE_KEYS.themeDirtyIds, JSON.stringify([...themeDirtyIds]));
}

function pushToSheet() {
  remoteSaveTimer = null;
  const version = saveVersion;
  lastRemoteSave = lastRemoteSave.then(async () => {
    if (version !== saveVersion) return;
    const expected = pillarMap(briefs);
    const pendingThemes = new Map(themes.filter(t => themeDirtyIds.has(String(t.id))).map(t => [String(t.id), themeSnapshot(t)]));
    const expectedBriefPhotos = briefPhotoMap(briefs);
    const changedBriefPhotos = [...expectedBriefPhotos].filter(([id, snapshot]) => confirmedBriefPhotos.get(id) !== snapshot);
    const result = await bridgeRequest('save', { data: { themes: themes.map(themeForSheet), briefs, milestones } });
    if (!result.ok || !(Number(result.schemaVersion) >= 2)) throw new Error('Save failed or bridge schema is outdated');
    const changed = [...expected].filter(([id, p]) => p !== (confirmedPillars.get(id) || ''));
    if (changed.length || pendingThemes.size || changedBriefPhotos.length) {
      const check = await bridgeRequest('read', {});
      if (!check.ok || !Array.isArray(check.data?.briefs)) throw new Error('Read failed');
      confirmedPillars = pillarMap(check.data.briefs);
      confirmedBriefPhotos = briefPhotoMap(check.data.briefs);
      if (changed.some(([id, p]) => confirmedPillars.get(id) !== p)) {
        if (version === saveVersion) syncNotice('error', 'Content Pillar not synced · Check Briefs → pillar');
        return;
      }
      if ([...pendingThemes].some(([id, snapshot]) => themeSnapshot(check.data?.themes?.find(t => String(t.id) === id)) !== snapshot)) {
        if (version === saveVersion) syncNotice('error', 'Theme sync unconfirmed · Saved on this device');
        return;
      }
      if (changedBriefPhotos.some(([id, snapshot]) => confirmedBriefPhotos.get(id) !== snapshot)) {
        if (version === saveVersion) syncNotice('error', 'Brief photo sync unconfirmed · Saved on this device');
        return;
      }
      if (version === saveVersion && pendingThemes.size) {
        pendingThemes.forEach((_, id) => themeDirtyIds.delete(id));
        localStorage.setItem(STORAGE_KEYS.themeDirtyIds, JSON.stringify([...themeDirtyIds]));
      }
    }
    if (version === saveVersion) syncNotice('saved', '✓ Synced to Google Sheets');
  }).catch(() => {
    if (version === saveVersion) syncNotice('error', 'Sync unconfirmed · Saved on this device');
  });
  return lastRemoteSave;
}

async function logout() {
  $('#logoutBtn').disabled = true;
  // Kirim dulu perubahan yang belum terkirim ke spreadsheet.
  if (remoteSaveTimer) {
    clearTimeout(remoteSaveTimer);
    pushToSheet();
  }
  await lastRemoteSave;
  location.reload(); // status login tidak disimpan, jadi PIN diminta lagi
}

function saveAll() {
  if (!teamPin) return;
  localStorage.setItem(STORAGE_KEYS.themes, JSON.stringify(themes));
  localStorage.setItem(STORAGE_KEYS.briefs, JSON.stringify(briefs));
  localStorage.setItem(STORAGE_KEYS.milestones, JSON.stringify(milestones));
  saveVersion++;
  if (sheetReady) {
    syncNotice('saving', 'Saving to Google Sheets…');
    clearTimeout(remoteSaveTimer);
    remoteSaveTimer = setTimeout(pushToSheet, 350);
  } else {
    syncNotice('error', 'Saved on this device only · Sheets disconnected');
  }
  updateNotifIndicator();
}

// Use the site's own endpoint on Vercel. A static local preview still uses Apps Script directly.
async function bridgeRequest(action, payload) {
  if (action === 'save' && !teamPin) throw new Error('Admin access required.');
  if (location.protocol !== 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    return iframeBridgeRequest(action, payload);
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch('/api/sheets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      redirect: 'error',
      body: JSON.stringify({ action, payload, pin: action === 'save' ? teamPin : undefined }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Sheets request failed (' + response.status + ')');
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

function iframeBridgeRequest(action, payload) {
  const endpoint = String(window.BDG_SHEETS_BRIDGE_URL || '').trim();
  if (!endpoint) return Promise.reject(new Error('Team PIN access is not connected to Google Sheets yet.'));
  return new Promise((resolve, reject) => {
    const nonce = crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const iframe = document.createElement('iframe');
    const frameName = `bdg-bridge-${nonce}`;
    iframe.name = frameName;
    iframe.title = 'Secure campaign data request';
    iframe.style.cssText = 'position:fixed;left:-10000px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0';
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = endpoint;
    form.target = frameName;
    form.style.cssText = 'position:fixed;left:-10000px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0';
    const fields = { action, nonce, payload: JSON.stringify(payload) };
    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden'; input.name = name; input.value = value;
      form.append(input);
    });
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      window.removeEventListener('message', onMessage);
      form.remove(); iframe.remove(); fn(value);
    };
    const onMessage = (event) => {
      // Apps Script membalas dari iframe bersarang di *.googleusercontent.com,
      // jadi event.source bukan iframe.contentWindow.
      if (!/^https:\/\/(?:script\.google\.com|[a-z0-9-]+\.googleusercontent\.com)$/.test(event.origin)) return;
      if (event.data?.source !== 'bdg-sheets-bridge' || event.data?.nonce !== nonce) return;
      finish(resolve, event.data);
    };
    const timeout = setTimeout(() => finish(reject, new Error('Google Sheets did not respond. Check the bridge URL and deployment.')), 15000);
    window.addEventListener('message', onMessage);
    document.body.append(iframe, form);
    form.submit();
  });
}

function applyRemoteData(data) {
  const pendingLocalThemes = new Map(themes.filter(t => teamPin && themeDirtyIds.has(String(t.id))).map(t => [String(t.id), t]));
  themes = data.themes.map(t => pendingLocalThemes.get(String(t.id)) || normalizeThemePeriods(t));
  pendingLocalThemes.forEach((t, id) => {
    if (!themes.some(remote => String(remote.id) === id)) themes.push(t);
  });
  briefs = data.briefs;
  milestones = data.milestones;
  return pendingLocalThemes.size > 0;
}

function showSheetRetry() {
  syncNotice('retry', teamPin ? 'Sheets unavailable · Edits will stay on this device.' : 'Showing local data · Sheets unavailable.');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = 'Retry';
  retry.addEventListener('click', loadFromSheet);
  $('#syncNotice').append(retry);
}

async function loadFromSheet() {
  // Never replace local edits with a late read or automatically replay a save.
  if (sheetReadPending || sheetReady || saveVersion) return;
  sheetReadPending = true;
  const notice = $('#syncNotice');
  if (notice.dataset.kind === 'retry') syncNotice('retry', 'Reconnecting to Google Sheets…');
  let result;
  try {
    result = await bridgeRequest('read', {});
    if (!result.ok) throw new Error('Sheets read failed.');
  } catch (error) {
    console.warn('Sheets read failed', error);
    if (!saveVersion) showSheetRetry();
    return;
  } finally {
    sheetReadPending = false;
  }
  if (saveVersion) return;
  const data = result.data;
  if (!(Number(result.schemaVersion) >= 2) || !Array.isArray(data?.themes) || !data.themes.length ||
      !Array.isArray(data.briefs) || !Array.isArray(data.milestones)) {
    syncNotice('error', 'Incomplete Sheets data · Local data kept');
    return;
  }
  notice.hidden = true;
  try {
    confirmedPillars = pillarMap(data.briefs);
    confirmedBriefPhotos = briefPhotoMap(data.briefs);
    const hasPendingThemes = applyRemoteData(data);
    sheetReady = true;
    updateNotifIndicator();
    render();
    if (hasPendingThemes) saveAll();
  } catch (error) {
    console.error('Could not display campaign data', error);
    syncNotice('error', 'Sheets responded · Could not display campaign data');
  }
}

window.addEventListener('online', () => {
  if ($('#syncNotice').dataset.kind === 'retry') loadFromSheet();
});

function closeAccessGate(role) {
  document.body.dataset.access = role;
  const gate = $('#accessGate');
  gate.classList.add('is-unlocked');
  setTimeout(() => { gate.hidden = true; gate.classList.remove('is-unlocked'); }, 360);
}

function initAccessGate() {
  const gate = $('#accessGate');
  if (!gate) return;
  const digits = $$('.pin-digit', gate);
  const unlock = $('#unlockButton');
  const error = $('#accessError');
  const updateUnlock = () => { unlock.disabled = digits.some((input) => !/^\d$/.test(input.value)); };
  digits.forEach((input, index) => {
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(-1);
      error.textContent = '';
      updateUnlock();
      if (input.value && index < digits.length - 1) digits[index + 1].focus();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Backspace' && !input.value && index > 0) digits[index - 1].focus();
      if (event.key === 'ArrowLeft' && index > 0) digits[index - 1].focus();
      if (event.key === 'ArrowRight' && index < digits.length - 1) digits[index + 1].focus();
    });
    input.addEventListener('paste', (event) => {
      const pasted = event.clipboardData?.getData('text')?.replace(/\D/g, '').slice(0, 6);
      if (!pasted) return;
      event.preventDefault();
      pasted.split('').forEach((char, i) => { if (digits[i]) digits[i].value = char; });
      digits[Math.min(pasted.length, 5)].focus();
      updateUnlock();
    });
  });
  const showAdminPanel = (show) => {
    $('#roleChoice').hidden = show;
    $('#adminPanel').hidden = !show;
    error.textContent = '';
    digits.forEach((input) => { input.value = ''; });
    updateUnlock();
    (show ? digits[0] : $('#adminButton')).focus();
  };
  $('#adminButton').addEventListener('click', () => showAdminPanel(true));
  $('#backButton').addEventListener('click', () => showAdminPanel(false));
  $('#guestButton').addEventListener('click', () => {
    sheetReady = false;
    loadFromSheet();
    closeAccessGate('guest');
  });
  $('#accessForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (unlock.disabled) return;
    const pin = digits.map((input) => input.value).join('');
    if (pin !== String(window.BDG_TEAM_PIN)) {
      error.textContent = 'That PIN did not match. Try again.';
      digits.forEach((input) => { input.value = ''; });
      digits[0].focus();
      updateUnlock();
      return;
    }
    teamPin = pin;
    $('#backButton').disabled = true;
    unlock.disabled = true;
    unlock.textContent = 'Loading data…';
    error.textContent = '';
    await loadFromSheet();
    closeAccessGate('team');
    unlock.textContent = 'Unlock Dashboard';
    updateUnlock();
  });
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
const photoImg = (key) => `<img class="photo-image photo-${esc(key)}" src="${esc(PHOTO_PRESETS[key] || PHOTO_PRESETS.rainStory)}" alt="Bukit Darmo Golf" loading="lazy">`;
const THEME_PHOTO_DEFAULTS = { rain: 'rainStory', morning: 'rangeTheme', perfect: 'golfExperience', more: 'differentTheme', green: 'finaleTheme' };
const themePhotoKey = theme => theme?.photo || THEME_PHOTO_DEFAULTS[theme?.id] || 'rainStory';
function themePhotoSource(theme) {
  if (PHOTO_PRESETS[themePhotoKey(theme)]) return PHOTO_PRESETS[themePhotoKey(theme)];
  if (theme?.photo && /^[a-f0-9-]+\.(jpg|png|webp|gif|avif)$/.test(theme.photo)) return `http://127.0.0.1:4179/photo/${encodeURIComponent(theme.photo)}`;
  return PHOTO_PRESETS[themePhotoKey(theme)];
}
const themePhotoMarkup = theme => {
  const adjust = theme?.photoAdjust || {};
  const ratio = adjust.ratio || '16/9';
  return `<img class="photo-image photo-${esc(themePhotoKey(theme))}" src="${esc(themePhotoSource(theme))}" alt="Bukit Darmo Golf" loading="lazy" style="object-fit:${adjust.fit === 'contain' ? 'contain' : 'cover'};object-position:${Number(adjust.x ?? 50)}% ${Number(adjust.y ?? 50)}%;aspect-ratio:${ratio === 'original' ? 'auto' : esc(ratio)};transform:scale(${Math.max(1, Math.min(3, Number(adjust.zoom) || 1))})">`;
};
const PHOTO_LIBRARY = [];
let photoServerToken = '';
let selectedPhotoDataUrl = '';
function themeTitleParts(theme, language) {
  const translatedName = campaignCopy(theme, 'name', language) || theme.name;
  if (language === 'id' && theme.translations?.id?.name && !theme.translations.id.accentWord && !theme.translations.id.restWord) return [translatedName, ''];
  return [campaignCopy(theme, 'accentWord', language) || translatedName, campaignCopy(theme, 'restWord', language) || ''];
}
const pad2 = (n) => String(n).padStart(2, '0');
const clampMonth = (n) => Math.max(1, Math.min(6, Number(n) || 1));

function getThemeBriefs(id) {
  return briefs.filter((b) => b.themeId === id).sort((a, b) => a.order - b.order);
}

let toastTimer = null;
function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

function updateNotifIndicator() {
  const pending = milestones.filter((m) => !m.done).length;
  const dot = $('#notifDot');
  if (dot) dot.hidden = pending === 0;
}

function renderNotifPopover() {
  const pop = $('#notifPopover');
  const pending = milestones.filter((m) => !m.done);
  pop.innerHTML = `
    <h4>Ops &amp; Campaign Checks (${pending.length} pending)</h4>
    ${milestones.slice(0, 4).map((m) => `
      <div class="notif-item">
        <span class="notif-badge ${m.done ? 'done' : ''}"></span>
        <span>${esc(m.label)}</span>
      </div>
    `).join('') || '<p class="notif-empty">All campaign milestones cleared.</p>'}
    <button class="btn gold sm" type="button" id="notifGoPlan" style="width:100%">Open Plan &amp; Timeline</button>
  `;
  $('#notifGoPlan')?.addEventListener('click', () => {
    closeNotif();
    go('plan');
  });
}

function closeNotif() {
  const pop = $('#notifPopover');
  const btn = $('#notifBtn');
  if (pop) pop.hidden = true;
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function updateChrome() {
  const mobileBack = document.getElementById('mobileBack');
  if (mobileBack) mobileBack.hidden = state.route === 'home';
  const t = themes.find((x) => x.id === state.themeId) || themes[0];
  const b = briefs.find((x) => x.id === state.briefId);

  const crumbMap = {
    home: 'HOME / 2027',
    campaigns: 'CAMPAIGN BRIEF / 2027',
    theme: `CAMPAIGN BRIEF / ${(t?.name || 'THEME').toUpperCase()}`,
    brief: `CAMPAIGN BRIEF / ${(t?.name || 'THEME').toUpperCase()} / ${(b?.title || 'BRIEF').toUpperCase()}`,
    plan: 'PLAN & TIMELINE / 2027',
    about: 'CREATIVE DESIGN / 2027',
  };
  $('#crumb').textContent = crumbMap[state.route] || 'CREATIVE BRIEF & PLAN';

  $$('.nav-link[data-route]').forEach((btn) => {
    const r = btn.dataset.route;
    const isCampaignGroup = r === 'campaigns' && (state.route === 'campaigns' || state.route === 'theme' || state.route === 'brief');
    btn.classList.toggle('active', r === state.route || isCampaignGroup);
  });
}

/* ======================== VIEWS ======================== */

/* ---------- Content Pillar Mix ---------- */
const PILLARS = ['Course Experience', 'Educational', 'Lifestyle & Experience', 'USP & Promo', 'Entertain'];

// Nama kategori lama -> pilar standar
const PILLAR_ALIASES = {
  'golf experience': 'Course Experience', 'golf course showcase': 'Course Experience',
  'educational': 'Educational', 'education': 'Educational', 'golf tips': 'Educational',
  'lifestyle': 'Lifestyle & Experience', 'golf lifestyle': 'Lifestyle & Experience', 'golf fashion': 'Lifestyle & Experience',
  'promotion': 'USP & Promo', 'promo': 'USP & Promo', 'usp': 'USP & Promo',
  'entertainment': 'Entertain', 'comedy': 'Entertain',
};

// Pemetaan awal 25 brief bawaan (dipakai hanya jika field pillar masih kosong)
const DEFAULT_PILLAR_IDS = {
  'Course Experience': ['b1', 'b2', 'f401', 'm401', 'm403'],
  'Educational': ['b3', 'b5', 'r203', 'r204'],
  'Lifestyle & Experience': ['b4', 'r202', 'f402', 'f403', 'f404', 'm404'],
  'USP & Promo': ['r201', 'f405', 'm402', 'm405'],
  'Entertain': ['r205', 'g301', 'g302', 'g303', 'g304', 'g305'],
};

function resolvePillar(brief) {
  const own = String(brief.pillar || '').trim();
  if (PILLARS.includes(own)) return own;
  if (own) return PILLAR_ALIASES[own.toLowerCase()] || null;
  const preset = PILLARS.find((p) => DEFAULT_PILLAR_IDS[p].includes(brief.id));
  if (preset) return preset;
  const cat = String(brief.cat || '').split('/')[0].trim().toLowerCase();
  return PILLAR_ALIASES[cat] || null;
}

function getPillarStats(videos) {
  const totalVideos = videos.length;
  const resolved = videos.map(resolvePillar);
  const untagged = videos.filter((_, i) => !resolved[i]);
  // Metode sisa terbesar, supaya total persentase selalu tepat 100
  const buckets = [...PILLARS, null].map((name) => {
    const count = resolved.filter((p) => p === name).length;
    const exact = totalVideos > 0 ? (count * 100) / totalVideos : 0;
    return { name, count, percentage: Math.floor(exact), rest: exact % 1 };
  });
  let missing = totalVideos > 0 ? 100 - buckets.reduce((sum, b) => sum + b.percentage, 0) : 0;
  [...buckets].sort((a, b) => b.rest - a.rest || b.count - a.count).forEach((b) => {
    if (missing > 0 && b.count > 0) { b.percentage += 1; missing -= 1; }
  });
  return { totalVideos, pillars: buckets.filter((b) => b.name), untagged };
}

const videoLabel = (n, language = 'en') => `${n} ${language === 'id' || n === 1 ? 'Video' : 'Videos'}`;

function pillarSection({ totalVideos, pillars, untagged }) {
  return `
    <section class="panel glass pillar-panel">
      <div class="panel-head">
        <div class="panel-title">${icon('layers')} <span>Content Pillar Mix</span>
          <span class="panel-meta">· ${totalVideos} Planned ${totalVideos === 1 ? 'Video' : 'Videos'}</span></div>
      </div>
      <div class="pillar-grid">
        ${pillars.map((p) => `
          <div class="pillar-card">
            <span>${esc(p.name)}</span>
            <b>${p.percentage}%</b>
            <small>${videoLabel(p.count)}</small>
            <div class="pillar-bar"><i style="width:${p.percentage}%"></i></div>
          </div>`).join('')}
      </div>
      ${untagged.length ? `<p class="pillar-note">Belum punya pilar (${untagged.length}): ${untagged.map((b) => esc(b.title)).join(', ')}</p>` : ''}
    </section>`;
}

function viewHome() {
  const monthOf = (t) => MONTHS.findIndex((m) => String(t.period).toLowerCase().startsWith(m.toLowerCase()));
  const spotlight = themes.slice(0, 5).sort((a, b) => monthOf(a) - monthOf(b));
  return `
    <section class="hero-home">
      <div class="home-mobile-intro">
        <div class="home-head-topline">
          <div class="hero-welcome">WELCOME TO REDISCOVER</div>
          <button class="home-mobile-account" id="homeMobileAccountBtn" type="button" aria-label="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}" title="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}">${icon('logout')}</button>
        </div>
        <h1 class="hero-title">Bukit Darmo Golf</h1>
        <p class="hero-sub">6-Month Campaign Plan · Jan – Jun 2027</p>
      </div>
      <div class="info-strip glass">
        <div class="info-cell">
          <div class="info-icon">${icon('calendar')}</div>
          <div>
            <strong>Active Campaign</strong>
            <span>Rediscover Bukit Darmo Golf</span>
            <small>January – June 2027</small>
          </div>
        </div>
        <div class="info-cell">
          <div class="info-icon">${icon('target')}</div>
          <div>
            <strong>Club Dashboard</strong>
            <span>Manage campaigns, brand assets, and creative plans.</span>
          </div>
        </div>
      </div>
    </section>

    <section class="panel glass">
      <div class="panel-head">
        <div class="panel-title">
          ${icon('layers')}
          <span>Current Campaign Spotlight</span>
        </div>
        <button class="btn gold" type="button" data-route="campaigns">${icon('grid')} Select Theme</button>
      </div>
      <div class="spotlight-grid">
        ${spotlight.map((t) => `
          <article class="theme-card" data-open-theme="${esc(t.id)}" tabindex="0" role="button">
            <div class="photo">${themePhotoMarkup(t)}
              <span class="month-pill">${esc(t.period)}</span>
            </div>
            <div class="theme-copy">
              <h3>${esc(t.name)}</h3>
            <p>${esc(t.desc || '')}</p>
            </div>
            <span class="round-arrow" aria-hidden="true">${icon('arrow')}</span>
          </article>
        `).join('')}
      </div>
    </section>

    ${pillarSection(getPillarStats(briefs))}

    <section class="panel glass summary-panel">
      <div>
        <div class="panel-title">${icon('doc')} Campaign Summary</div>
        <p class="summary-copy">Rediscover Bukit Darmo Golf brings together six months of stories about the course, golf experience, people, and community.</p>
      </div>
      <div class="summary-pills">
        <span>${icon('video')}${videoLabel(briefs.length)}</span><span>${icon('reels')}Reels : IG · FB · TikTok</span><span>${icon('globe')}SEO Article: Website</span>
      </div>
    </section>
  `;
}

function viewCampaigns() {
  return `
    <section class="page-head campaign-head">
      <div class="campaign-heading-copy">
        <div class="campaign-head-topline">
          <div class="eyebrow page-heading-label">CAMPAIGN BRIEF</div>
          <button class="campaign-mobile-account" id="campaignMobileAccountBtn" type="button" aria-label="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}" title="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}">${icon('logout')}</button>
        </div>
        <h1 class="hero-title page-heading-title">Campaign Themes</h1>
        <p class="hero-sub">Explore monthly themes, content briefs, and creative direction.</p>
      </div>
      <button class="btn gold" type="button" id="addThemeBtn">${icon('plus')} Add Theme</button>
    </section>

    <section class="panel glass">
      <div class="theme-select-grid">
        ${themes.map((t) => `
          <div class="theme-card-wrap">
            <article class="theme-card ${t.id === state.themeId ? 'selected' : ''}" data-open-theme="${esc(t.id)}" tabindex="0" role="button">
              <div class="photo">${themePhotoMarkup(t)}
                <span class="month-pill">${esc(t.period)}</span>
              </div>
              <div class="theme-copy">
                <h3>${esc(t.name)}</h3>
                <p>${esc(t.desc || '')}</p>
              </div>
              <span class="round-arrow" aria-hidden="true">${icon('arrow')}</span>
            </article>
            <button class="theme-card-edit team-only" type="button" data-edit-theme="${esc(t.id)}" aria-label="Edit ${esc(t.name)}">${icon('edit')}<span>Edit</span></button>
          </div>
        `).join('')}
        <button class="add-tile" type="button" id="addThemeTile">
          <span class="plus-circle">＋</span>
          <b>Add New Theme</b>
          <small>Plan the next creative theme.</small>
        </button>
      </div>
    </section>
  `;
}

function languageButtons() {
  return `<div class="brief-language" role="group" aria-label="Description language">
    <button type="button" data-brief-lang="en" aria-pressed="${state.briefLanguage === 'en'}">EN</button>
    <button type="button" data-brief-lang="id" aria-pressed="${state.briefLanguage === 'id'}">ID</button>
  </div>`;
}

function viewTheme() {
  const t = themes.find((x) => x.id === state.themeId) || themes[0];
  const copy = field => campaignCopy(t, field, state.briefLanguage);
  const list = getThemeBriefs(t.id);
  const [accent, rest] = themeTitleParts(t, state.briefLanguage);
  const overviewParas = Array.isArray(copy('overview')) ? copy('overview') : [copy('desc')];
  const recs = Array.isArray(copy('recommendations')) ? copy('recommendations') : [];
  const conclusionParas = Array.isArray(copy('conclusion')) ? copy('conclusion') : [];
  const quote = copy('quote');

  return `
    <div class="detailbar theme-detailbar">
      <div class="theme-topline">
        <a class="back-link" href="/" data-route="campaigns">
          <span class="theme-back-icon">${icon('chevron-l')}</span>
          <span class="theme-back-desktop">Back to Campaign Themes</span>
          <span class="theme-back-mobile">CAMPAIGN THEMES</span>
        </a>
        <div class="theme-top-controls">
          ${languageButtons()}
          <button class="mobile-account" type="button" id="mobileAccountBtn" aria-label="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}" title="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}">${icon('logout')}</button>
        </div>
      </div>
      <div class="detail-actions theme-actionbar">
        <span class="month-pill inline">${esc(copy('periodFull') || copy('period'))}</span>
        <button class="btn secondary sm" type="button" id="editThemeBtn">${icon('edit')} Edit Theme</button>
        <button class="btn gold sm" type="button" id="addBriefBtn">${icon('plus')} Add Brief</button>
      </div>
    </div>

    <section class="rain-hero glass">
      <div>
        <div class="eyebrow gold">CAMPAIGN SUMMARY &amp; EXECUTION PLAN</div>
        <h1><em>${esc(accent)}</em>${rest ? ` ${esc(rest)}` : ''}</h1>
        <p class="rain-tagline">${esc(copy('tagline') || copy('desc'))}</p>
        ${quote ? `<div class="quote-box">“${esc(quote)}”</div>` : ''}
      </div>
      <div class="photo hero-cover">${themePhotoMarkup(t)}
        <span class="count-pill">${videoLabel(list.length, state.briefLanguage)}</span>
      </div>
      <span class="hero-period-mobile">${esc(copy('periodFull') || copy('period'))}</span>
    </section>

    <section class="overview-flow-grid">
      <div class="panel glass overview-card">
        <h2 class="section-heading">CAMPAIGN OVERVIEW</h2>
        ${overviewParas.map((p) => `<p>${esc(p)}</p>`).join('')}
        ${quote ? `
          <div class="main-message-box">
            <span>Main Campaign Message</span>
            <p>“${esc(quote)}”</p>
          </div>
        ` : ''}
      </div>

      <div class="panel glass flow-panel">
        <h2 class="section-heading">CONTENT FLOW &amp; PUBLISHING ORDER</h2>
        <div class="flow-sub">Campaign Period: ${esc(copy('periodFull') || copy('period'))}</div>
        <p class="flow-mobile-intro">Recommended publishing order for a connected storytelling experience.</p>
        ${copy('flowIntro') ? `<p class="flow-intro">${esc(copy('flowIntro'))}</p>` : ''}
        ${list.length ? `
          <div class="flow-table-wrap">
            <table class="flow-table">
              <thead>
                <tr>
                  <th style="width:68px">Order</th>
                  <th>Content</th>
                  <th>Story Focus</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((b) => `
                  <tr data-open-brief="${esc(b.id)}">
                    <td><span class="order-chip">${pad2(b.order)}</span></td>
                    <td class="title-cell">${esc(b.title)}</td>
                    <td>${esc(briefStoryFocus(b, state.briefLanguage))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="flow-mobile-timeline" role="list">
            ${list.map((b) => `
              <article class="flow-mobile-item" role="listitem">
                <div class="flow-mobile-card" data-open-brief="${esc(b.id)}" role="button" tabindex="0" aria-label="Open ${esc(b.title)}">
                  <span class="flow-mobile-number">${pad2(b.order)}</span>
                  <span class="flow-mobile-copy">
                    <strong>${esc(b.title)}</strong>
                    <small>STORY FOCUS</small>
                    <span>${esc(briefStoryFocus(b, state.briefLanguage))}</span>
                  </span>
                </div>
              </article>
            `).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <p>No content briefs scheduled for this theme yet.</p>
            <button class="btn gold sm" type="button" id="emptyAddBrief">${icon('plus')} Add First Brief</button>
          </div>
        `}
      </div>
    </section>

    <section class="panel glass">
      <div class="panel-head" style="margin-bottom:14px">
        <h2 class="section-heading" style="margin:0">CONTENT LINE-UP</h2>
        <span class="panel-meta">${list.length ? 'Click a card to open full brief' : 'Ready for new content briefs'}</span>
      </div>
      ${list.length ? `
        <div class="brief-grid">
          ${list.map((b, index) => `
            <article class="brief-card" data-open-brief="${esc(b.id)}" tabindex="0" role="button">
              <div class="photo">${briefPhotoMarkup(b)}
                <span class="month-pill">${pad2(index + 1)}</span>
              </div>
              <div class="brief-body">
                <div class="brief-cat">${esc(b.cat)}</div>
                <h3>${esc(b.title)}</h3>
                <p>${esc(briefCopy(b, 'summary', state.briefLanguage) || briefCopy(b, 'concept', state.briefLanguage))}</p>
              </div>
              <span class="round-arrow" aria-hidden="true">${icon('arrow')}</span>
            </article>
          `).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <p>Start building out videos and creative concepts for <strong>${esc(copy('name') || t.name)}</strong>.</p>
          <button class="btn secondary sm" type="button" id="emptyAddBrief2">${icon('plus')} Create Content Brief</button>
        </div>
      `}
    </section>

    <section class="rec-conclusion-grid">
      <div class="panel glass">
        <h2 class="section-heading">PRODUCTION RECOMMENDATIONS</h2>
        ${recs.length ? `
          <ul class="gold-list">
            ${recs.map((r) => `<li>${esc(r)}</li>`).join('')}
          </ul>
        ` : `<p class="summary-copy">No production notes recorded yet.</p>`}
      </div>
      <div class="panel glass conclusion-card">
        <h2 class="section-heading">CAMPAIGN CONCLUSION</h2>
        ${conclusionParas.map((p) => `<p>${esc(p)}</p>`).join('')}
        ${quote ? `<div class="quote-box">“${esc(quote)}”</div>` : ''}
      </div>
    </section>
  `;
}

function briefStoryFocus(brief, language) {
  if (language === 'id' && !hasBriefTranslation(brief, 'storyFocus')) {
    return briefCopy(brief, 'summary', language) || brief.storyFocus || brief.concept;
  }
  return briefCopy(brief, 'storyFocus', language) || briefCopy(brief, 'concept', language) || briefCopy(brief, 'summary', language);
}

// Older rows can store a single note as plain text instead of a list.
function briefListItems(field, value) {
  const items = Array.isArray(value) ? value : typeof value === 'string' ? value.split(/\r?\n/) : [];
  const filled = items.filter(item => item != null && String(item).trim());
  if (field !== 'focus') return filled;
  return filled.map(item => Array.isArray(item) ? item : String(item).split(/\s*\|\s*/, 2));
}

function viewBrief() {
  const b = briefs.find((x) => x.id === state.briefId) || briefs[0];
  if (!b) return viewTheme();
  const t = themes.find((x) => x.id === b.themeId) || themes[0];
  const siblings = getThemeBriefs(t.id);
  const statusClass = b.status === 'Ready' ? 'status-ready' : b.status === 'In Progress' ? 'status-progress' : 'status-draft';
  const copy = field => briefCopy(b, field, state.briefLanguage);
  const visual = briefListItems('visual', copy('visual'));
  const focus = briefListItems('focus', copy('focus'));
  const safety = briefListItems('safety', copy('safety'));

  return `
    <div class="detailbar">
      <a class="back-link" href="/" id="backToTheme">${icon('chevron-l')} Back to ${esc(campaignCopy(t, 'name', state.briefLanguage) || t.name)}</a>
      <div class="detail-actions">
        ${languageButtons()}
        ${siblings.length > 1 ? `
          <button class="btn secondary sm" type="button" id="prevBriefBtn">‹ Prev</button>
          <button class="btn secondary sm" type="button" id="nextBriefBtn">Next ›</button>
        ` : ''}
        <button class="btn danger sm" type="button" id="deleteBriefBtn">${icon('trash')} Delete</button>
        <button class="btn gold sm" type="button" id="editBriefBtn">${icon('edit')} Edit Brief</button>
      </div>
    </div>

    <section class="content-hero glass">
      <div>
        <div class="pills">
          <span class="pill gold">CONTENT ${pad2(b.order)}</span>
          <span class="pill">${esc(b.cat)}</span>
          <span class="pill">${esc(b.duration)}</span>
          <span class="pill ${statusClass}">${esc(b.status || 'Draft')}</span>
        </div>
        <h1>${esc(b.title)}</h1>
        <div class="concept">Concept: ${esc(copy('concept') || '—')}</div>
      </div>
      <div class="photo content-photo">${briefPhotoMarkup(b)}</div>
    </section>

    <section class="brief-info-grid">
      <div class="panel glass brief-panel">
        <h2 class="section-heading">CONTENT SUMMARY</h2>
        <p class="field-copy" style="margin:0">${esc(copy('summary') || copy('concept'))}</p>
      </div>
      <div class="panel glass brief-panel">
        <h2 class="section-heading">OBJECTIVE</h2>
        <p class="field-copy" style="margin:0">${esc(copy('objective'))}</p>
      </div>
      <div class="panel glass brief-panel ost-block">
        <h2 class="section-heading">ON-SCREEN TEXT &amp; CTA</h2>
        <div class="field-label">On-Screen Text</div>
        <p>“${esc(copy('ost'))}”</p>
        <div class="field-label">Closing CTA</div>
        <p>“${esc(copy('cta'))}”</p>
      </div>
    </section>

    <section class="brief-middle-grid">
      <div class="panel glass brief-panel">
        <h2 class="section-heading">HOOK &amp; KEY MESSAGE</h2>
        <div class="hook-grid">
          <div><div class="field-label">Hook</div><div class="field-copy">“${esc(copy('hook'))}”</div></div>
          <div><div class="field-label">Key Message</div><div class="field-copy">“${esc(copy('key'))}”</div></div>
        </div>
      </div>
      <div class="panel glass brief-panel">
        <h2 class="section-heading">VISUAL &amp; EDITING DIRECTION</h2>
        ${visual.length ? `<ul class="gold-list">${visual.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>` : '<p class="summary-copy">No visual notes added yet.</p>'}
      </div>
    </section>

    <section class="brief-bottom-grid">
      <div class="panel glass brief-panel">
        <h2 class="section-heading">FOCUS SHOTS</h2>
        ${focus.length ? `<div class="focus-grid">${focus.map((f, i) => `<div class="focus-item"><span class="n">${pad2(i + 1)}</span><div><b>${esc(f[0])}</b><small>${esc(f[1])}</small></div></div>`).join('')}</div>` : '<p class="summary-copy">No focus shots listed yet. Click Edit Brief to add shot directions.</p>'}
      </div>
      <div class="panel glass brief-panel">
        <h2 class="section-heading">PRODUCTION &amp; SAFETY NOTES</h2>
        ${safety.length ? `<ul class="gold-list">${safety.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : '<p class="summary-copy">Confirm safety clearance with Golf Operations.</p>'}
      </div>
    </section>
  `;
}

function campaignProgressPanel() {
  const count = items => items.filter(b => b.status === 'Published').length;
  const done = count(briefs);
  const pct = briefs.length ? Math.round(done * 100 / briefs.length) : 0;
  const groups = themes.map(t => ({name:t.name, items:briefs.filter(b => b.themeId === t.id)}));
  const other = briefs.filter(b => !themes.some(t => t.id === b.themeId));
  if (other.length) groups.push({name:'Other content', items:other});
  return `<aside class="panel glass campaign-progress" aria-live="polite">
    <div class="milestone-head">${icon('flag')} Campaign Progress</div>
    <div class="pub-ring" style="--published:${pct}%">${pct}%</div>
    <p><strong>${done} of ${briefs.length}</strong> published</p>
    ${groups.map(({name,items}) => {
      const total = count(items);
      return `<div class="pub-theme"><span>${esc(name)}</span><b>${total} / ${items.length}</b>
        <progress aria-label="${esc(name)} published" value="${total}" max="${items.length || 1}"></progress></div>`;
    }).join('')}
  </aside>`;
}

let mobilePlanMonth = 1;

function planThemeRange(theme) {
  if (!theme) return '';
  const start = clampMonth(theme.startMonth);
  const end = Math.min(6, start + Math.max(1, Number(theme.spanMonths) || 1) - 1);
  return start === end ? MONTHS[start - 1] : MONTHS[start - 1] + ' – ' + MONTHS[end - 1];
}

function applyMobilePlanMonth() {
  const grid = document.getElementById('ganttRows');
  if (!grid) return;
  const mobile = window.matchMedia('(max-width: 720px)').matches;
  const visibleThemes = new Set();
  let count = 0;
  grid.querySelectorAll('.gantt-row[data-plan-start]').forEach(row => {
    const visible = !mobile || (Number(row.dataset.planStart) <= mobilePlanMonth && mobilePlanMonth <= Number(row.dataset.planEnd));
    row.hidden = !visible;
    if (visible) { visibleThemes.add(row.dataset.themeId); count++; }
  });
  grid.querySelectorAll('.timeline-theme-label[data-theme-id]').forEach(label => {
    label.hidden = mobile && !visibleThemes.has(label.dataset.themeId);
  });
  document.querySelectorAll('[data-plan-month]').forEach(button => {
    const active = Number(button.dataset.planMonth) === mobilePlanMonth;
    button.setAttribute('aria-pressed', String(active));
  });
  const empty = document.getElementById('planMonthEmpty');
  if (empty) empty.hidden = !mobile || count > 0;
}

window.addEventListener('resize', applyMobilePlanMonth);

function viewPlan() {

  const matchingBriefs = briefs.filter((b) => {
    if (state.planFilter === 'draft') return (b.status || 'Draft') === 'Draft';
    if (state.planFilter.startsWith('theme:')) return b.themeId === state.planFilter.slice(6);
    return true;
  });
  const themeOrder = new Map(themes.map((theme, index) => [theme.id, index]));
  const filteredBriefs = matchingBriefs.slice().sort((a, b) =>
    (themeOrder.get(a.themeId) ?? 999) - (themeOrder.get(b.themeId) ?? 999) || a.order - b.order);

  return `
    <section class="page-head">
      <div>
        <div class="eyebrow page-heading-label">PRODUCTION SCHEDULE</div>
        <h1 class="hero-title page-heading-title">Plan &amp; Timeline</h1>
        <p class="hero-sub">Track publishing sequences, monthly targets, and campaign milestones.</p>
      </div>
      <div class="plan-mobile-actions">
        <button class="plan-mobile-add" type="button" id="mobileScheduleBtn" aria-label="Add schedule" title="Add schedule">${icon('plus')}</button>
        <button class="plan-mobile-account" type="button" id="planMobileAccountBtn" aria-label="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}" title="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}">${icon('logout')}</button>
      </div>
    </section>

    <div class="plan-mobile-months glass" role="group" aria-label="Filter by month">
      ${MONTHS.map((month, index) => `<button type="button" data-plan-month="${index + 1}" aria-pressed="${mobilePlanMonth === index + 1}">${month.toUpperCase()}</button>`).join('')}
    </div>

    <div class="filter-bar">
      <div class="pill-tabs glass" role="tablist" aria-label="Filter timeline">
        <button class="pill-tab ${state.planFilter === 'all' ? 'active' : ''}" type="button" data-plan-filter="all">All</button>
        ${themes.map((t) => `<button class="pill-tab ${state.planFilter === 'theme:' + t.id ? 'active' : ''}" type="button" data-plan-filter="theme:${esc(t.id)}">${esc(t.name)}</button>`).join('')}
        <button class="pill-tab ${state.planFilter === 'draft' ? 'active' : ''}" type="button" data-plan-filter="draft">Draft</button>
      </div>
      <button class="btn gold" type="button" id="scheduleBtn">${icon('plus')} Schedule</button>
    </div>

    <div class="plan-mobile-filterbar">
      <label class="plan-mobile-select-wrap">Filter:
        <select id="planMobileFilter" aria-label="Filter themes">
          <option value="all" ${state.planFilter === 'all' ? 'selected' : ''}>All Themes</option>
          ${themes.map(theme => `<option value="theme:${esc(theme.id)}" ${state.planFilter === 'theme:' + theme.id ? 'selected' : ''}>${esc(theme.name)}</option>`).join('')}
          <option value="draft" ${state.planFilter === 'draft' ? 'selected' : ''}>Draft</option>
        </select>
      </label>
      <span class="plan-mobile-status ${document.body.dataset.access === 'guest' ? 'is-guest' : sheetReady && !['error','retry'].includes(document.getElementById('syncNotice')?.dataset.kind) ? 'is-synced' : 'is-local'}">
        ${document.body.dataset.access === 'guest' ? 'Guest Mode' : sheetReady && !['error','retry'].includes(document.getElementById('syncNotice')?.dataset.kind) ? 'Synced' : 'Local Mode'}
      </span>
    </div>

    <section class="plan-grid">
      <div class="panel glass">
        <div class="gantt-track-wrap">
          <div class="gantt-inner">
            <div class="gantt-header">
              <div class="col-name">Sequence (drag to reorder)</div>
              ${MONTHS.map((m, i) => `<div class="month-heading">${m}<span class="month-resize" data-month-resize="${i}" aria-hidden="true"></span></div>`).join('')}
              <div class="published-heading" aria-hidden="true"></div>
            </div>

            <div class="gantt-rows" id="ganttRows">
              ${filteredBriefs.map((b, idx) => {
                const start = clampMonth(b.startMonth);
                const span = Math.max(1, Math.min(7 - start, Number(b.spanMonths) || 1));
                const colStart = start + 1;
                const pillar = resolvePillar(b) || 'Belum punya pilar';
                const period = span === 1 ? MONTHS[start - 1] : MONTHS[start - 1] + ' – ' + MONTHS[start + span - 2];
                return `
                  ${idx === 0 || filteredBriefs[idx - 1].themeId !== b.themeId ? `<div class="timeline-theme-label" data-theme-id="${esc(b.themeId)}">${esc(themes.find(t => t.id === b.themeId)?.name || 'Other content')}<span class="plan-theme-period"> · ${esc(planThemeRange(themes.find(t => t.id === b.themeId)))}</span></div>` : ''}
                  <div class="gantt-row" draggable="true" data-brief-row="${esc(b.id)}" data-theme-id="${esc(b.themeId)}" data-plan-start="${start}" data-plan-end="${start + span - 1}">
                    <div class="gantt-item">
                      <span class="drag-handle" title="Drag to reorder">${icon('grip')}</span>
                      <div class="gantt-label" data-open-brief="${esc(b.id)}">
                        <strong>${esc(b.title)}</strong>
                        <small><span class="timeline-pillar" data-pillar="${esc(pillar)}">${esc(pillar)}</span></small>
                      </div>
                    </div>
                    <div class="gantt-bar-wrap" style="grid-column: ${colStart} / span ${span};" data-edit-sched="${esc(b.id)}" title="${esc(b.title)} · ${period} · ${esc(b.status || 'Draft')}">
                      <div class="gantt-bar">
                        <span class="schedule-handle start" data-resize="start" aria-hidden="true"></span>
                        <span class="schedule-period">${period}</span>
                        <span class="schedule-handle end" data-resize="end" aria-hidden="true"></span>
                      </div>
                    </div>
                    <label class="published-cell" title="Published">
                      <input type="checkbox" class="pub-check" data-published="${esc(b.id)}" aria-label="Published — ${esc(b.title)}" ${b.status === 'Published' ? 'checked' : ''} ${document.body.dataset.access === 'team' ? '' : 'disabled'}>
                    </label>
                    <span class="plan-readonly-status" data-status="${esc(b.status || 'Draft')}">${b.status === 'Published' ? 'Published' : b.status === 'Ready' ? 'Ready' : 'Planned'}</span>
                  </div>
                `;
              }).join('') || `<div class="empty-state"><p>No items match this filter.</p></div>`}


            </div>
            <p class="plan-month-empty" id="planMonthEmpty" hidden>No content scheduled for this month.</p>
          </div>
        </div>
      </div>

      ${campaignProgressPanel()}
    </section>
  `;
}

function viewAbout() {
  const ambassadors = [
    ['Kiradech W.', '@kiradech.w', 'https://instagram.com/kiradech.w'],
    ['Annette Ariella', '@annetteariella', 'https://instagram.com/annetteariella'],
    ['Giwen', '@giwen_gg', 'https://instagram.com/giwen_gg'],
    ['Annabel Farah', '@annabel_farah31', 'https://instagram.com/annabel_farah31'],
    ['Roberts', '@robertszz0', 'https://instagram.com/robertszz0'],
    ['Ezra Soetopo', '@ezra_soetopo', 'https://instagram.com/ezra_soetopo'],
  ];
  return `
    <section class="page-head creative-head">
      <div class="creative-head-copy">
        <div class="eyebrow page-heading-label">BUKIT DARMO GOLF</div>
        <h1 class="hero-title page-heading-title">Creative <span>Design</span></h1>
        <p class="hero-sub">Central creative workspace for the Rediscover Bukit Darmo Golf 2027 campaign.</p>
      </div>
      <div class="creative-head-tools">
        <span class="creative-save-pill"><span aria-hidden="true" class="creative-save-dot"></span>Auto-saved · Local Storage</span>
        <button class="creative-mobile-account" id="creativeMobileAccountBtn" type="button" aria-label="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}" title="${document.body.dataset.access === 'guest' ? 'Sign In' : 'Logout'}">${icon('logout')}</button>
      </div>
    </section>

    <section class="stats-grid creative-stats" aria-label="Campaign metrics">
      <article class="panel glass stat-card creative-stat">
        <span class="creative-stat-icon">${icon('layers')}</span>
        <div class="val">${themes.length}</div>
        <div class="lbl">Campaign Themes</div>
        <span class="creative-stat-pill">+&nbsp; 6 Month Plan</span>
      </article>
      <article class="panel glass stat-card creative-stat">
        <span class="creative-stat-icon">${icon('brief')}</span>
        <div class="val">${briefs.length}</div>
        <div class="lbl">Content Briefs</div>
        <span class="creative-stat-pill">${PILLARS.length} Content Pillars</span>
      </article>
      <article class="panel glass stat-card creative-stat creative-stat-platforms">
        <span class="creative-stat-icon">${icon('globe')}</span>
        <div class="val">4</div>
        <div class="lbl">Publishing Platforms</div>
        <span class="creative-stat-pill">3 Social Media + Website</span>
      </article>
    </section>

    <section class="creative-ba" aria-labelledby="baInstagramHeading">
      <h2 class="section-heading" id="baInstagramHeading">${icon('instagram')} BA INSTAGRAM</h2>
      <div class="creative-ba-grid">
        ${ambassadors.map(([name, handle, profile]) => `
          <article class="glass creative-ba-card">
            <span class="creative-ba-icon">${icon('instagram')}</span>
            <div class="creative-ba-copy"><strong>${esc(name)}</strong><span>${esc(handle)}</span></div>
            <a class="creative-ba-link" href="${esc(profile)}" target="_blank" rel="noopener noreferrer" aria-label="View ${esc(name)} on Instagram"><span>View Profile</span>${icon('profile-filled')}</a>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="panel glass workspace-backup-panel creative-backup">
      <div class="creative-backup-copy">
        <h2 class="section-heading">WORKSPACE DATA &amp; BACKUP</h2>
        <p class="summary-copy">Edits are saved automatically in your browser’s localStorage.<br>Export a JSON snapshot to back up or share.</p>
      </div>
      <div class="data-actions creative-backup-actions">
        <button class="btn gold sm" type="button" id="exportJsonBtn">${icon('download')} Export JSON Backup</button>
        <label class="btn secondary sm team-only" style="cursor:pointer">
          ${icon('upload')} Import JSON
          <input type="file" id="importJsonInput" accept="application/json" hidden>
        </label>
        <button class="btn danger sm" type="button" id="resetDataBtn">${icon('refresh')} Reset Demo Data</button>
      </div>
    </section>
  `;
}

/* ======================== RENDER & ROUTING ======================== */

function pageRoutes() { return ['home', 'campaigns', 'theme', 'brief', 'plan', 'about']; }
function rootUrl() {
  const url = new URL(location.href);
  url.hash = ''; url.search = '';
  if (url.protocol !== 'file:') url.pathname = '/';
  return url.href;
}
function saveRouteState(route, replace = false) {
  const saved = { ...history.state, bdgRoute: route, bdgTheme: state.themeId, bdgBrief: state.briefId };
  history[replace ? 'replaceState' : 'pushState'](saved, '', rootUrl());
}
function restoreRouteLocation() {
  const url = new URL(location.href);
  const legacy = url.hash.slice(1) || url.searchParams.get('view') || url.pathname.split('/').filter(Boolean)[0];
  const saved = history.state || {};
  const route = pageRoutes().includes(saved.bdgRoute) ? saved.bdgRoute :
    (pageRoutes().includes(legacy) ? legacy : 'home');
  state.route = route;
  const theme = themes.find(t => t.id === (saved.bdgTheme || url.searchParams.get('theme')));
  const brief = briefs.find(b => b.id === (saved.bdgBrief || url.searchParams.get('brief')));
  if (theme) state.themeId = theme.id;
  if (brief && route === 'brief') { state.briefId = brief.id; state.themeId = brief.themeId; }
  saveRouteState(route, true);
}
function go(route, pushPage = true) {
  state.route = pageRoutes().includes(route) ? route : 'home';
  saveRouteState(state.route, !pushPage);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.addEventListener('popstate', () => {
  restoreRouteLocation();
  render();
  window.scrollTo(0, 0);
});

function render() {
  updateChrome();
  const v = $('#view');
  const views = {
    home: viewHome,
    campaigns: viewCampaigns,
    theme: viewTheme,
    brief: viewBrief,
    plan: viewPlan,
    about: viewAbout,
  };
  v.innerHTML = (views[state.route] || viewHome)();
  wireView();
}

/* ======================== MODAL HELPERS ======================== */

const THEME_ID_TEXT_FIELDS = {
  name: 'themeIdName', accentWord: 'themeIdAccentWord', restWord: 'themeIdRestWord',
  period: 'themeIdPeriod', periodFull: 'themeIdPeriodFull', desc: 'themeIdDesc',
  tagline: 'themeIdTagline', quote: 'themeIdQuote', flowIntro: 'themeIdFlowIntro',
};
const THEME_LIST_FIELDS = { overview: 'overview', recommendations: 'recommendations', conclusion: 'conclusion', idOverview: 'overview', idRecommendations: 'recommendations', idConclusion: 'conclusion' };
function refreshListCard(row) {
  const values = $$('[data-list-value]', row).map(input => input.value.trim()).filter(Boolean);
  const summary = values.join(' — ') || 'New item';
  const ordinal = pad2(row.parentElement ? [...row.parentElement.children].indexOf(row) + 1 : 1);
  row.querySelector('.theme-list-order').textContent = ordinal;
  row.querySelector('.theme-list-summary').textContent = summary;
  const toggle = row.querySelector('.theme-list-toggle');
  toggle.setAttribute('aria-label', (toggle.getAttribute('aria-expanded') === 'true' ? 'Collapse' : 'Expand') + ' item ' + ordinal + ': ' + summary);
}
function setListCardOpen(editor, row, open) {
  if (open) [...editor.querySelectorAll('.theme-list-row')].forEach(item => {
    if (item === row) return;
    item.classList.remove('is-open');
    item.querySelector('.theme-list-toggle').setAttribute('aria-expanded', 'false');
    refreshListCard(item);
  });
  row.classList.toggle('is-open', open);
  row.querySelector('.theme-list-toggle').setAttribute('aria-expanded', String(open));
  refreshListCard(row);
}
function createListCard(editor, value = '', open = false) {
  const kind = editor.dataset.listType || 'text';
  const row = document.createElement('article');
  row.className = 'theme-list-row' + (open ? ' is-open' : '');
  row.dataset.listType = kind;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'theme-list-toggle';
  toggle.setAttribute('aria-expanded', String(open));
  const order = document.createElement('span');
  order.className = 'theme-list-order';
  const summary = document.createElement('span');
  summary.className = 'theme-list-summary';
  const chevron = document.createElement('span');
  chevron.className = 'theme-list-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  chevron.innerHTML = icon('chevron-down');
  toggle.append(order, summary, chevron);
  const body = document.createElement('div');
  body.className = 'theme-list-card-body';
  if (kind === 'focus') {
    const [titleValue, descriptionValue] = Array.isArray(value)
      ? value
      : String(value || '').split(/\s*\|\s*/, 2);
    const titleLabel = document.createElement('label');
    titleLabel.className = 'theme-list-field';
    titleLabel.append('Shot title');
    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.dataset.listValue = 'title';
    titleInput.value = titleValue || '';
    titleInput.setAttribute('aria-label', 'Focus shot title');
    titleLabel.append(titleInput);
    const descriptionLabel = document.createElement('label');
    descriptionLabel.className = 'theme-list-field';
    descriptionLabel.append('Direction');
    const descriptionInput = document.createElement('textarea');
    descriptionInput.rows = 2;
    descriptionInput.dataset.listValue = 'description';
    descriptionInput.value = descriptionValue || '';
    descriptionInput.setAttribute('aria-label', 'Focus shot direction');
    descriptionLabel.append(descriptionInput);
    body.append(titleLabel, descriptionLabel);
  } else {
    const input = document.createElement('textarea');
    input.rows = 2;
    input.dataset.listValue = 'text';
    input.value = String(value ?? '');
    input.setAttribute('aria-label', kind === 'recommendation' ? 'Recommendation' : 'Paragraph');
    body.append(input);
  }
  const actions = document.createElement('div');
  actions.className = 'theme-list-actions';
  [['up', 'Move up'], ['down', 'Move down'], ['remove', 'Remove item']].forEach(([action, title]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.listAction = action;
    button.innerHTML = icon(action === 'up' ? 'list-up' : action === 'down' ? 'list-down' : 'trash-2');
    button.title = title;
    button.setAttribute('aria-label', title);
    actions.append(button);
  });
  body.append(actions);
  row.append(toggle, body);
  refreshListCard(row);
  return row;
}
function addThemeListRow(key, value = '', open = false) {
  const editor = document.querySelector('#themeModal [data-list-editor="' + key + '"]');
  const row = createListCard(editor, value, open);
  $('[data-list-items]', editor).append(row);
  refreshListCard(row);
  return row.querySelector('[data-list-value]');
}
function setThemeList(key, values) {
  const editor = $(`[data-list-editor="${key}"]`, $('#themeModal'));
  const items = $('[data-list-items]', editor);
  items.replaceChildren();
  editor.dataset.touched = 'false';
  const list = Array.isArray(values) ? values : (typeof values === 'string' ? values.split('\n') : []);
  list.forEach(value => addThemeListRow(key, String(value ?? '')));
}
function readThemeList(key) {
  return $$(`[data-list-editor="${key}"] [data-list-items] textarea`, $('#themeModal')).map(input => input.value.trim()).filter(Boolean);
}
function setBriefList(key, values) {
  const editor = document.querySelector('#briefModal [data-brief-list="' + key + '"]');
  const items = $('[data-list-items]', editor);
  items.replaceChildren();
  const list = briefListItems(key, values);
  list.forEach(value => {
    const row = createListCard(editor, value);
    items.append(row);
  });
  [...items.children].forEach(refreshListCard);
}
function readBriefList(key) {
  const editor = document.querySelector('#briefModal [data-brief-list="' + key + '"]');
  const rows = [...editor.querySelectorAll('.theme-list-row')];
  if (key === 'focus') {
    const values = rows.map(row => [
      row.querySelector('[data-list-value="title"]').value.trim(),
      row.querySelector('[data-list-value="description"]').value.trim(),
    ]).filter(([title, description]) => title || description);
    return values.map(([title, description]) => [title || 'Shot', description]);
  }
  return rows.map(row => row.querySelector('[data-list-value="text"]').value.trim()).filter(Boolean);
}
function initCollapsibleListEditor(editor, markTouched = false) {
  editor.addEventListener('input', event => {
    if (markTouched) editor.dataset.touched = 'true';
    const row = event.target.closest('.theme-list-row');
    if (row) refreshListCard(row);
  });
  editor.addEventListener('click', event => {
    if (markTouched) editor.dataset.touched = 'true';
    const addButton = event.target.closest('[data-list-add], [data-brief-list-add]');
    if (addButton) {
      const row = createListCard(editor, editor.dataset.listType === 'focus' ? ['', ''] : '', true);
      $('[data-list-items]', editor).append(row);
      refreshListCard(row);
      row.querySelector('[data-list-value]').focus();
      return;
    }
    const row = event.target.closest('.theme-list-row');
    if (!row) return;
    if (event.target.closest('.theme-list-toggle')) {
      setListCardOpen(editor, row, row.querySelector('.theme-list-toggle').getAttribute('aria-expanded') !== 'true');
      return;
    }
    const action = event.target.closest('[data-list-action]')?.dataset.listAction;
    if (!action) return;
    if (action === 'remove') {
      row.remove();
      [...editor.querySelectorAll('.theme-list-row')].forEach(refreshListCard);
      return;
    }
    const sibling = action === 'up' ? row.previousElementSibling : row.nextElementSibling;
    if (!sibling) return;
    if (action === 'up') row.parentElement.insertBefore(row, sibling);
    else row.parentElement.insertBefore(sibling, row);
    [...editor.querySelectorAll('.theme-list-row')].forEach(refreshListCard);
    row.querySelector('[data-list-value]').focus();
  });
}
function initThemeListEditors() {
  $$('[data-list-editor]', $('#themeModal')).forEach(editor => initCollapsibleListEditor(editor, true));
  $$('[data-brief-list]', $('#briefModal')).forEach(editor => initCollapsibleListEditor(editor));
  $('#themePhoto').addEventListener('change', updateThemePhotoPreview);
  $('#themePhotoUpload').addEventListener('change', async event => {
    try { await uploadThemePhotos([...event.target.files]); }
    catch (error) { showToast(error.message); }
    event.target.value = '';
  });
  ['themePhotoZoom', 'themePhotoX', 'themePhotoY', 'themePhotoFit', 'themePhotoRatio'].forEach(id => {
    $(`#${id}`).addEventListener('input', updateThemePhotoPreview);
    $(`#${id}`).addEventListener('change', updateThemePhotoPreview);
  });
  $('#themePhotoReset').addEventListener('click', resetThemePhotoAdjustment);
  $('#briefPhotoLibrary').addEventListener('change', () => { $('#briefPhoto').value = $('#briefPhotoLibrary').value; updateBriefPhotoPreview(); });
  $('#briefPhoto').addEventListener('change', () => { $('#briefPhotoLibrary').value = $('#briefPhoto').value; updateBriefPhotoPreview(); });
  $('#briefPhotoUpload').addEventListener('change', async event => {
    try {
      await uploadThemePhotos([...event.target.files]);
      const latest = PHOTO_LIBRARY.at(-1);
      if (latest) { const option = document.createElement('option'); option.value = latest.name; option.textContent = latest.label; $('#briefPhotoLibrary').append(option); $('#briefPhotoLibrary').value = latest.name; $('#briefPhoto').value = latest.name; updateBriefPhotoPreview(); }
    } catch (error) { showToast(error.message); }
    event.target.value = '';
  });
  ['briefPhotoZoom','briefPhotoX','briefPhotoY','briefPhotoFit','briefPhotoRatio'].forEach(id => { $(`#${id}`).addEventListener('input', updateBriefPhotoPreview); $(`#${id}`).addEventListener('change', updateBriefPhotoPreview); });
  $('#briefPhotoReset').addEventListener('click', () => { $('#briefPhotoZoom').value='1'; $('#briefPhotoX').value='50'; $('#briefPhotoY').value='50'; $('#briefPhotoFit').value='cover'; $('#briefPhotoRatio').value='16/9'; updateBriefPhotoPreview(); });
  window.addEventListener('message', event => {
    if (event.source !== window || !event.data?.bdgThemePhotoHelper) return;
    photoServerToken = String(event.data.token || '');
    loadThemePhotos();
  });
  $('#themeIdQuote').addEventListener('input', () => { $('#themeIdQuote').dataset.touched = 'true'; });
}
function updateThemePhotoPreview() {
  const key = $('#themePhoto').value;
  const theme = themes.find(t => t.id === state.editingThemeId);
  const selected = PHOTO_LIBRARY.find(photo => photo.name === key);
  const preview = $('#themePhotoPreview');
  preview.src = selected?.url || PHOTO_PRESETS[key] || PHOTO_PRESETS[themePhotoKey(theme)];
  const adjustment = $('#themePhotoRatio')?.value || theme?.photoAdjust?.ratio || '16/9';
  preview.style.aspectRatio = adjustment === 'original' ? 'auto' : adjustment;
  preview.style.objectFit = $('#themePhotoFit')?.value || theme?.photoAdjust?.fit || 'cover';
  preview.style.objectPosition = `${$('#themePhotoX')?.value ?? theme?.photoAdjust?.x ?? 50}% ${$('#themePhotoY')?.value ?? theme?.photoAdjust?.y ?? 50}%`;
  preview.style.transform = `scale(${$('#themePhotoZoom')?.value ?? theme?.photoAdjust?.zoom ?? 1})`;
}
const photoOptions = [...document.querySelectorAll('#themePhoto option')].map(option => ({ value: option.value, label: option.textContent }));
const briefPhotoOptions = Object.entries(PHOTO_PRESETS).map(([value, url]) => ({ value, label: value.replace(/([A-Z])/g, ' $1').replace(/([a-z])([0-9])/g, '$1 $2'), url }));
async function photoApi(path, options = {}) {
  if (!photoServerToken) throw new Error('Start the local theme photo helper to manage project image files.');
  const response = await fetch(`http://127.0.0.1:4179${path}`, { ...options, headers: { ...(options.headers || {}), 'X-BDG-Token': photoServerToken } });
  const result = response.headers.get('content-type')?.includes('application/json') ? await response.json() : null;
  if (!response.ok) throw new Error(result?.error || `Photo helper returned ${response.status}.`);
  return result;
}
function renderPhotoLibrary() {
  const library = $('#themePhotoLibrary');
  const selected = $('#themePhoto').value;
  library.replaceChildren();
  const presets = photoOptions.map(photo => ({ name: photo.value, label: photo.label, url: PHOTO_PRESETS[photo.value], preset: true }));
  [...PHOTO_LIBRARY.map(photo => ({ ...photo, preset: false })), ...presets].forEach(photo => {
    const card = document.createElement('div');
    card.className = `theme-photo-card${selected === photo.name ? ' is-selected' : ''}`;
    const choose = document.createElement('button');
    choose.type = 'button'; choose.className = 'theme-photo-choice';
    const img = document.createElement('img'); img.src = photo.url; img.alt = photo.label || photo.name;
    const caption = document.createElement('span'); caption.textContent = photo.label || photo.name;
    choose.append(img, caption);
    choose.addEventListener('click', () => {
      $('#themePhoto').value = photo.name;
      selectedPhotoDataUrl = '';
      updateThemePhotoPreview(); renderPhotoLibrary();
    });
    card.append(choose);
    if (!photo.preset) {
      const remove = document.createElement('button');
      remove.type = 'button'; remove.className = 'theme-photo-delete'; remove.textContent = 'Delete';
      remove.addEventListener('click', async () => {
        if (!confirm(`Delete ${photo.label || photo.name} from project assets? Themes using this photo will fall back to their default.`)) return;
        try {
          await photoApi(`/photos/${encodeURIComponent(photo.name)}`, { method: 'DELETE' });
          const index = PHOTO_LIBRARY.findIndex(item => item.name === photo.name);
          if (index >= 0) PHOTO_LIBRARY.splice(index, 1);
          themes.forEach(theme => { if (theme.photo === photo.name) { theme.photo = THEME_PHOTO_DEFAULTS[theme.id] || 'rainStory'; theme.photoAdjust = { fit: 'cover', zoom: 1, x: 50, y: 50, ratio: '16/9' }; markThemesPending([theme.id]); } });
          if (selected === photo.name) $('#themePhoto').value = 'rainStory';
          updateThemePhotoPreview(); renderPhotoLibrary();
        } catch (error) { showToast(error.message); }
      });
      card.append(remove);
    }
    library.append(card);
  });
}
async function loadThemePhotos() {
  try {
    const health = await fetch('http://127.0.0.1:4179/health').then(response => response.json());
    photoServerToken = health.token;
    const result = await photoApi('/photos');
    PHOTO_LIBRARY.splice(0, PHOTO_LIBRARY.length, ...result.files.map(file => ({ ...file, label: file.name })));
    renderPhotoLibrary();
  } catch (error) {
    $('#themePhotoLibrary').textContent = `${error.message} Preset photos remain available.`;
  }
}
async function uploadThemePhotos(files) {
  for (const file of files) {
    if (!file.type.startsWith('image/')) { showToast(`${file.name} is not an image.`); continue; }
    const result = await photoApi('/photos', { method: 'POST', headers: { 'Content-Type': file.type }, body: file });
    PHOTO_LIBRARY.push({ ...result, label: file.name });
    $('#themePhoto').value = result.name;
  }
  selectedPhotoDataUrl = '';
  renderPhotoLibrary(); updateThemePhotoPreview();
}
function resetThemePhotoAdjustment() {
  $('#themePhotoZoom').value = '1'; $('#themePhotoX').value = '50'; $('#themePhotoY').value = '50';
  $('#themePhotoFit').value = 'cover'; $('#themePhotoRatio').value = '16/9';
  updateThemePhotoPreview();
}
function updateBriefPhotoPreview() {
  const key = $('#briefPhotoLibrary').value || $('#briefPhoto').value;
  const url = PHOTO_LIBRARY.find(photo => photo.name === key)?.url || PHOTO_PRESETS[key] || PHOTO_PRESETS.course;
  const img = $('#briefPhotoPreview'); img.src = url;
  img.style.objectFit = $('#briefPhotoFit').value;
  img.style.objectPosition = `${$('#briefPhotoX').value}% ${$('#briefPhotoY').value}%`;
  img.style.aspectRatio = $('#briefPhotoRatio').value === 'original' ? 'auto' : $('#briefPhotoRatio').value;
  img.style.transform = `scale(${$('#briefPhotoZoom').value})`;
}
function loadBriefPhotoControls(brief = {}) {
  const select = $('#briefPhotoLibrary');
  select.replaceChildren();
  [...briefPhotoOptions, ...PHOTO_LIBRARY.map(photo => ({ value: photo.name, label: photo.label, url: photo.url }))].forEach(photo => {
    const option = document.createElement('option'); option.value = photo.value; option.textContent = photo.label; select.append(option);
  });
  select.value = brief.photo || $('#briefPhoto').value || 'course';
  const a = brief.photoAdjust || {};
  $('#briefPhotoZoom').value = a.zoom ?? 1; $('#briefPhotoX').value = a.x ?? 50; $('#briefPhotoY').value = a.y ?? 50;
  $('#briefPhotoFit').value = a.fit || 'cover'; $('#briefPhotoRatio').value = a.ratio || '16/9';
  updateBriefPhotoPreview();
}
function openThemeModal(editId = null) {
  if (document.body.dataset.access !== 'team') return;
  state.editingThemeId = editId;
  const form = $('#themeForm');
  form.reset();
  $('#themeIdQuote').dataset.touched = 'false';
  $('#themePhoto option[data-legacy]')?.remove();
  if (editId) {
    const t = themes.find((x) => x.id === editId);
    if (!t) return;
    $('#themeModalTitle').textContent = 'Edit Theme';
    $('#themeName').value = t.name;
    $('#themeAccentWord').value = t.accentWord || t.name;
    $('#themeRestWord').value = t.restWord || '';
    $('#themePeriod').value = t.period || '';
    $('#themePeriodFull').value = t.periodFull || '';
    $('#themeStartMonth').value = clampMonth(t.startMonth);
    $('#themeSpanMonths').value = t.spanMonths || 1;
    if (t.photo && ![...$('#themePhoto').options].some(option => option.value === t.photo)) {
      const option = document.createElement('option');
      option.value = t.photo;
      option.textContent = `Legacy preset (${t.photo})`;
      option.dataset.legacy = 'true';
      $('#themePhoto').append(option);
    }
    $('#themePhoto').value = t.photo || themePhotoKey(t);
    const adjust = t.photoAdjust || {};
    $('#themePhotoZoom').value = adjust.zoom ?? 1; $('#themePhotoX').value = adjust.x ?? 50; $('#themePhotoY').value = adjust.y ?? 50;
    $('#themePhotoFit').value = adjust.fit || 'cover'; $('#themePhotoRatio').value = adjust.ratio || '16/9';
    $('#themeDesc').value = t.desc || '';
    $('#themeTagline').value = t.tagline || '';
    $('#themeQuote').value = t.quote || '';
    $('#themeFlowIntro').value = t.flowIntro || '';
    ['overview', 'recommendations', 'conclusion'].forEach(key => setThemeList(key, t[key]));
    const idCopy = themeIndonesianCopy(t);
    Object.entries(THEME_ID_TEXT_FIELDS).forEach(([field, inputId]) => {
      $(`#${inputId}`).value = idCopy[field] ?? '';
    });
    ['overview', 'recommendations', 'conclusion'].forEach(key => {
      const editorKey = `id${key[0].toUpperCase()}${key.slice(1)}`;
      setThemeList(editorKey, idCopy[key] ?? []);
    });
  } else {
    $('#themeModalTitle').textContent = 'Add Theme';
    $('#themeStartMonth').value = 1;
    $('#themeSpanMonths').value = 1;
    $('#themePhoto').value = 'rainStory';
    resetThemePhotoAdjustment();
    Object.keys(THEME_LIST_FIELDS).forEach(key => setThemeList(key, []));
  }
  updateThemePhotoPreview();
  renderPhotoLibrary();
  $('#themeModal').showModal();
}

function openBriefModal(editId = null) {
  if (document.body.dataset.access !== 'team') return;
  state.editingBriefId = editId;
  const form = $('#briefForm');
  form.reset();
  let editingBrief = null;
  if (editId) {
    const b = briefs.find((x) => x.id === editId);
    if (!b) return;
    editingBrief = b;
    $('#briefModalTitle').textContent = 'Edit Brief';
    $('#briefName').value = b.title;
    $('#briefCategory').value = b.cat || '';
    $('#briefPillar').value = resolvePillar(b) || '';
    $('#briefDuration').value = b.duration || '';
    $('#briefOrder').value = b.order || 1;
    $('#briefStatus').value = b.status || 'Draft';
    $('#briefStartMonth').value = clampMonth(b.startMonth);
    $('#briefSpanMonths').value = b.spanMonths || 1;
    $('#briefPhoto').value = PHOTO_PRESETS[b.photo] ? b.photo : 'course';
    $('#briefConcept').value = b.concept || '';
    $('#briefStoryFocus').value = b.storyFocus || '';
    $('#briefSummary').value = b.summary || '';
    $('#briefHook').value = b.hook || '';
    $('#briefKey').value = b.key || '';
    $('#briefObjective').value = b.objective || '';
    $('#briefOst').value = b.ost || '';
    $('#briefCta').value = b.cta || '';
  } else {
    const list = getThemeBriefs(state.themeId);
    $('#briefModalTitle').textContent = 'Add Brief';
    $('#briefOrder').value = list.length + 1;
    $('#briefStatus').value = 'Draft';
    $('#briefStartMonth').value = clampMonth((themes.find((t) => t.id === state.themeId)?.startMonth) || 1);
    $('#briefSpanMonths').value = 1;
  }
  setBriefList('focus', editingBrief?.focus || []);
  setBriefList('visual', editingBrief?.visual || []);
  setBriefList('safety', editingBrief?.safety || []);
  loadBriefPhotoControls(editingBrief || { photo: $('#briefPhoto').value });
  $('#briefModal').showModal();
}

function openScheduleModal(briefId = null) {
  if (document.body.dataset.access !== 'team') return;
  const select = $('#schedBriefSelect');
  select.innerHTML = briefs.slice().sort((a, b) => a.order - b.order)
    .map((b) => `<option value="${esc(b.id)}">${pad2(b.order)} — ${esc(b.title)}</option>`).join('');
  if (briefId) select.value = briefId;
  const current = briefs.find((x) => x.id === select.value);
  if (current) {
    $('#schedStart').value = clampMonth(current.startMonth);
    $('#schedSpan').value = current.spanMonths || 1;
    $('#schedStatus').value = current.status || 'Draft';
  }
  $('#scheduleModal').showModal();
}

function openSearchModal() {
  const modal = $('#searchModal');
  $('#searchInput').value = '';
  renderSearchResults('');
  modal.showModal();
  setTimeout(() => $('#searchInput').focus(), 20);
}

function renderSearchResults(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const box = $('#searchResults');
  const hits = [];

  themes.forEach((t) => {
    const hay = `${t.name} ${t.period} ${t.desc} ${t.tagline}`.toLowerCase();
    if (!q || hay.includes(q)) {
      hits.push({ kind: 'Theme', title: t.name, sub: `${t.periodFull || t.period} · ${t.desc}`, action: () => { state.themeId = t.id; go('theme'); } });
    }
  });
  briefs.forEach((b) => {
    const hay = `${b.title} ${b.cat} ${b.concept} ${b.summary} ${b.hook}`.toLowerCase();
    if (!q || hay.includes(q)) {
      hits.push({ kind: 'Brief', title: `${pad2(b.order)} ${b.title}`, sub: `${b.cat} · ${b.duration}`, action: () => { state.themeId = b.themeId; state.briefId = b.id; go('brief'); } });
    }
  });
  if (!hits.length) {
    box.innerHTML = `<div class="empty-state" style="padding:20px"><p style="margin:0">No matches for “${esc(rawQuery)}”.</p></div>`;
    return;
  }

  box.innerHTML = hits.slice(0, 12).map((h, i) => `
    <button class="search-hit" type="button" data-hit="${i}">
      <div><b>${esc(h.title)}</b><small>${esc(h.sub)}</small></div>
      <span class="pill">${esc(h.kind)}</span>
    </button>
  `).join('');

  $$('[data-hit]', box).forEach((btn) => {
    btn.addEventListener('click', () => {
      $('#searchModal').close();
      hits[Number(btn.dataset.hit)].action();
    });
  });
}

/* ======================== EVENT WIRING ======================== */

function stepBrief(dir) {
  const b = briefs.find((x) => x.id === state.briefId);
  if (!b) return;
  const list = getThemeBriefs(b.themeId);
  const idx = list.findIndex((x) => x.id === b.id);
  state.briefId = list[(idx + dir + list.length) % list.length].id;
  saveRouteState('brief', true);
  render();
}

function wireView() {
  $$('.plan-grid .gantt-inner').forEach(inner => {
    const headings = [...inner.querySelectorAll('.month-heading')];
    const saved = JSON.parse(localStorage.getItem('bdg-timeline-month-widths') || 'null');
    const apply = widths => {
      if (!inner.style.getPropertyValue('--sequence-width')) {
        const nameWidth = inner.querySelector('.col-name').getBoundingClientRect().width;
        inner.style.setProperty('--sequence-width', Math.max(220, nameWidth) + 'px');
      }
      inner.style.setProperty('--month-columns', widths.map(n => n + 'px').join(' '));
      const total = widths.reduce((a, b) => a + b, 0);
      inner.style.setProperty('--calendar-width', total + 'px');
      let position = 0;
      const lines = widths.slice(0, -1).map(width => {
        position += width;
        return `linear-gradient(to right, transparent calc(${position / total * 100}% - 1px), var(--month-line) calc(${position / total * 100}% - 1px) ${position / total * 100}%, transparent ${position / total * 100}%)`;
      });
      inner.style.setProperty('--month-lines', lines.join(','));
    };
    if (Array.isArray(saved) && saved.length === 6 && saved.every(n => Number.isFinite(n) && n >= 48) && matchMedia('(min-width:901px)').matches) apply(saved);
    inner.querySelectorAll('[data-month-resize]').forEach(handle => {
      handle.addEventListener('pointerdown', event => {
        if (document.body.dataset.access !== 'team' || event.button !== 0 || !matchMedia('(min-width:901px)').matches) return;
        event.preventDefault();
        const widths = headings.map(h => h.getBoundingClientRect().width);
        const index = Number(handle.dataset.monthResize);
        const origin = event.clientX;
        handle.setPointerCapture(event.pointerId);
        const move = e => {
          widths[index] = Math.max(48, Math.min(240, headings[index].dataset.startWidth * 1 + e.clientX - origin));
          apply(widths);
        };
        headings[index].dataset.startWidth = widths[index];
        const finish = e => {
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', finish);
          handle.removeEventListener('pointercancel', finish);
          if (e.type === 'pointercancel') {
            inner.style.removeProperty('--month-columns');
            inner.style.removeProperty('--month-lines');
            inner.style.removeProperty('--sequence-width');
            inner.style.removeProperty('--calendar-width');
            if (Array.isArray(saved)) apply(saved);
          } else {
            localStorage.setItem('bdg-timeline-month-widths', JSON.stringify(widths));
          }
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', finish);
        handle.addEventListener('pointercancel', finish);
      });
    });
  });
  $$('[data-published]').forEach(box => {
    box.addEventListener('change', () => {
      const b = briefs.find(item => item.id === box.dataset.published);
      if (!b || document.body.dataset.access !== 'team') return render();
      b.status = box.checked ? 'Published' : 'Ready';
      saveAll();
      render();
      $$('[data-published]').find(el => el.dataset.published === b.id)?.focus({preventScroll:true});
    });
  });
  $$('[data-brief-lang]', $('#view')).forEach(button => {
    button.addEventListener('click', () => {
      state.briefLanguage = button.dataset.briefLang;
      render();
      $('[data-brief-lang="' + state.briefLanguage + '"]')?.focus();
    });
  });
  $$('[data-route]', $('#view')).forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      go(el.dataset.route);
    });
  });

  $$('[data-open-theme]', $('#view')).forEach((el) => {
    const open = () => { state.themeId = el.dataset.openTheme; go('theme'); };
    el.addEventListener('click', open);
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    }
  });

  $$('[data-open-brief]', $('#view')).forEach((el) => {
    const open = () => {
      const b = briefs.find((x) => x.id === el.dataset.openBrief);
      if (b) { state.themeId = b.themeId; state.briefId = b.id; go('brief'); }
    };
    el.addEventListener('click', open);
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    }
  });

  // Theme / Campaign actions
  $('#addThemeBtn')?.addEventListener('click', () => openThemeModal(null));
  $('#addThemeTile')?.addEventListener('click', () => openThemeModal(null));
  $('#creativeMobileAccountBtn')?.addEventListener('click', () => {
    if (document.body.dataset.access === 'guest') location.reload();
    else logout();
  });
  $('#homeMobileAccountBtn')?.addEventListener('click', () => {
    if (document.body.dataset.access === 'guest') location.reload();
    else logout();
  });
  $('#campaignMobileAccountBtn')?.addEventListener('click', () => {
    if (document.body.dataset.access === 'guest') location.reload();
    else logout();
  });
  $('#mobileAccountBtn')?.addEventListener('click', () => {
    if (document.body.dataset.access === 'guest') location.reload();
    else logout();
  });
  $('#editThemeBtn')?.addEventListener('click', () => openThemeModal(state.themeId));
  $$('[data-edit-theme]', $('#view')).forEach((button) => {
    button.addEventListener('click', () => openThemeModal(button.dataset.editTheme));
  });
  $('#addBriefBtn')?.addEventListener('click', () => openBriefModal(null));
  $('#emptyAddBrief')?.addEventListener('click', () => openBriefModal(null));
  $('#emptyAddBrief2')?.addEventListener('click', () => openBriefModal(null));

  // Brief detail actions
  $('#backToTheme')?.addEventListener('click', (e) => { e.preventDefault(); go('theme'); });
  $('#prevBriefBtn')?.addEventListener('click', () => stepBrief(-1));
  $('#nextBriefBtn')?.addEventListener('click', () => stepBrief(1));
  $('#editBriefBtn')?.addEventListener('click', () => openBriefModal(state.briefId));
  $('#deleteBriefBtn')?.addEventListener('click', () => {
    if (document.body.dataset.access !== 'team') return;
    const b = briefs.find((x) => x.id === state.briefId);
    if (!b) return;
    if (confirm(`Delete brief "${b.title}"?`)) {
      briefs = briefs.filter((x) => x.id !== b.id);
      const remaining = getThemeBriefs(b.themeId);
      remaining.forEach((item, i) => { item.order = i + 1; });
      saveAll();
      state.briefId = remaining[0]?.id || '';
      go('theme');
      showToast('Content brief deleted.');
    }
  });

  // Plan & Timeline actions
  $$('[data-plan-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.planFilter = btn.dataset.planFilter;
      render();
    });
  });
  $('#scheduleBtn')?.addEventListener('click', () => openScheduleModal());
  $('#mobileScheduleBtn')?.addEventListener('click', () => openScheduleModal());
  $('#planMobileAccountBtn')?.addEventListener('click', () => {
    if (document.body.dataset.access === 'guest') location.reload();
    else logout();
  });
  $('#planMobileFilter')?.addEventListener('change', event => {
    const button = [...$$('[data-plan-filter]')].find(item => item.dataset.planFilter === event.target.value);
    button?.click();
  });
  $$('[data-plan-month]').forEach(button => button.addEventListener('click', () => {
    mobilePlanMonth = Number(button.dataset.planMonth);
    applyMobilePlanMonth();
  }));
  applyMobilePlanMonth();
  $$('[data-edit-sched]').forEach((bar) => {
    bar.addEventListener('pointerdown', (event) => {
      if (document.body.dataset.access !== 'team' || event.button !== 0) return;
      const brief = briefs.find(b => b.id === bar.dataset.editSched);
      const months = [...bar.closest('.gantt-inner').querySelectorAll('.gantt-header > div')].slice(1, 7);
      if (!brief || months.length !== 6) return;
      const centers = months.map(month => {
        const rect = month.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
      const row = bar.closest('.gantt-row');
      const mode = event.target.closest('[data-resize]')?.dataset.resize || 'move';
      const originalStart = clampMonth(brief.startMonth);
      const originalEnd = Math.min(6, originalStart + Math.max(1, Number(brief.spanMonths) || 1) - 1);
      const originX = event.clientX;
      let start = originalStart, end = originalEnd, moved = false;
      row.draggable = false;
      bar.setPointerCapture(event.pointerId);
      event.preventDefault();
      const move = e => {
        const anchor = mode === 'end' ? originalEnd : originalStart;
        const target = centers[anchor - 1] + e.clientX - originX;
        const nearest = centers.reduce((best, center, i) =>
          Math.abs(center - target) < Math.abs(centers[best] - target) ? i : best, 0);
        const delta = nearest + 1 - anchor;
        if (Math.abs(e.clientX - originX) > 5) moved = true;
        if (mode === 'start') {
          start = Math.max(1, Math.min(originalEnd, originalStart + delta));
        } else if (mode === 'end') {
          end = Math.max(originalStart, Math.min(6, originalEnd + delta));
        } else {
          start = Math.max(1, Math.min(7 - (originalEnd - originalStart + 1), originalStart + delta));
          end = start + originalEnd - originalStart;
        }
        if (!moved) return;
        bar.classList.add('schedule-dragging');
        bar.style.gridColumn = `${start + 1} / span ${end - start + 1}`;
        bar.querySelector('.schedule-period').textContent = start === end ? MONTHS[start - 1] : MONTHS[start - 1] + ' – ' + MONTHS[end - 1];
      };
      const finish = e => {
        bar.removeEventListener('pointermove', move);
        bar.removeEventListener('pointerup', finish);
        bar.removeEventListener('pointercancel', cancel);
        row.draggable = true;
        bar.classList.remove('schedule-dragging');
        if (bar.hasPointerCapture(event.pointerId)) bar.releasePointerCapture(event.pointerId);
        if (e.type === 'pointercancel') return render();
        if (moved) {
          brief.startMonth = start;
          brief.spanMonths = end - start + 1;
          saveAll();
          render();
        } else if (mode === 'move') {
          openScheduleModal(brief.id);
        }
      };
      const cancel = e => finish(e);
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', finish);
      bar.addEventListener('pointercancel', cancel);
    });
  });

  // Drag-and-drop Gantt reordering
  $$('.gantt-row[draggable="true"]').forEach((row) => {
    row.addEventListener('dragstart', (e) => {
      if (document.body.dataset.access !== 'team') { e.preventDefault(); return; }
      state.dragBriefId = row.dataset.briefRow;
      row.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    row.addEventListener('dragend', () => {
      row.classList.remove('dragging');
      $$('.gantt-row').forEach((r) => r.classList.remove('drag-over'));
      state.dragBriefId = null;
    });
    row.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (state.dragBriefId && state.dragBriefId !== row.dataset.briefRow) {
        row.classList.add('drag-over');
      }
    });
    row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
    row.addEventListener('drop', (e) => {
      e.preventDefault();
      if (document.body.dataset.access !== 'team') return;
      row.classList.remove('drag-over');
      const fromId = state.dragBriefId;
      const toId = row.dataset.briefRow;
      if (!fromId || !toId || fromId === toId) return;
      const fromB = briefs.find((b) => b.id === fromId);
      const toB = briefs.find((b) => b.id === toId);
      if (!fromB || !toB || fromB.themeId !== toB.themeId) return;
      const list = getThemeBriefs(fromB.themeId);
      const fromIdx = list.findIndex((x) => x.id === fromId);
      const toIdx = list.findIndex((x) => x.id === toId);
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      list.forEach((item, i) => { item.order = i + 1; });
      saveAll();
      render();
      showToast(`Publishing order updated.`);
    });
  });

  // Workspace data and backup actions
  $$('[data-copy-hex]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hex = btn.dataset.copyHex;
      try {
        await navigator.clipboard.writeText(hex);
        showToast(`Copied ${hex} to clipboard.`);
      } catch {
        showToast(`Color token: ${hex}`);
      }
    });
  });

  $('#exportJsonBtn')?.addEventListener('click', () => {
    const payload = JSON.stringify({ themes, briefs, milestones }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bdg-creative-brief-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Workspace JSON exported.');
  });

  $('#importJsonInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (document.body.dataset.access !== 'team') return;
        if (Array.isArray(parsed.themes) && Array.isArray(parsed.briefs)) {
          themes = parsed.themes.map(normalizeThemePeriods);
          briefs = parsed.briefs;
          if (Array.isArray(parsed.milestones)) milestones = parsed.milestones;
          markThemesPending(themes.map(theme => theme.id));
          saveAll();
          render();
          showToast('Workspace backup restored.');
        } else {
          showToast('Invalid backup file format.');
        }
      } catch {
        showToast('Could not parse JSON backup.');
      }
    };
    reader.readAsText(file);
  });

  $('#resetDataBtn')?.addEventListener('click', () => {
    if (document.body.dataset.access !== 'team') return;
    if (!confirm('Reset all themes, content briefs, and milestones to default data?')) return;
    themes = structuredClone(SEED_THEMES);
    briefs = structuredClone(SEED_BRIEFS);
    milestones = structuredClone(SEED_MILESTONES);
    state.themeId = 'rain';
    state.briefId = 'b2';
    saveAll();
    render();
    showToast('Demo data restored.');
  });
}

/* ======================== GLOBAL EVENTS ======================== */

function initGlobal() {
  initAccessGate();
  initThemeListEditors();
  // The local helper opens this page with a one-use session token via postMessage.
  $('#logoutBtn').addEventListener('click', logout);
  // Sidebar navigation
  $$('.sidebar [data-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      go(el.dataset.route);
    });
  });

  // Topbar controls
  $('#searchBtn').addEventListener('click', openSearchModal);
  $('#closeSearch').addEventListener('click', () => $('#searchModal').close());
  $('#searchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));
  $('#avatarBtn').addEventListener('click', () => go('about'));

  $('#notifBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const pop = $('#notifPopover');
    const isHidden = pop.hidden;
    if (isHidden) {
      renderNotifPopover();
      pop.hidden = false;
      e.currentTarget.setAttribute('aria-expanded', 'true');
    } else {
      closeNotif();
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.notif-wrap')) closeNotif();
  });

  // Generic modal close buttons
  $$('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = document.getElementById(btn.dataset.close);
      dlg?.close();
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') {
      closeNotif();
    }
  });

  // Theme Form Submit
  $('#themeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (document.body.dataset.access !== 'team') return;
    const name = $('#themeName').value.trim();
    if (!name) return;
    const existing = state.editingThemeId ? themes.find(t => t.id === state.editingThemeId) : null;
    const idCopy = { ...(existing?.translations?.id || {}) };
    // An explicit blank keeps the English fallback after saving a bundled theme.
    const keepBlank = existing?.id === 'more' || existing?.id === 'green';
    Object.entries(THEME_ID_TEXT_FIELDS).forEach(([field, inputId]) => {
      const input = $(`#${inputId}`);
      const value = input.value.trim();
      if (value || keepBlank) idCopy[field] = value;
      else delete idCopy[field];
    });
    ['overview', 'recommendations', 'conclusion'].forEach(field => {
      const key = `id${field[0].toUpperCase()}${field.slice(1)}`;
      const values = readThemeList(key);
      if (values.length || keepBlank) idCopy[field] = values;
      else delete idCopy[field];
    });
    const translations = { ...(existing?.translations || {}) };
    if (Object.keys(idCopy).length) translations.id = idCopy;
    else delete translations.id;
    const startMonth = clampMonth($('#themeStartMonth').value);
    const data = {
      name,
      accentWord: $('#themeAccentWord').value.trim() || name,
      restWord: $('#themeRestWord').value.trim(),
      period: $('#themePeriod').value.trim() || '2027',
      periodFull: $('#themePeriodFull').value.trim() || $('#themePeriod').value.trim() || '2027',
      startMonth,
      spanMonths: Math.max(1, Math.min(7 - startMonth, Number($('#themeSpanMonths').value) || 1)),
      photo: $('#themePhoto').value,
      photoAdjust: { fit: $('#themePhotoFit').value, zoom: Number($('#themePhotoZoom').value) || 1, x: Number($('#themePhotoX').value), y: Number($('#themePhotoY').value), ratio: $('#themePhotoRatio').value },
      desc: $('#themeDesc').value.trim() || 'New creative campaign theme.',
      tagline: $('#themeTagline').value.trim() || 'A New Perspective.',
      quote: $('#themeQuote').value.trim(),
      overview: readThemeList('overview'),
      flowIntro: $('#themeFlowIntro').value.trim(),
      recommendations: readThemeList('recommendations'),
      conclusion: readThemeList('conclusion'),
      translations,
    };
    if (state.editingThemeId) {
      const t = existing;
      if (t) Object.assign(t, data);
      showToast(`Updated "${name}".`);
    } else {
      const newTheme = {
        id: 't' + Date.now(),
        ...data,
      };
      themes.push(newTheme);
      state.themeId = newTheme.id;
      showToast(`Added theme "${name}".`);
    }
    markThemesPending([state.editingThemeId || state.themeId]);
    saveAll();
    $('#themeModal').close();
    render();
  });

  // Brief Form Submit
  $('#briefForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (document.body.dataset.access !== 'team') return;
    const title = $('#briefName').value.trim();
    if (!title) return;
    const data = {
      title,
      cat: $('#briefCategory').value.trim() || 'Video Content',
      pillar: $('#briefPillar').value,
      duration: $('#briefDuration').value.trim() || '30–60 SEC',
      order: Math.max(1, Number($('#briefOrder').value) || 1),
      status: $('#briefStatus').value,
      startMonth: clampMonth($('#briefStartMonth').value),
      spanMonths: Math.max(1, Math.min(6, Number($('#briefSpanMonths').value) || 1)),
      photo: $('#briefPhotoLibrary').value || $('#briefPhoto').value,
      photoAdjust: { fit: $('#briefPhotoFit').value, zoom: Number($('#briefPhotoZoom').value)||1, x: Number($('#briefPhotoX').value), y: Number($('#briefPhotoY').value), ratio: $('#briefPhotoRatio').value },
      concept: $('#briefConcept').value.trim(),
      storyFocus: $('#briefStoryFocus').value.trim(),
      summary: $('#briefSummary').value.trim(),
      hook: $('#briefHook').value.trim(),
      key: $('#briefKey').value.trim(),
      objective: $('#briefObjective').value.trim(),
      ost: $('#briefOst').value.trim(),
      cta: $('#briefCta').value.trim(),
      focus: readBriefList('focus'),
      visual: readBriefList('visual'),
      safety: readBriefList('safety'),
    };

    if (state.editingBriefId) {
      const b = briefs.find((x) => x.id === state.editingBriefId);
      if (b) Object.assign(b, data);
      showToast(`Updated brief "${title}".`);
    } else {
      const created = { id: 'b' + Date.now(), themeId: state.themeId, ...data };
      briefs.push(created);
      state.briefId = created.id;
      showToast(`Added brief "${title}".`);
    }
    saveAll();
    $('#briefModal').close();
    render();
  });

  // Schedule Modal Sync & Submit
  $('#schedBriefSelect').addEventListener('change', (e) => {
    const b = briefs.find((x) => x.id === e.target.value);
    if (b) {
      $('#schedStart').value = clampMonth(b.startMonth);
      $('#schedSpan').value = b.spanMonths || 1;
      $('#schedStatus').value = b.status || 'Draft';
    }
  });
  $('#scheduleForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (document.body.dataset.access !== 'team') return;
    const b = briefs.find((x) => x.id === $('#schedBriefSelect').value);
    if (!b) return;
    b.startMonth = clampMonth($('#schedStart').value);
    b.spanMonths = Math.max(1, Math.min(7 - b.startMonth, Number($('#schedSpan').value) || 1));
    b.status = $('#schedStatus').value;
    saveAll();
    $('#scheduleModal').close();
    render();
    showToast(`Schedule updated for "${b.title}".`);
  });

  // Subtle ambient parallax on desktop
  const backdrop = $('#backdrop');
  if (backdrop && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      const px = ((e.clientX / window.innerWidth) - 0.5) * -10;
      const py = ((e.clientY / window.innerHeight) - 0.5) * -8;
      backdrop.style.setProperty('--px', `${px.toFixed(1)}px`);
      backdrop.style.setProperty('--py', `${py.toFixed(1)}px`);
    }, { passive: true });
  }

  // Hash-based initial route
  restoreRouteLocation();

  updateNotifIndicator();
  render();
}

initGlobal();

// Mobile navigation follows the campaign hierarchy.
document.getElementById('mobileBack')?.addEventListener('click', () => {
  const parent = { brief: 'theme', theme: 'campaigns', campaigns: 'home', plan: 'home', about: 'home' };
  go(parent[state.route] || 'home');
});

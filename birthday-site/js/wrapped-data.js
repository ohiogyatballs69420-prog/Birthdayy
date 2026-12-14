// ============================================================
//  FRIENDSHIP WRAPPED: EDIT EVERYTHING HERE (the only file you need)
//  Replace the text inside the "quotes". Keep quotes and commas.
//  Numbers marked est:true show an "(estimate)" label on the site.
//  Please enter REAL values or honest guesses (est:true), not made-up facts.
// ============================================================
window.WRAPPED={
you:"Your Name", friend:"Best Friend",
start:"2020-01-15",            // friendship start date, YYYY-MM-DD (days/months are calculated from it)
year:2026,
tagline:"One year. Two idiots. An unreasonable amount of memories.",

stats:{                        // v = number, est:true = estimate
 messages:{v:120000,est:true}, hours:{v:300,est:true}, lateNights:{v:80,est:true},
 topWord:"bro",                // most used word (text)
 arguments:{v:42}, decisions:{v:99,est:true}, jokes:{v:57}, annoyed:{v:1000,est:true}
},

// winner: "you" or "friend". pct = winner's share of the bar (50-100)
dynamic:[
 {q:"Who talks more?",winner:"friend",pct:70,note:"Fact-checked by nobody."},
 {q:"Who replies slower?",winner:"you",pct:65,note:"Seen at 2:14pm. Replied at 9pm."},
 {q:"Who is more dramatic?",winner:"friend",pct:80,note:"An Oscar is pending."},
 {q:"Who starts the chaos?",winner:"you",pct:60,note:"'I have an idea' is a threat."},
 {q:"Who forgets everything?",winner:"friend",pct:90,note:"Has asked this twice already."}
],

// Pick one key from "presets" below, OR replace with your own: personality:{title:"",desc:"",g1:"#7a2cff",g2:"#ff2d95",emoji:"🔥"}
personality:{pick:"menaces"},
presets:{
 menaces:{title:"THE PROFESSIONAL MENACES",desc:"Legally two adults. Spiritually a group chat that escaped.",g1:"#7a2cff",g2:"#ff2d95",emoji:"😈"},
 collectors:{title:"THE CHAOS COLLECTORS",desc:"Every bad idea is a souvenir. The collection is huge.",g1:"#ff8a1f",g2:"#ff2d95",emoji:"🧺"},
 braincells:{title:"TWO BRAIN CELLS, ZERO SIGNAL",desc:"Sharing one thought, buffering constantly.",g1:"#111111",g2:"#7a2cff",emoji:"📶"},
 delulu:{title:"THE DELULU DUO",desc:"Reality called. We let it go to voicemail.",g1:"#ff2d95",g2:"#b6ff2e",emoji:"🦄"},
 comedians:{title:"THE UNEMPLOYED COMEDIANS",desc:"Zero paid gigs. Infinite material.",g1:"#7a2cff",g2:"#ff8a1f",emoji:"🎤"},
 flags:{title:"THE WALKING RED FLAGS (AS A JOKE)",desc:"Please do not read our texts. Our therapists have.",g1:"#ff2d2d",g2:"#ff8a1f",emoji:"🚩"},
 syndicate:{title:"THE MAIN CHARACTER SYNDICATE",desc:"Two protagonists. One plot. No supporting cast.",g1:"#b6ff2e",g2:"#7a2cff",emoji:"🎬"}
},

// winner: "you", "friend", or any text (e.g. "Both of us")
awards:[
 {icon:"🧠",title:"CEO of Overthinking",winner:"friend",why:"Can turn 'ok' into a 40-minute analysis."},
 {icon:"🗣️",title:"Professional Yapper",winner:"you",why:"Voice notes are basically podcasts."},
 {icon:"⏰",title:"Most Likely to Be Late",winner:"you",why:"'Five minutes away' means still in bed."},
 {icon:"🎭",title:"Biggest Drama Queen",winner:"friend",why:"Stubbed toe? Tragedy in three acts."},
 {icon:"💡",title:"Worst Advice Giver",winner:"you",why:"Confident. Wrong. Every time."},
 {icon:"🔎",title:"Human Google",winner:"friend",why:"Knows everything except where the keys are."},
 {icon:"😼",title:"Certified Menace",winner:"Both of us",why:"Together we're a public hazard."},
 {icon:"🪫",title:"The Last Brain Cell Award",winner:"friend",why:"Currently on 1% battery."}
],

// link: Spotify/YouTube link ("" hides the button). art: image path e.g. "images/song1.jpg" ("" shows a gradient)
songs:[
 {label:"Our Friendship Anthem",name:"Song Name",artist:"Artist",why:"Why this one is us.",link:"",art:""},
 {label:"The Song That Reminds Me of You",name:"Song Name",artist:"Artist",why:"Why it reminds me of you.",link:"",art:""},
 {label:"The Chaos Theme Song",name:"Song Name",artist:"Artist",why:"Plays whenever we make a plan.",link:"",art:""},
 {label:"Our Emotional Damage Song",name:"Song Name",artist:"Artist",why:"We both cried. Never speak of it.",link:"",art:""},
 {label:"The Song We Both Know",name:"Song Name",artist:"Artist",why:"Every word, wrongly, at full volume.",link:"",art:""}
],

endingTitle:"JOKES ASIDE...",
message:"Somehow, between all the nonsense, random conversations, stupid arguments and unforgettable memories, you became one of my favourite parts of life.\n\nI don't know how we manage to create this much chaos together, but I wouldn't trade it for anything.\n\nHere's to more memories, more laughter, more ridiculous moments and many more years of being absolute idiots together.\n\nThank you for being you.",
closing:"THAT WAS YOUR BEST FRIEND WRAPPED.",
replay:"REPLAY OUR CHAOS"
};

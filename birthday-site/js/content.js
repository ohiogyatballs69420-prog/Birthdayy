// ============================================================
//  FILL IN YOUR CONTENT HERE (this is the file to edit!)
//  - Replace the text inside the "quotes". Keep the quotes and commas.
//  - Photos: put your pictures in the /images folder and name them
//    01.jpg ... 20.jpg (plus hero.jpg, about.jpg, final.jpg).
//    Missing photos automatically show a pretty placeholder.
//  - Music: put an mp3 in the /images folder, e.g. music:"images/song.mp3"
//  - Captions for the 20 photos are in the "captions" list below.
//  - If you later publish from the admin page, the admin version
//    takes priority over this file.
// ============================================================
const captions=[
"Caption for photo 1","Caption for photo 2","Caption for photo 3","Caption for photo 4","Caption for photo 5",
"Caption for photo 6","Caption for photo 7","Caption for photo 8","Caption for photo 9","Caption for photo 10",
"Caption for photo 11","Caption for photo 12","Caption for photo 13","Caption for photo 14","Caption for photo 15",
"Caption for photo 16","Caption for photo 17","Caption for photo 18","Caption for photo 19","Caption for photo 20"];
window.DEFAULTS={
name:"Tani",nickname:"Susumbre/Petewtoe",fullName:"Tani Patel",
sub:"Another trip around the sun, and I'm so lucky I get to watch you shine!  (cringeee ikkk I wanna troll you a bitt).",
hero:"Another year of you being the best part of my days. I built this little Birthday Website just for you so that you enjoy ur special Day.",
music:"",heroPhoto:"images/hero.jpg",finalPhoto:"images/final.jpg",theme:{a:"#ff6ab5",b:"#7c5cff"},
photos:captions.map((c,i)=>({url:`images/${String(i+1).padStart(2,"0")}.jpg`,caption:c})),
about:{photo:"images/about.jpg",intro:"You're the person whom I look for at these family meetings to Talk to and acc have fun.",special:"Your laugh,your loyalty,the way you make ordinary days feel like adventures and talking to you just makes my day.",admire:"How you keep going, how you care, and how you stay yourself no matter what and protect your peace.",important:"You're one of best friends I got to choose and I am Proud of this decision, and I'd choose you again.",bond:"In this lifetime and the next, wherever we land, I hope the universe keeps putting us on the same path.(Cringy Ik but felt right to put it)"},
timeline:[
{date:"5 June 2018",icon:"✨",title:"The day we met",text:"Building a Sandcastle with those buckets with me'accidently' breaking it😜.",photo:"images/met.jpg"},
{date:"15 March 2024",icon:"🤝",title:"The day we became friends",text:"Somewhere between the jokes and the late talks and walks, it just clicked.",photo:"images/Start.jpg"},
{date:"1 November 2026",icon:"😂",title:"Our funniest memory",text:"Lowk there are many but I chose a recent memory cause you have a memory of a goldfish.This one we still can't tell without laughing.",photo:"images/today.jpg"},
{date:"Today",icon:"💖",title:"Where we are now",text:"Still here, still us , Bestfriend Energy☑️,Will always be proud to call u my Friend No Matter what circumstance or whatever you do.",photo:""}],
letter:"Dear Tani,\n\nThere are things I never say out loud, so I'm writing them here. Thank you for every laugh, every secret kept, every time you stood by me.kept me entertained.\n\nYou make my life better. Happy Birthday.\n\nAlways yours Bestfriend and helping hand, Pinky(The tuff nonchalant boy Saniddhya Das).",
wishes:[{t:"From the heart",x:"Thank you for being my safe place,Lore Teller,Susumbre,Lore Dump and Whatnot."},{t:"Inside joke",x:"Kyaa aap Susumbre??😄"},{t:"For your future",x:"May this year give you everything you deserve and more,I would wish you the best But you already have me as ur friend."},{t:"Appreciation",x:"Tani Appreciation☑️😜 idk what to else to say."}],
finalMsg:"Here's To Many More Memories Together! YAY!"};

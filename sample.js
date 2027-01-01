/* Sample data for the demo and for the "Made-up people" button.
   Every person and organisation here is made up. */
(function () {
"use strict";

const ago = d => { const x = new Date(); x.setDate(x.getDate() - d); return x.getFullYear() + "-" + String(x.getMonth()+1).padStart(2,"0") + "-" + String(x.getDate()).padStart(2,"0"); };

// name, organisation, role, tier, cadence, strength, days since contact, groups, tags, stage, goal, extra
const PEOPLE = [
  ["Marguerite Oyelaran-Finch", "Hartwell & Rowe LLP", "Partner, Employment", "friendly", 30, 5, 34, ["Mentors","Colleagues"], ["tribunals","mentoring"], "strategic", "Learn how she built her practice and get involved in tribunal work", { pinned:true, city:"London" }],
  ["Tobias Wrenfield", "Hartwell & Rowe LLP", "Senior Associate, Employment", "routine", 14, 4, 9, ["Colleagues"], ["whistleblowing"], "established", "Work together on the next investigations matter", { city:"London" }],
  ["Ines Calloway-Reyes", "Northmoor Rail Group", "Head of Employment Law", "friendly", 60, 4, 71, ["Clients"], ["in-house","unions"], "building", "Understand what in-house teams want from outside counsel", { city:"York" }],
  ["Desmond Achterberg", "Pellworth Chambers", "Barrister", "extended", 90, 3, 40, ["Events"], ["advocacy","discrimination"], "building", "Get to know the junior employment bar", { city:"London" }],
  ["Saoirse Vantongeren", "Fennick Biotech", "General Counsel", "extended", 120, 3, 133, ["Clients","Events"], ["life sciences","in-house"], "acquaintance", "Stay in touch after a conference", { city:"Cambridge" }],
  ["Kwabena Thistlewood", "Orrin & Vale Solicitors", "Associate", "friendly", 60, 4, 21, ["University"], ["football","litigation"], "established", "Keep a good friendship going and swap notes on qualifying", { city:"Leeds" }],
  ["Yukiko Barrowclough", "Lattice Workplace Consulting", "Director", "extended", 90, 2, 96, ["Events"], ["hybrid working","HR"], "acquaintance", "Explore a joint seminar for HR teams", { city:"Manchester" }],
  ["Rafferty Quillon", "Hartwell & Rowe LLP", "Business Development Manager", "routine", 21, 3, 18, ["Colleagues"], ["events","articles"], "building", "Get more articles published under my name", { city:"London" }],
  ["Anoushka Pemberley-Das", "Brackenridge Foods", "HR Director", "extended", 120, 3, 64, ["Clients"], ["restructuring"], "building", "Build trust ahead of their restructuring", { city:"Bristol" }],
  ["Lucjan Hartigan-Moss", "Orrin & Vale Solicitors", "Partner", "prospect", 180, 1, 150, ["Events"], ["mediation"], "acquaintance", "Find a reason to meet properly", { city:"Leeds" }],
  ["Philippa Zandersson", "Institute of Workplace Mediators", "Programme Lead", "prospect", 180, 2, 52, ["Events"], ["mediation","training"], "acquaintance", "Ask about the mediation training course", { city:"London" }],
  ["Emeka Lindqvist", "University of Marlowe", "Senior Lecturer in Law", "extended", 120, 4, 88, ["University","Mentors"], ["research","pro bono"], "established", "Offer to speak to final-year students", { city:"Norwich" }],
];

const LOGS = [
  [1, "inperson", 34, "45 mins", 5, "Coffee with Marguerite. She talked about her first tribunal win and said she wishes more juniors asked to sit in on hearings. I said I'd send her my draft note on the new whistleblowing guidance.",
    { topics:["Which hearings are coming up that you could sit in on","How she decided to specialise in employment"], followUp:"Really enjoyed hearing about your first tribunal. I'd like to sit in on the next one if there's room. I'll send the whistleblowing note over tomorrow.", commitments:["Send Marguerite the draft note on whistleblowing guidance"], risk:null, nextAction:"Send the note, then ask which hearing would be a good one to watch", relationshipRead:"Warm. She is offering you a way in, so take it up.", stageSuggestion:null, cadenceSuggestion:null }],
  [3, "call", 71, "20 mins", 3, "Quick call with Ines about how her team chooses outside counsel. She cares most about short, clear advice. Mentioned union talks starting in a couple of months.",
    { topics:["How the union talks are going","What a good one-page advice note looks like to her"], followUp:"Thanks for the time earlier. The point about one-page advice stuck with me. Hope the prep for the talks goes well.", commitments:[], risk:null, nextAction:"Check in once the union talks begin", relationshipRead:"Good start. She was open and specific.", stageSuggestion:null, cadenceSuggestion:null }],
  [6, "whatsapp", 21, "", 3, "Kwabena has a trial next month and is nervous about it. Agreed to get dinner after it finishes.",
    { topics:["How the trial went","Where to go for dinner"], followUp:"Good luck with the trial. You'll be fine. Dinner after, my shout.", commitments:["Book dinner with Kwabena after his trial"], risk:null, nextAction:"Message him the day the trial ends", relationshipRead:"Solid friendship, easy to keep going.", stageSuggestion:null, cadenceSuggestion:null }],
  [2, "teams", 9, "15 mins", 3, "Tobias asked whether I could help review documents on the new investigation. Said yes, starting Monday.", null],
  [5, "inperson", 133, "10 mins", 2, "Met Saoirse at a conference. We both sat through the same panel on restrictive covenants and swapped cards.", null],
  [12, "email", 88, "", 3, "Emeka asked if anyone from the firm would talk to final-year students about training contracts.", null],
];

function data() {
  const contacts = PEOPLE.map((p, i) => ({
    id:i+1, name:p[0], firm:p[1], role:p[2], tier:p[3], cadence:p[4], strength:p[5], lastContact:ago(p[6]), groups:p[7], tags:p[8], stage:p[9], goal:p[10],
    city:"", email:p[0].split(" ")[0].toLowerCase()+"@example.com", phone:i % 3 === 0 ? "07700 900" + (100+i) : "", // a range Ofcom keeps for made-up numbers
    notes:"", pinned:false, paused:false, milestones:[], connections:[], ...p[11],
  }));
  return {
    profile:{ name:"Alex Morland", role:"Associate", organisation:"Hartwell & Rowe LLP", location:"London", field:"Employment law", goal:"Get known for employment work and build a real network of in-house counsel" },
    contacts,
    interactions:LOGS.map((l, i) => ({ id:100+i, contactId:l[0], channel:l[1], date:ago(l[2]), duration:l[3], depth:l[4], note:l[5], summary:l[5], insights:l[6], timestamp:Date.now()-l[2]*86400000 })),
    actions:[
      { id:201, text:"Send Marguerite the draft note on whistleblowing guidance", contactId:1, done:false, created:Date.now()-34*86400000 },
      { id:202, text:"Book dinner with Kwabena after his trial", contactId:6, done:false, created:Date.now()-21*86400000 },
      { id:203, text:"Reply to Emeka about the student talk", contactId:12, done:false, created:Date.now()-10*86400000 },
    ],
    categories:["Colleagues","Clients","University","Mentors","Events","Other"],
  };
}

// Pre-written examples of what the AI features return. Used only by demo.html.
const first = c => c && c.name ? c.name.split(" ")[0] : "them";
const REPLIES = {
  picks: ({ shortlist }) => {
    const ideas = {
      1:["You promised her your whistleblowing note. She also said more juniors should ask to sit in on hearings.","Send the note, and ask which hearing would be a good one to watch."],
      3:["You want to know more in-house counsel, and she was open with you last time. Her union talks were due to start about now.","Send two lines wishing her luck with the talks. Don't ask for anything."],
      5:["You got on at a conference and haven't spoken since.","Mention the restrictive covenants panel you both sat through and ask how it's played out for her team."],
      12:["You still owe Emeka an answer about speaking to final-year students.","Say yes, and offer two dates."],
      6:["You said you'd take him to dinner after his trial.","Ask how the trial went and suggest a night next week."],
      7:["You talked about running a seminar together for HR teams, and it's gone quiet.","Suggest one date for a 15-minute call to pick a topic."],
      10:["He runs mediations in the kind of disputes you want to work on, but you haven't had a proper conversation.","Ask one specific question about how he got started in mediation."],
      11:["Mediation training would add to your employment work.","Ask when the next course opens for bookings."],
    };
    return { picks:shortlist.filter(x => ideas[x.c.id]).slice(0, 3).map(x => ({ id:x.c.id, why:ideas[x.c.id][0], action:ideas[x.c.id][1] })),
      pattern:"You want to know more in-house counsel, but your recent conversations have mostly been inside your own firm." };
  },
  insights: () => ({
    topics:[], commitments:[], risk:null, nextAction:"",
    relationshipRead:"The demo can't read your note. In your own copy, Claude picks out promises, questions and a next step from what you wrote.",
  }),
  parse: ({ text, contacts }) => {
    const t = (text || "").toLowerCase();
    const who = (contacts || []).find(c => t.includes(c.name.split(" ")[0].toLowerCase()));
    const mins = t.match(/(\d+)\s*(min|hour)/);
    return { contactName:who ? who.name : "", channel:/call|phone/.test(t) ? "call" : /email/.test(t) ? "email" : /whatsapp|text/.test(t) ? "whatsapp" : /teams/.test(t) ? "teams" : "inperson",
      date:ago(0), duration:mins ? mins[0]+"s" : "", depth:3, note:text };
  },
  contact: ({ text }) => ({ name:(text || "").split(/[,\n]/)[0].trim().slice(0, 60), firm:"", role:"", city:"", email:"", tags:[], groups:[], tier:"extended", stage:"acquaintance", notes:text }),
  prep: ({ contact }) => ({
    1:{ recentContext:"You had coffee about five weeks ago. She told you about her first tribunal win and said she wishes more juniors asked to sit in on hearings.",
      openItems:["You said you'd send her your draft note on the whistleblowing guidance"], talkingPoints:["Which hearing in the next month would be a good one to watch?","How did she decide between tribunal work and advisory work?"],
      approach:"Send the note first, so you're not arriving empty-handed." },
    3:{ recentContext:"You had a quick call about how her team chooses outside counsel. She cares most about short, clear advice. Her union talks were due to start about now.",
      openItems:[], talkingPoints:["How are the union talks going?","What does a good one-page advice note look like to her?"], approach:"She'll be busy. Keep it to two lines and don't ask for anything." },
    5:{ recentContext:"You met at a conference, sat through the same panel on restrictive covenants and swapped cards. You haven't spoken since.",
      openItems:[], talkingPoints:["Has the panel changed how her team drafts covenants?","What does a small in-house team handle itself?"], approach:"Remind her where you met in the first line, because it's been a while." },
    6:{ recentContext:"He had a trial coming up and was nervous about it. You agreed to get dinner once it was over.",
      openItems:["You said you'd book dinner after his trial"], talkingPoints:["How did the trial go?","What would he do differently next time?"], approach:"He's a friend, so just suggest a night." },
  })[contact.id] || ({
    recentContext:contact.lastContact ? "You haven't written much down about " + first(contact) + " yet, so there's little to go on." : "You haven't logged a conversation with " + first(contact) + " yet.",
    openItems:[], talkingPoints:["What are they working on at the moment?", ...((contact.tags || [])[0] ? ["How did they get into " + contact.tags[0] + "?"] : [])],
    approach:contact.goal ? "You want to: " + contact.goal.charAt(0).toLowerCase() + contact.goal.slice(1) + ". Start with a question about them." : "Start with a question about them.",
  }),
  email: ({ contact }) => ({ subject:contact.id === 1 ? "The whistleblowing note" : "Good to speak", body:"Hi " + first(contact) + ",\n\n" + (contact.id === 1 ? "Here's the whistleblowing note I promised. Sorry it's late. Is there a hearing coming up that I could sit in on?" : "It was good to speak. Are you free for a quick call in the next couple of weeks?") + "\n\nBest,\nAlex" }),
  monthly: () => ({
    headline:"A steady month with colleagues. Clients have been quieter.",
    strengthened:["Tobias Wrenfield: he asked for help and you said yes","Kwabena Thistlewood: small, regular messages are keeping this one strong"],
    neglected:["Ines Calloway-Reyes: nothing since your call, and her busy period is starting","Yukiko Barrowclough: the joint seminar idea hasn't moved"],
    patterns:["Your last three conversations were with lawyers at firms, not clients","Most of your events contacts have only had one conversation"],
    focusNextMonth:["Send Ines a two-line message about the union talks","Ask Marguerite which hearing you can sit in on","Suggest one date to Yukiko for a planning call"],
  }),
  coach: () => "This is a pre-written example of a Coach reply. In your own copy, Claude reads your network and answers your actual question.\n\n**Ines Calloway-Reyes.** You want to know more in-house counsel, and you last spoke 71 days ago. Her union talks should be under way.\n\nTry:\n- \"Hope the talks are going well. No need to reply, just wishing you luck.\"\n\n**Then Saoirse Vantongeren.** You got on at a conference and never followed up. Mention the panel you both sat through.",
  discover: () => ({
    summary:"Two made-up people, to show what a search returns. In your own copy it searches the web and links to a source for each person.",
    people:[
      { name:"Rosalind Achterberg", role:"Employment Counsel", firm:"Tidewell Foods", location:"London", why:"One level ahead of you, in the kind of in-house team you want to know better.", approach:"Ask one question about her article on settlement agreements.", sourceUrl:"" },
      { name:"Idris Pemberton-Vale", role:"Senior Associate, Employment", firm:"Calder Strand LLP", location:"London", why:"He changed firms this autumn, so he may be glad to meet people.", approach:"Congratulate him on the move and suggest a coffee.", sourceUrl:"" },
    ],
  }),
};

window.SampleData = { data, reply:(kind, ctx) => REPLIES[kind](ctx) };

// On github.io, point "Get your own copy" at the project this page came from.
const link = document.getElementById("get-copy");
const host = location.hostname.match(/^([\w-]+)\.github\.io$/i);
if (link && host) {
  link.href = "https://github.com/" + host[1] + "/" + (location.pathname.split("/")[1] || "");
  link.hidden = false;
}
})();

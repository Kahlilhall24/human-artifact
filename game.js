const chapters = [
  {
    id:"01", name:"THE ALERT", kicker:"INCOMING ALERT", location:"CENTRAL ARCHIVE", time:"02:14 AM",
    caption:"A signal in the system.", symbol:"◈",
    title:"Something doesn't add up.",
    text:"Vadicant City runs on V.E.R.A., an AI system that helps decide where public resources go. Tonight, V.E.R.A. has flagged 38 students as likely scholarship fraud cases. Their funding is frozen automatically. The system reports 99.2% confidence. Your supervisor says the number speaks for itself. You have one hour before the freeze becomes permanent.",
    evidence:[
      {id:"audit",icon:"⌁",title:"The audit log",detail:"A batch of decisions was processed in 0.8 seconds.",reveal:"The log shows all 38 cases were processed in one batch. No individual review was recorded. Speed explains how the system acted, but not whether it acted correctly."},
      {id:"forecast",icon:"▤",title:"V.E.R.A.'s confidence report",detail:"The system cites a 99.2% confidence score.",reveal:"The report says 99.2% confidence, but does not explain how confidence was calculated or what kinds of mistakes are included."}
    ],
    choices:[
      {title:"Let the freeze stand",detail:"V.E.R.A. has been accurate before. Keep the cases frozen while the review begins.",trust:14,impact:-8,reply:"You leave the automated freeze in place. The office moves quickly, but 38 students are left waiting on a decision no person has reviewed."},
      {title:"Pause the batch",detail:"Stop the automatic freeze until someone can examine the flagged cases.",trust:-9,impact:7,reply:"You pause the batch. The system keeps running, but its recommendation no longer becomes an automatic consequence."},
      {title:"Pull a small sample",detail:"Review a few files first and compare them with V.E.R.A.'s reasoning.",trust:2,impact:4,reply:"You ask for a sample review. It takes longer, but you start comparing the system's confidence with the evidence behind it."}
    ]
  },
  {
    id:"02", name:"THE PERSON", kicker:"A HUMAN STORY", location:"STUDENT SERVICES", time:"08:42 AM",
    caption:"One file. One real person.", symbol:"◎",
    title:"Meet Maya Reyes.",
    text:"Maya is one of the students whose scholarship was frozen. She has kept her grades up and submitted every required document. She tells you she changed her last name last year. V.E.R.A. may have matched her new application with an older record and treated the difference as suspicious. The system still insists its result is reliable.",
    evidence:[
      {id:"transcript",icon:"▧",title:"Maya's transcript",detail:"Her academic record shows consistent enrollment.",reveal:"Maya's grades and enrollment history are consistent. This does not prove every part of her application, but it gives you information the risk score did not show."},
      {id:"merge",icon:"⌘",title:"The data merge note",detail:"Two records were joined after a name update.",reveal:"A note confirms that two student records were merged after Maya's name change. V.E.R.A. treated the duplicate identity signal as a risk factor."}
    ],
    choices:[
      {title:"Hear Maya out",detail:"Ask her to walk through the timeline and documents in her own words.",trust:-2,impact:10,reply:"Maya explains the name change and provides the original update confirmation. Her account gives the review team context that was missing from the model."},
      {title:"Follow the data trail",detail:"Trace the records and compare the dates before making a judgment.",trust:1,impact:8,reply:"You trace the records. The duplicate flag came from an administrative merge, not from two separate applications."},
      {title:"Accept V.E.R.A.'s assessment",detail:"The system has more data than one interview can provide.",trust:12,impact:-9,reply:"You rely on the system's assessment. Maya leaves without a clear explanation, and the office keeps treating the risk score as the final word."}
    ]
  },
  {
    id:"03", name:"THE PATTERN", kicker:"SYSTEM REVIEW", location:"MODEL OVERSIGHT LAB", time:"11:06 AM",
    caption:"The pattern behind the prediction.", symbol:"⌬",
    title:"The system learned from the past.",
    text:"You gain access to V.E.R.A.'s model review room. The system was trained on years of previous scholarship decisions. An analyst quietly tells you that older records contain more manual flags from certain neighborhoods and schools. V.E.R.A. may be repeating patterns that were never fair in the first place. Its accuracy report does not measure that.",
    evidence:[
      {id:"archive",icon:"▥",title:"Training archive",detail:"Historical decisions were used as model examples.",reveal:"The training archive contains past human decisions. If those decisions were inconsistent or biased, a model can learn the pattern instead of correcting it."},
      {id:"memo",icon:"✉",title:"Internal analyst memo",detail:"A warning about uneven source data was raised.",reveal:"An internal memo raised concerns about uneven data quality months ago. The warning was marked low priority because overall accuracy remained high."}
    ],
    choices:[
      {title:"Request an independent audit",detail:"Bring in reviewers who were not involved in building V.E.R.A..",trust:-4,impact:9,reply:"You request an outside audit. It could slow the rollout, but the review will examine how the system reaches its conclusions."},
      {title:"Keep V.E.R.A., add oversight",detail:"Use its speed, but require a human to review high-impact decisions.",trust:3,impact:8,reply:"You propose human review for high-impact decisions. V.E.R.A. remains useful, but its recommendations stop being automatic verdicts."},
      {title:"Trust the accuracy report",detail:"The system has performed well overall. Avoid delaying the whole program.",trust:13,impact:-7,reply:"You accept the overall accuracy report. The system keeps operating, while the data-quality warning stays unresolved."}
    ]
  },
  {
    id:"04", name:"THE DECISION", kicker:"FINAL AUTHORIZATION", location:"CITY CONTROL ROOM", time:"06:30 PM",
    caption:"The final call is yours.", symbol:"◉",
    title:"Who gets the final say?",
    text:"The mayor's office wants your recommendation before the evening briefing. V.E.R.A. says the scholarship freeze should continue. Maya's case shows that its confidence can hide missing context. The audit warning raises a bigger question: if a system makes a decision that changes someone's life, who is responsible for questioning it?",
    evidence:[
      {id:"review",icon:"▣",title:"Your case notes",detail:"The evidence collected during the investigation.",reveal:"Your notes connect the automated batch, Maya's record merge, and the old training data. The evidence points to a system that can be useful and still need oversight."},
      {id:"statement",icon:"▤",title:"Public statement draft",detail:"The city promises decisions will be fair and explainable.",reveal:"The draft promises transparency but does not say who can challenge a decision or how quickly a person can get a human review."}
    ],
    choices:[
      {title:"Give V.E.R.A. full authority",detail:"Keep the system in control. Its speed and scale are hard to replace.",trust:16,impact:-12,reply:"You authorize V.E.R.A. to keep making the calls. The city gets speed and consistency, but people have little room to challenge a result."},
      {title:"Require shared control",detail:"Keep AI recommendations, but give people a real right to review and appeal.",trust:0,impact:12,reply:"You recommend shared control. V.E.R.A. can surface patterns and options, but a person must own high-impact decisions and explain the outcome."},
      {title:"Suspend the system",detail:"Pause V.E.R.A.'s high-impact decisions until the data and process are independently reviewed.",trust:-16,impact:5,reply:"You suspend V.E.R.A.'s authority for now. The city loses a powerful tool, but creates space to rebuild trust before using it again."}
    ]
  }
];

let chapterIndex=0;
let trust=55;
let publicImpact=50;
let evidenceFound=[];
let decisionHistory=[];
let selectedDecision=null;
let viewingPast=false;
let savedCurrentChapter=0;

const $=id=>document.getElementById(id);
const ui={
  game:$("game"),ending:$("ending"),trust:$("trust-meter"),trustValue:$("trust-value"),
  evidenceCount:$("evidence-count"),impact:$("impact-meter"),impactValue:$("impact-value"),impactStatus:$("impact-status"),chapterLabel:$("chapter-label"),chapterCount:$("chapter-count"),
  sceneArt:$("scene-art"),sceneTime:$("scene-time"),sceneCaption:$("scene-caption"),
  kicker:$("scene-kicker"),location:$("scene-location"),title:$("scene-title"),text:$("scene-text"),
  evidence:$("evidence-list"),decisions:$("decision-list"),outcome:$("outcome-note"),
  continue:$("continue-button"),log:$("log-list"),caseStatus:$("case-status")
};

function updateStatus(){
  trust=Math.max(0,Math.min(100,trust));
  publicImpact=Math.max(0,Math.min(100,publicImpact));
  ui.trust.style.width=trust+"%";
  ui.trustValue.textContent=trust;
  ui.evidenceCount.textContent=evidenceFound.length;
  ui.impact.style.width=publicImpact+"%";
  ui.impactValue.textContent=publicImpact;
  ui.chapterLabel.textContent="CASE "+chapters[chapterIndex].id+" / "+chapters[chapterIndex].name;
  ui.chapterCount.textContent=String(chapterIndex+1).padStart(2,"0")+" — 04";
}

function updateLog(){
  ui.log.innerHTML="";
  chapters.forEach((chapter,index)=>{
    const item=document.createElement("div");
    item.className="log-entry"+(index===chapterIndex?" active":index<chapterIndex?" done":"");
    const status=index<chapterIndex?"FILED":index===chapterIndex?"IN PROGRESS":"LOCKED";
    item.innerHTML="<span>"+chapter.id+"</span><div><b>"+chapter.name+"</b><small>"+(index<chapterIndex?"CLICK TO REVIEW":status)+"</small></div>";
    if(index<chapterIndex){
      item.classList.add("reviewable");
      item.setAttribute("role","button");
      item.setAttribute("tabindex","0");
      item.setAttribute("aria-label","Review "+chapter.name);
      item.addEventListener("click",()=>reviewChapter(index));
      item.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();reviewChapter(index);}});
    }
    ui.log.appendChild(item);
  });
}

function renderChapter(reviewMode=false){
  const chapter=chapters[chapterIndex];
  const savedDecision=decisionHistory[chapterIndex]||null;
  ui.impactStatus.hidden=true;
  selectedDecision=null;
  updateStatus();
  updateLog();
  ui.sceneArt.dataset.scene=chapter.id;
  ui.sceneTime.textContent=chapter.time;
  ui.sceneCaption.textContent=chapter.caption;
  ui.sceneArt.querySelector(".scene-symbol").textContent=chapter.symbol;
  ui.kicker.textContent=chapter.kicker;
  ui.location.textContent=chapter.location;
  ui.title.textContent=chapter.title;
  ui.text.textContent=chapter.text;
  ui.evidence.innerHTML="";
  ui.decisions.innerHTML="";
  ui.outcome.hidden=true;
  ui.continue.hidden=true;
  chapter.evidence.forEach((clue,index)=>{
    const button=document.createElement("button");
    const collected=evidenceFound.includes(clue.id);
    button.type="button";
    button.className="evidence-button"+(collected?" collected":"");
    button.innerHTML='<span class="evidence-icon">'+(collected?"✓":clue.icon)+'</span><span><b>'+clue.title+'</b><small>'+(collected?"CLUE ADDED TO YOUR FILE":clue.detail)+'</small></span>';
    button.disabled=collected||reviewMode;
    button.addEventListener("click",()=>collectEvidence(clue,button));
    ui.evidence.appendChild(button);
  });
  chapter.choices.forEach((choice,index)=>{
    const button=document.createElement("button");
    button.type="button";
    button.className="decision-button";
    button.innerHTML='<span class="decision-index">0'+(index+1)+'</span><span class="decision-copy"><strong>'+choice.title+'</strong><small>'+choice.detail+'</small></span><span class="decision-arrow">↗</span>';
    if(reviewMode){
      button.disabled=true;
      if(savedDecision&&savedDecision.choice===choice.title)button.classList.add("chosen");
    }else{
      button.addEventListener("click",()=>makeDecision(choice,button));
    }
    ui.decisions.appendChild(button);
  });
  if(reviewMode){
    ui.outcome.hidden=false;
    ui.outcome.className="outcome-note review-note";
    ui.outcome.innerHTML="";
    const note=document.createElement("div");
    if(savedDecision){
      const heading=document.createElement("strong");
      heading.textContent="YOUR PAST DECISION";
      const chosen=document.createElement("p");
      chosen.textContent=savedDecision.choice;
      const reply=document.createElement("span");
      reply.textContent=savedDecision.reply;
      note.append(heading,chosen,reply);
    }else{
      note.textContent="You had not made a decision in this scene.";
    }
    ui.outcome.appendChild(note);
    if(savedDecision){
      const scores=document.createElement("p");
      scores.className="review-scores";
      scores.textContent="TRUST "+savedDecision.trustBefore+" → "+savedDecision.trustAfter+"  •  PUBLIC IMPACT "+savedDecision.impactBefore+" → "+savedDecision.impactAfter;
      ui.outcome.appendChild(scores);
    }
    ui.continue.hidden=false;
    ui.continue.textContent="RETURN TO CURRENT SCENE ↗";
  }else{
    ui.outcome.hidden=true;
    ui.continue.hidden=true;
  }
}

function collectEvidence(clue,button){
  if(evidenceFound.includes(clue.id)||selectedDecision)return;
  evidenceFound.push(clue.id);
  button.classList.add("collected");
  button.disabled=true;
  button.querySelector(".evidence-icon").textContent="✓";
  button.querySelector("small").textContent="CLUE ADDED TO YOUR FILE";
  const note=document.createElement("div");
  note.className="outcome-note evidence-reveal";
  note.textContent="EVIDENCE ADDED — "+clue.reveal;
  ui.evidence.appendChild(note);
  updateStatus();
}

function makeDecision(choice,selectedButton){
  if(selectedDecision)return;
  selectedDecision=choice;
  ui.impactStatus.hidden=false;
  const previousTrust=trust;
  const previousImpact=publicImpact;
  trust+=choice.trust;
  publicImpact+=choice.impact;
  decisionHistory[chapterIndex]={chapter:chapters[chapterIndex].name,choice:choice.title,reply:choice.reply,trustBefore:previousTrust,trustAfter:Math.max(0,Math.min(100,trust)),impactBefore:previousImpact,impactAfter:Math.max(0,Math.min(100,publicImpact))};
  ui.decisions.querySelectorAll("button").forEach(button=>{
    button.disabled=true;
    if(button===selectedButton)button.classList.add("chosen");
  });
  ui.outcome.hidden=false;
  ui.outcome.className="outcome-note consequence-panel";
  ui.outcome.innerHTML="";
  const heading=document.createElement("div");
  heading.className="consequence-heading";
  heading.textContent="DECISION CONSEQUENCES";
  const chosen=document.createElement("strong");
  chosen.className="consequence-choice";
  chosen.textContent=choice.title;
  const metrics=document.createElement("div");
  metrics.className="consequence-metrics";
  const metric=(label,before,after,change)=>{const item=document.createElement("div");item.className="consequence-metric "+(change>0?"gain":change<0?"loss":"neutral");const amount=document.createElement("strong");amount.textContent=before+" → "+after;const name=document.createElement("span");name.textContent=label+" ("+(change>0?"+":"")+change+")";item.append(amount,name);return item;};
  metrics.append(metric("TRUST IN V.E.R.A.",previousTrust,trust,choice.trust),metric("PUBLIC IMPACT",previousImpact,publicImpact,choice.impact));
  const explanation=document.createElement("p");
  explanation.className="consequence-explanation";
  explanation.textContent=choice.reply;
  const totals=document.createElement("div");
  totals.className="consequence-totals";
  totals.textContent="NEW TOTALS  •  TRUST "+trust+"/100  •  PUBLIC IMPACT "+publicImpact+"/100";
  ui.outcome.append(heading,chosen,metrics,explanation,totals);
  ui.continue.hidden=false;
  ui.continue.textContent=chapterIndex===chapters.length-1?"VIEW YOUR FINAL REPORT →":"CONTINUE INVESTIGATION →";
  updateStatus();
}

function finishGame(){
  const endingTitle=$("ending-title");
  const endingDescription=$("ending-description");
  const endingQuestion=$("ending-question");
  let title,description,question;
  if(trust>=68&&evidenceFound.length<5){
    title="THE RUBBER STAMP.";
    description="V.E.R.A. keeps its authority. The city moves quickly, and most people never see the reasoning behind the decisions. Your investigation uncovered warning signs, but speed and confidence won the argument. The system may be right often. The problem is that almost nobody is left asking when it is wrong.";
    question="If a system is right most of the time, who is responsible for the times it isn't?";
  }else if(trust<=35){
    title="THE HUMAN OVERRIDE.";
    description="V.E.R.A.'s authority is suspended while the city reviews its data and decision process. People regain control, but the city also loses a tool that could have helped. Your decision protects room for human judgment. The next challenge is building a system people can trust without surrendering responsibility.";
    question="Can people rebuild trust in a technology after discovering its limits?";
  }else{
    title="THE HUMAN FACTOR.";
    description="The city keeps V.E.R.A., but changes the rules. Its recommendations can inform decisions, not make them final. People can question a result, review the evidence, and appeal decisions that affect their lives. The system is still powerful. Now the people using it have to stay involved.";
    question="What decisions should never be made without a human being accountable?";
  }
  endingTitle.textContent=title;
  endingDescription.textContent=description;
  endingQuestion.textContent=question;
  $("ending-stats").innerHTML="";
  const recap=$("decision-recap");
  recap.innerHTML="<h3>YOUR DECISIONS</h3>";
  decisionHistory.forEach((entry,index)=>{
    const row=document.createElement("div");
    row.className="recap-row";
    const chapter=document.createElement("span");
    const decision=document.createElement("strong");
    chapter.textContent=String(index+1).padStart(2,"0")+" / "+entry.chapter;
    decision.textContent=entry.choice;
    row.append(chapter,decision);
    recap.appendChild(row);
  });
  [
    {value:trust+"/100",label:"YOUR TRUST IN V.E.R.A."},
    {value:evidenceFound.length+"/8",label:"CLUES COLLECTED"},
    {value:publicImpact+"/100",label:"PUBLIC IMPACT"}
  ].forEach(stat=>{
    const card=document.createElement("div");
    card.className="ending-stat";
    const strong=document.createElement("strong");
    const span=document.createElement("span");
    strong.textContent=stat.value;span.textContent=stat.label;
    card.append(strong,span);$("ending-stats").appendChild(card);
  });
  ui.game.hidden=true;
  ui.ending.hidden=false;
  ui.caseStatus.textContent="CLOSED";
  window.scrollTo({top:0,behavior:"smooth"});
}

function reviewChapter(index){
  if(index>=chapterIndex||viewingPast)return;
  savedCurrentChapter=chapterIndex;
  viewingPast=true;
  chapterIndex=index;
  renderChapter(true);
  $("game").scrollIntoView({behavior:"smooth",block:"start"});
}

function startGame(){
  chapterIndex=0;trust=55;publicImpact=50;evidenceFound=[];decisionHistory=[];selectedDecision=null;viewingPast=false;savedCurrentChapter=0;
  ui.ending.hidden=true;ui.game.hidden=false;
  renderChapter();
  $("game").scrollIntoView({behavior:"smooth",block:"start"});
}

$("start-game").addEventListener("click",startGame);
$("play-again").addEventListener("click",startGame);
$("restart-game").addEventListener("click",()=>{
  if(window.confirm("Restart this case? Your current clues and decisions will be cleared."))startGame();
});
ui.continue.addEventListener("click",()=>{
  if(viewingPast){
    chapterIndex=savedCurrentChapter;
    viewingPast=false;
    renderChapter();
    $("game").scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  if(!selectedDecision)return;
  if(chapterIndex===chapters.length-1){finishGame();return;}
  chapterIndex++;
  renderChapter();
  $("game").scrollIntoView({behavior:"smooth",block:"start"});
});

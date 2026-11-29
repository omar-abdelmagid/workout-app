(() => {
'use strict';
const DEFAULT_PROGRAMS=[{"id":"four","name":"4-Day Hypertrophy","days":[{"name":"Lower A","warmup":"Bike 3 min · knee-to-chest · 90/90 hip switches · glute bridges · dead bug · light leg press","ex":[["Leg Press",3,"8–12","Hack squat machine"],["Single-Leg Leg Press",2,"10–12/leg","Supported step-up"],["Seated Leg Curl",3,"10–15","Lying leg curl"],["Leg Extension",2,"12–15","Terminal knee extension"],["Standing Calf Raise",3,"12–15","Seated calf raise"],["Dead Bug",2,"8/side","Heel taps"]]},{"name":"Upper A","warmup":"Bike 3 min · arm circles · band pull-aparts · light row and press","ex":[["Dumbbell Bench Press",3,"8–10","Machine chest press"],["Seated Cable Row",3,"8–12","Chest-supported row"],["Incline Machine Chest Press",2,"10–12","Incline dumbbell press"],["Neutral-Grip Lat Pulldown",3,"10–12","Assisted neutral-grip pull-up"],["Cable Lateral Raise",2,"12–15","Dumbbell lateral raise"],["Cable Biceps Curl",2,"10–12","Dumbbell curl"],["Triceps Pressdown",3,"10–15","Rope pressdown"]]},{"name":"Lower B","warmup":"Bike 3 min · knee-to-chest · 90/90 hip switches · bridges · dead bug · light hip thrust","ex":[["Hip Thrust Machine",3,"8–12","Glute bridge"],["Low Step-Up",3,"8–10/leg","Single-leg leg press"],["Seated Leg Curl",3,"10–15","Lying leg curl"],["Seated Hip Abduction",2,"12–15","Cable hip abduction"],["Seated Calf Raise",3,"12–15","Standing calf raise"],["Suitcase Carry",2,"20–30 sec/side","Pallof hold"]]},{"name":"Upper B","warmup":"Bike 3 min · arm circles · pull-aparts · external rotations · light pulldown","ex":[["Neutral-Grip Lat Pulldown",3,"8–12","Assisted pull-up"],["Machine Chest Press",3,"8–12","Dumbbell bench press"],["Seated Cable Row",3,"10–12","Chest-supported row"],["Reverse Pec Deck",2,"12–15","Face pull"],["Dumbbell Biceps Curl",3,"10–12","Cable curl"],["Cable Triceps Extension",3,"10–15","Triceps pressdown"],["Pallof Press",2,"10–12/side","Dead bug"]]}]},{"id":"five","name":"5-Day Split","days":[{"name":"Chest & Biceps","warmup":"Bike 3 min · shoulder circles · band pull-aparts · light chest press","ex":[["Dumbbell Bench Press",3,"8–10","Machine chest press"],["Incline Machine Press",3,"10–12","Incline dumbbell press"],["Cable Fly",2,"12–15","Pec deck"],["Cable Biceps Curl",3,"10–12","Dumbbell curl"],["Hammer Curl",3,"10–12","Rope hammer curl"]]},{"name":"Legs","warmup":"Bike 5 min · 90/90 hip switches · glute bridges · light leg press","ex":[["Leg Press",3,"8–12","Hack squat machine"],["Single-Leg Leg Press",2,"10/leg","Low step-up"],["Seated Leg Curl",3,"10–15","Lying leg curl"],["Hip Thrust",3,"10","Glute bridge"],["Calf Raise",3,"12–15","Seated calf raise"]]},{"name":"Back & Triceps","warmup":"Bike 3 min · band pull-aparts · light pulldown and row","ex":[["Neutral-Grip Lat Pulldown",3,"8–12","Assisted pull-up"],["Seated Cable Row",3,"10–12","Chest-supported row"],["Chest-Supported Row",2,"10–12","Machine row"],["Triceps Pressdown",3,"10–15","Rope pressdown"],["Cable Triceps Extension",3,"10–12","Overhead rope extension"]]},{"name":"Shoulders","warmup":"Bike 3 min · wall slides · band external rotation · light lateral raises","ex":[["Supported Machine Shoulder Press",2,"8–10","Cable scaption"],["Cable Lateral Raise",3,"12–15","Dumbbell lateral raise"],["Reverse Pec Deck",3,"12–15","Face pull"],["Face Pull",2,"12–15","Reverse cable fly"],["Cable Scaption",2,"12","Light dumbbell scaption"]]},{"name":"Abs, Core & Mobility","warmup":"Easy bike 5 min · gentle pain-free movement","ex":[["Supported 90/90 Hip Switches",2,"60 sec","Seated hip rotations"],["Hip Flexor Stretch",2,"45 sec/side","Half-kneeling hip flexor stretch"],["Knee-to-Chest",2,"45 sec/side","Supine knee hug"],["Hamstring Mobility",2,"45 sec/side","Supine hamstring stretch"],["Thoracic Rotation",2,"8/side","Open book"],["Wall Slides",2,"10","Band external rotation"],["Dead Bug",2,"8/side","Heel taps"],["Bird Dog",2,"8/side","Heel taps"]]}]}];
const PROGRAM_CACHE='workout_programs_cache_v1';
let PROGRAMS=DEFAULT_PROGRAMS;
try{const cached=JSON.parse(localStorage.getItem(PROGRAM_CACHE)||'null');if(Array.isArray(cached)&&cached.some(p=>p.days?.length))PROGRAMS=cached}catch{}
// Keep the renamed fifth day consistent in older cached copies of the built-in program.
function normalizeProgramDayNames(programs){
 if(!Array.isArray(programs))return programs;
 for(const p of programs){
  if(p?.id!=='five'||!Array.isArray(p.days))continue;
  for(const d of p.days){
   if(d?.name==='Mobility & Abs')d.name='Abs, Core & Mobility';
  }
 }
 return programs;
}
normalizeProgramDayNames(PROGRAMS);
try{if(localStorage.getItem(PROGRAM_CACHE))localStorage.setItem(PROGRAM_CACHE,JSON.stringify(PROGRAMS));}catch{}
const KEY='workout_tracker_phase1_v1';
// Free Exercise DB exercise-photo filenames; the fallback remains visible if an image is missing.
const PHOTO={
'Leg Press':'Leg_Press','Single-Leg Leg Press':'Leg_Press','Seated Leg Curl':'Seated_Leg_Curl','Leg Extension':'Leg_Extensions','Standing Calf Raise':'Standing_Calf_Raises','Seated Calf Raise':'Seated_Calf_Raise',
'Dumbbell Bench Press':'Dumbbell_Bench_Press','Seated Cable Row':'Seated_Cable_Rows','Incline Machine Chest Press':'Leverage_Incline_Chest_Press','Neutral-Grip Lat Pulldown':'Close-Grip_Front_Lat_Pulldown','Cable Lateral Raise':'Cable_Seated_Lateral_Raise','Cable Biceps Curl':'Cable_Hammer_Curls_-_Rope_Attachment','Triceps Pressdown':'Triceps_Pushdown',
'Seated Hip Abduction':'Thigh_Abductor','Seated Hip Adduction':'Thigh_Adductor','Hip Thrust Machine':'Barbell_Hip_Thrust','Hip Thrust':'Barbell_Hip_Thrust','Low Step-Up':'Dumbbell_Step_Ups','Seated Hip Abduction':'Thigh_Abductor','Suitcase Carry':'Farmers_Walk',
'Machine Chest Press':'Leverage_Chest_Press','Reverse Pec Deck':'Reverse_Machine_Flyes','Dumbbell Biceps Curl':'Dumbbell_Bicep_Curl','Cable Triceps Extension':'Cable_Rope_Overhead_Triceps_Extension','Pallof Press':'Pallof_Press',
'Incline Machine Press':'Leverage_Incline_Chest_Press','Cable Fly':'Cable_Crossover','Hammer Curl':'Hammer_Curls','Calf Raise':'Standing_Calf_Raises','Chest-Supported Row':'Dumbbell_Incline_Row','Supported Machine Shoulder Press':'Machine_Shoulder_(Military)_Press','Face Pull':'Face_Pull','Cable Scaption':'Front_Cable_Raise',
'Pallof Press (Light)':'Pallof_Press','Side Plank':'Side_Bridge','Cat-Cow':'Cat_Stretch',"Child's Pose":'Childs_Pose','Dead Bug':'Dead_Bug','Bird Dog':'Bird_Dog','Wall Slides':'Shoulder_Stretch','Hip Flexor Stretch':'Kneeling_Hip_Flexor','Knee-to-Chest':'Knee_Across_The_Body','Hamstring Mobility':'Standing_Hamstring_and_Calf_Stretch','Thoracic Rotation':'Side-Lying_Floor_Stretch','Supported 90/90 Hip Switches':'90_90_Hamstring'
};

// Verified exercise-library image IDs for the workout substitutions.
const ALTERNATIVE_PHOTO={
 "Hack squat machine": "Hack_Squat",
 "Supported step-up": "Dumbbell_Step_Ups",
 "Lying leg curl": "Lying_Leg_Curls",
 "Terminal knee extension": "Leg_Extensions",
 "Seated calf raise": "Seated_Calf_Raise",
 "Heel taps": "Alternate_Heel_Touchers",
 "Machine chest press": "Leverage_Chest_Press",
 "Chest-supported row": "Dumbbell_Incline_Row",
 "Incline dumbbell press": "Incline_Dumbbell_Press",
 "Assisted neutral-grip pull-up": "Band_Assisted_Pull-Up",
 "Dumbbell lateral raise": "Side_Lateral_Raise",
 "Dumbbell curl": "Dumbbell_Bicep_Curl",
 "Rope pressdown": "Triceps_Pushdown_-_Rope_Attachment",
 "Glute bridge": "Butt_Lift_Bridge",
 "Cable hip abduction": "Thigh_Abductor",
 "Standing calf raise": "Standing_Calf_Raises",
 "Pallof hold": "Pallof_Press",
 "Assisted pull-up": "Band_Assisted_Pull-Up",
 "Dumbbell bench press": "Dumbbell_Bench_Press",
 "Face pull": "Face_Pull",
 "Cable curl": "High_Cable_Curls",
 "Triceps pressdown": "Triceps_Pushdown",
 "Dead bug": "Dead_Bug",
 "Pec deck": "Butterfly",
 "Rope hammer curl": "Cable_Hammer_Curls_-_Rope_Attachment",
 "Low step-up": "Dumbbell_Step_Ups",
 "Machine row": "Leverage_Iso_Row",
 "Overhead rope extension": "Cable_Rope_Overhead_Triceps_Extension",
 "Cable scaption": "Dumbbell_Scaption",
 "Reverse cable fly": "Cable_Rear_Delt_Fly",
 "Light dumbbell scaption": "Dumbbell_Scaption",
 "Seated hip rotations": "Ankle_On_The_Knee",
 "Half-kneeling hip flexor stretch": "Kneeling_Hip_Flexor",
 "Supine knee hug": "One_Knee_To_Chest",
 "Supine hamstring stretch": "90_90_Hamstring",
 "Band external rotation": "External_Rotation_with_Band",
 "Cable lateral raise": "Cable_Seated_Lateral_Raise",
 "Cable biceps curl": "High_Cable_Curls",
 "Cable triceps extension": "Cable_Rope_Overhead_Triceps_Extension"
};
// Verified image IDs from yuhonas/free-exercise-db (exercises/*/0.jpg).
// Warm-up names retain their original program labels while using the nearest matching movement photo.
const WARMUP_PHOTO={
 'bike 3 min':'Bicycling_Stationary','bike 5 min':'Bicycling_Stationary','easy bike 5 min':'Bicycling_Stationary',
 'bike':'Bicycling_Stationary','stationary bike':'Bicycling_Stationary',
 'knee-to-chest':'One_Knee_To_Chest',
 '90/90 hip switches':'90_90_Hamstring',
 'glute bridges':'Butt_Lift_Bridge','bridges':'Butt_Lift_Bridge',
 'dead bug':'Dead_Bug',
 'light leg press':'Leg_Press',
 'arm circles':'Arm_Circles','shoulder circles':'Shoulder_Circles',
 'band pull-aparts':'Band_Pull_Apart','pull-aparts':'Band_Pull_Apart',
 'light row and press':'Seated_Cable_Rows','light chest press':'Leverage_Chest_Press',
 'light hip thrust':'Barbell_Hip_Thrust',
 'external rotations':'External_Rotation_with_Band','band external rotation':'External_Rotation_with_Band',
 'light pulldown':'Close-Grip_Front_Lat_Pulldown','light lateral raises':'Side_Lateral_Raise',
 'wall slides':'Shoulder_Stretch',
 'gentle pain-free movement':'Dynamic_Back_Stretch'
};
const warmupImageId=name=>{
 const key=String(name||'').trim().toLowerCase().replace(/\s+/g,' ');
 if(WARMUP_PHOTO[key])return WARMUP_PHOTO[key];
 const normalized=key.replace(/^(?:easy|light)\s+/,'').replace(/\s+\d+\s*(?:min|minutes)$/,'');
 return WARMUP_PHOTO[normalized]||'';
};
const photoUrl=name=>{
 const id=PHOTO[name]||ALTERNATIVE_PHOTO[name]||warmupImageId(name);
 return id?'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'+encodeURIComponent(id)+'/0.jpg':'';
};
// Local illustration for Bird Dog: this movement is absent from the exercise photo library.
const birdDogSvg='<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240"><rect width="320" height="240" rx="20" fill="#f3f6f4"/><g fill="none" stroke="#24634e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M115 132 L205 127 L255 91"/><path d="M116 132 L77 92 L35 83"/><path d="M130 137 L111 188 L86 192"/><path d="M200 132 L227 182 L250 189"/></g><circle cx="112" cy="118" r="17" fill="#24634e"/><path d="M22 208 H298" stroke="#aabbb3" stroke-width="3"/><text x="160" y="225" text-anchor="middle" fill="#24634e" font-family="Arial" font-size="14">Opposite arm + leg reach</text></svg>';
const imageHtml=name=>{
 const src=name==='Bird Dog'?'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(birdDogSvg):photoUrl(name);
 return '<button type="button" class="exerciseImage" data-image-name="'+esc(name)+'" aria-label="Expand '+esc(name)+' image">'+(src?'<img loading="lazy" src="'+src+'" alt="'+esc(name)+' exercise" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="imageFallback" hidden>Image unavailable</span>':'<span class="imageFallback">Image unavailable</span>')+'</button>';
};

const $=id=>document.getElementById(id);
const ask=(text,title)=>window.WorkoutUI.confirm(text,title);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>new Date().toISOString();
const date=s=>new Date(s).toLocaleString(undefined,{weekday:'short',year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const initial=()=>({programId:'four',next:{four:0,five:0},sessions:[],active:null});
let state;
try { state=JSON.parse(localStorage.getItem(KEY))||initial(); if(!state.next||!Array.isArray(state.sessions)) throw Error('bad data'); } catch(e) {state=initial(); alert('Saved workout data could not be read. The app will start with a new local history.');}
// IndexedDB mirrors the local state for a second on-device recovery path.
const dbPromise=typeof indexedDB==='undefined'?Promise.resolve(null):new Promise(resolve=>{
 try{const req=indexedDB.open('WorkoutTrackerOffline',1);
 req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('snapshots'))req.result.createObjectStore('snapshots');};
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>resolve(null);
 }catch{resolve(null);}
});
function mirrorSnapshot(snapshot){dbPromise.then(db=>{if(!db)return;try{const tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').put(snapshot,'workouts');}catch{}});}
function save(){try{const snapshot=JSON.stringify(state);localStorage.setItem(KEY,snapshot);mirrorSnapshot(snapshot);window.dispatchEvent(new Event('workout-local-saved'));}catch(e){alert('Could not save workout locally. Check device storage before continuing.');throw e;}}
if(!localStorage.getItem(KEY))dbPromise.then(db=>{if(!db||localStorage.getItem(KEY))return;try{const tx=db.transaction('snapshots','readonly');const req=tx.objectStore('snapshots').get('workouts');req.onsuccess=()=>{if(localStorage.getItem(KEY)||!req.result)return;try{const recovered=JSON.parse(req.result);if(!Array.isArray(recovered.sessions)||!recovered.next)return;state=recovered;localStorage.setItem(KEY,req.result);render();showSection(state.active?'active':'home');}catch{}};}catch{}});
const program=()=>PROGRAMS.find(p=>p.id===state.programId)||PROGRAMS.find(p=>!p.archived)||PROGRAMS[0];
const day=()=>program().days[(state.next[program().id]||0)%program().days.length];
const allDone=s=>s.exercises.every(e=>e.done);
function warmupExercises(d){
 if(Array.isArray(d.warmupEx))return d.warmupEx;
 return String(d.warmup||'').split(/\s*[·•\n]\s*/).map(x=>x.trim()).filter(Boolean).map(name=>[name,1,'Complete once','']);
}
function warmupGuidance(name){
 if(!/gentle pain[- ]free movement/i.test(String(name)))return '';
 return '<div class="warmupGuidance"><strong>2–3 minute gentle mobility sequence</strong><ol>'+
 '<li><b>Standing hip circles · 30 sec:</b> Slowly rotate your hips both ways within a comfortable range.</li>'+
 '<li><b>Cat–Cow · 45 sec:</b> On hands and knees, gently round and extend your spine without forcing it.</li>'+
 '<li><b>Shoulder rolls · 30 sec:</b> Slowly roll shoulders forward and backward.</li>'+
 '<li><b>Supine pelvic tilts · 45 sec:</b> Lie on your back, knees bent; gently flatten and release your lower back.</li>'+
 '</ol><small>After 5 minutes of easy cycling. Skip any movement that causes pain.</small></div>';
}
function exerciseSeed(e,i,group='main'){return {id:i,name:e[0],sets:e[1],reps:e[2],alternative:e[3]||'',group,done:false,weight:'',substituted:false};}
function render(){

$('programName').textContent=program().name;
$('homeProgram').textContent=program().name;
// Navigation visibility is owned by showSection, not by data rendering.
$('navHistory').textContent='History ('+state.sessions.length+')';
renderUpcoming();
if(state.active) renderActive();
renderHistory();
if(window.renderWorkoutProgress)window.renderWorkoutProgress(state.sessions);
}
// The next workout is derived from remaining history, not a stale saved cursor.
function recalculateNextWorkout(programId){
 const p=PROGRAMS.find(item=>item.id===programId);
 if(!p?.days?.length||state.active?.programId===programId)return false;
 const latest=state.sessions.filter(session=>session.programId===programId&&Number.isFinite(Date.parse(session.endedAt)))
  .sort((a,b)=>Date.parse(b.endedAt)-Date.parse(a.endedAt))[0];
 let lastIndex=latest?Number(latest.dayIndex):NaN;
 if(latest&&(!Number.isInteger(lastIndex)||lastIndex<0||lastIndex>=p.days.length)){
  lastIndex=p.days.findIndex(d=>d.name===latest.dayName);
 }
 const next=latest&&Number.isInteger(lastIndex)&&lastIndex>=0?(lastIndex+1)%p.days.length:0;
 if(state.next[programId]===next)return false;
 state.next[programId]=next;
 return true;
}
function recalculateAllNextWorkouts(){
 let changed=false;
 for(const p of PROGRAMS)if(recalculateNextWorkout(p.id))changed=true;
 return changed;
}
function renderUpcoming(){
 if(recalculateAllNextWorkouts())save();
 const p=program(),i=(state.next[p.id]||0)%p.days.length,d=p.days[i];
 const warmups=warmupExercises(d);
 const sets=d.ex.reduce((total,exercise)=>{
  const count=Number(exercise[1]);return total+(Number.isFinite(count)&&count>0?count:0);
 },0);
 const knownFocus={ 'Lower A':'Quads · Hamstrings · Calves · Core','Lower B':'Glutes · Hamstrings · Calves · Core','Upper A':'Chest · Back · Arms','Upper B':'Back · Chest · Arms','Legs':'Quads · Hamstrings · Glutes','Chest & Biceps':'Chest · Biceps','Back & Triceps':'Back · Triceps','Shoulders':'Shoulders · Rear delts','Mobility & Abs':'Mobility · Core','Abs, Core & Mobility':'Mobility · Core' };
 const focus=Array.isArray(d.focus)?d.focus.join(' · '):typeof d.focus==='string'?d.focus:knownFocus[d.name]||'';
 $('homeDay').textContent='Day '+(i+1)+' of '+p.days.length;
 $('homeExerciseCount').textContent=d.ex.length;
 $('homeSetCount').textContent=sets;
 $('homeSequence').innerHTML=p.days.map((_,index)=>'<span'+(index===i?' class="current"':'')+'></span>').join('');
 $('homeWarmup').hidden=warmups.length===0;
 $('homeWarmupSummary').textContent=warmups.length+' '+(warmups.length===1?'activity':'activities')+' before your main workout.';
 const previous=state.sessions.filter(session=>session.programId===p.id&&session.dayIndex===i&&Number.isFinite(Date.parse(session.endedAt)))
  .sort((a,b)=>Date.parse(b.endedAt)-Date.parse(a.endedAt))[0];
 $('homeLastCompletedRow').hidden=!previous;
 $('homeLastCompleted').textContent=previous?new Date(previous.endedAt).toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'short',day:'numeric'}):'';

 $('homeNext').textContent='Next: '+d.name;
 $('homeFocus').textContent=focus||'Strength training';
}
function exerciseWeightHistory(name){
 const matches=[];
 for(const session of state.sessions||[]){
  const ended=Date.parse(session.endedAt);
  if(!Number.isFinite(ended)||!Array.isArray(session.exercises))continue;
  for(const exercise of session.exercises){
   if(exercise?.group==='warmup'||exercise?.done===false||exercise?.name!==name)continue;
   const weight=Number(exercise.weight);
   if(exercise.weight===''||!Number.isFinite(weight)||weight<0)continue;
   matches.push({weight,ended});
  }
 }
 if(!matches.length)return null;
 matches.sort((a,b)=>b.ended-a.ended);
 return {last:matches[0].weight,max:Math.max(...matches.map(x=>x.weight))};
}
function weightHistoryHtml(name){
 const history=exerciseWeightHistory(name);
 if(!history)return '';
 return '<div class="exerciseHistory" data-history-name="'+esc(name)+'"><span>Last <strong>'+esc(history.last)+' lb</strong></span><span>Max <strong>'+esc(history.max)+' lb</strong></span></div>';
}
function refreshExerciseHistory(){
 if(!state.active)return;
 document.querySelectorAll('#exercises [data-history-name]').forEach(el=>{
  const history=exerciseWeightHistory(el.dataset.historyName);
  if(!history){el.hidden=true;return;}
  el.hidden=false;
  el.innerHTML='<span>Last <strong>'+esc(history.last)+' lb</strong></span><span>Max <strong>'+esc(history.max)+' lb</strong></span>';
 });
}
function renderExerciseCard(e,i,readOnly=false){
 const warm=e.group==='warmup';
 return `<article class="exercise ${!readOnly&&e.done?'done':''} ${warm?'warmupExercise':''}" data-exercise="${i}">
<div class="exerciseTop">${imageHtml(e.name)}<div class="${readOnly?'exercisePreviewLabel':'check'}">${readOnly?'':`<input type="checkbox" data-index="${i}" data-action="done" ${e.done?'checked':''}>`}<span><strong>${esc(e.name)}</strong><small>${warm?(readOnly?'Warm-up':'Warm-up · mark complete'):e.sets+' sets × '+esc(e.reps)}</small></span></div></div>
${warm?warmupGuidance(e.name):readOnly?`<small class="muted">Alternative: ${esc(e.alternative||"None")}</small>`:`<div class="fields"><button type="button" class="subtle" data-index="${i}" data-action="weightToggle">${e.weight!==''?'⚖ '+esc(e.weight)+' lb · Edit':'＋ Max weight'}</button>
<button type="button" class="subtle" data-index="${i}" data-action="swap">${e.substituted?'Use original':'Use alternative'}</button></div>
<div class="weightPanel" data-weight-panel="${i}" hidden><label>Max weight (lb, optional)<input type="number" min="0" step="0.5" inputmode="decimal" placeholder="—" data-index="${i}" data-action="weight" value="${esc(e.weight)}"></label></div>
${weightHistoryHtml(e.name)}
<small class="muted">Alternative: ${esc(e.substituted?e.originalName||'Original exercise':e.alternative)}</small>`}
</article>`;
}
function renderActive(){
const s=state.active,completed=s.exercises.filter(e=>e.done).length;
$('activeTitle').textContent=s.dayName;
$('activeMeta').textContent=s.programName+' · Started '+date(s.startedAt);
$('progress').textContent=completed+' of '+s.exercises.length+' completed';
$('bar').style.width=(100*completed/s.exercises.length)+'%';
$('stickyBar').style.width=(100*completed/s.exercises.length)+'%';
$('stickyText').textContent=s.dayName+' · '+completed+'/'+s.exercises.length;
$('stickyProgram').textContent=s.programName;
updateWorkoutElapsed();
const exercises=s.exercises||[];
const renderOne=(e,i)=>renderExerciseCard(e,i);
const warmList=exercises.map((e,i)=>({e,i})).filter(x=>x.e.group==='warmup');
const mainList=exercises.map((e,i)=>({e,i})).filter(x=>x.e.group!=='warmup');
const legacyWarmups=!warmList.length&&s.warmup?String(s.warmup).split(/\s*[·•\n]\s*/).map(x=>x.trim()).filter(Boolean):[];
const warmHtml=warmList.map(({e,i})=>renderOne(e,i)).join('')+(legacyWarmups.length?'<ul class="legacyWarmupList">'+legacyWarmups.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'');
$('exercises').innerHTML=(warmHtml?'<section class="workoutExerciseGroup"><h3 class="exerciseGroupTitle">Warm-up</h3>'+warmHtml+'</section>':'')+
'<section class="workoutExerciseGroup"><h3 class="exerciseGroupTitle">Workout</h3>'+mainList.map(({e,i})=>renderOne(e,i)).join('')+'</section>';
$('finish').disabled=false;
}
function renderHistory(){
const rows=state.sessions.slice().reverse();
$('historyList').innerHTML=rows.length?rows.map(s=>{
const done=s.exercises.filter(e=>e.done).length;
return `<article class="historyItem"><div><strong>${esc(s.dayName)}</strong><small>${esc(s.programName)} · ${date(s.startedAt)}</small><small>${done}/${s.exercises.length} exercises · ${Math.max(1,Math.round((new Date(s.endedAt)-new Date(s.startedAt))/60000))} min</small></div><div class="historyActions"><button class="subtle" data-history="${esc(s.id)}">Details</button><button class="historyDelete" type="button" data-delete-history="${esc(s.id)}" aria-label="Delete ${esc(s.dayName)} workout">Delete</button></div></article>`;
}).join(''):'<p class="muted">No completed workouts yet.</p>';
}
function startWorkout(){
$('workoutSuccess').hidden=true;
const p=program(),idx=(state.next[p.id]||0)%p.days.length,d=p.days[idx];
state.active={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),programId:p.id,programVersion:p.version||1,programName:p.name,dayIndex:idx,dayName:d.name,warmup:d.warmup,startedAt:now(),exercises:[...warmupExercises(d).map((e,i)=>exerciseSeed(e,i,'warmup')),...d.ex.map((e,i)=>exerciseSeed(e,i+warmupExercises(d).length,'main'))]};
save();render();showSection('active');window.WorkoutCloud?.enablePushReminders?.();scheduleWorkoutReminder();
}
$('exercises').onchange=e=>{
const el=e.target,i=Number(el.dataset.index),s=state.active;if(!s||!Number.isInteger(i)||!s.exercises[i])return;
if(el.dataset.action==='done')s.exercises[i].done=el.checked;
if(el.dataset.action==='weight'){const value=el.value.trim();if(value!==''&&(!Number.isFinite(Number(value))||Number(value)<0)){alert('Enter a valid nonnegative weight.');return;}s.exercises[i].weight=value;}
save();
if(el.dataset.action==='done'){
 const card=el.closest('.exercise');card.classList.toggle('done',el.checked);
 updateProgress();
}
}; 
function updateWorkoutElapsed(){
 const el=$('workoutElapsed'),s=state.active;
 if(!el||!s)return;
 const start=Date.parse(s.startedAt);
 const seconds=Number.isFinite(start)?Math.max(0,Math.floor((Date.now()-start)/1000)):0;
 const hours=Math.floor(seconds/3600),minutes=Math.floor(seconds%3600/60),remaining=seconds%60;
 const pad=n=>String(n).padStart(2,'0');
 el.textContent=hours?hours+':'+pad(minutes)+':'+pad(remaining):pad(minutes)+':'+pad(remaining);
}
const WORKOUT_REMINDER_MS=60*60*1000;
let workoutReminderTimer=null;
function workoutReminderKey(id){return 'workout_reminder_sent_'+id;}
function canNotify(){return 'Notification' in window&&Notification.permission==='granted';}
async function requestWorkoutNotifications(){
 if(!('Notification' in window)||Notification.permission!=='default')return;
 try{await Notification.requestPermission();}catch{}
}
function sendWorkoutReminder(){
 const s=state.active;if(!s)return;
 try{if(localStorage.getItem('workout_server_push_v1')==='1')return;}catch{}
 const start=Date.parse(s.startedAt);
 if(!Number.isFinite(start)||Date.now()-start<WORKOUT_REMINDER_MS)return;
 const key=workoutReminderKey(s.id);
 try{if(localStorage.getItem(key))return;}catch{}
 const title='Workout still in progress';
 const body=s.dayName+' has been open for more than 1 hour. Finish it when you’re done.';
 if(canNotify()){
  try{
   if(navigator.serviceWorker?.controller){
    navigator.serviceWorker.controller.postMessage({type:'WORKOUT_REMINDER',title,body,tag:'workout-reminder-'+s.id});
   }else new Notification(title,{body,tag:'workout-reminder-'+s.id});
  }catch{}
 }
 try{localStorage.setItem(key,now());}catch{}
}
function scheduleWorkoutReminder(){
 clearTimeout(workoutReminderTimer);workoutReminderTimer=null;
 const s=state.active;if(!s)return;
 const start=Date.parse(s.startedAt);if(!Number.isFinite(start))return;
 const remaining=Math.max(0,WORKOUT_REMINDER_MS-(Date.now()-start));
 workoutReminderTimer=setTimeout(sendWorkoutReminder,remaining);
 if(remaining===0)sendWorkoutReminder();
}
setInterval(()=>{updateWorkoutElapsed();if(state.active)sendWorkoutReminder();},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateWorkoutElapsed();sendWorkoutReminder();scheduleWorkoutReminder();}});
function updateProgress(){
 const s=state.active;if(!s)return;
 const completed=s.exercises.filter(e=>e.done).length;
 $('progress').textContent=completed+' of '+s.exercises.length+' completed';
 $('bar').style.width=(100*completed/s.exercises.length)+'%';
 $('stickyBar').style.width=(100*completed/s.exercises.length)+'%';
 $('stickyText').textContent=s.dayName+' · '+completed+'/'+s.exercises.length;
}
$('exercises').oninput=e=>{
const el=e.target;if(el.dataset.action!=='weight'||!state.active)return;
const ex=state.active.exercises[Number(el.dataset.index)];if(!ex)return;
if(el.value===''||(Number.isFinite(Number(el.value))&&Number(el.value)>=0)){ex.weight=el.value;save();}
};
$('exercises').onclick=e=>{
const b=e.target.closest('button[data-action]');if(!b||!state.active)return;
if(b.dataset.action==='weightToggle'){
 const index=Number(b.dataset.index),ex=state.active.exercises[index];
 window.WorkoutUI.editWeight({name:ex.name,value:ex.weight,onInput:value=>{
  if(!state.active||state.active.exercises[index]!==ex)return;
  ex.weight=value;save();
  const input=$('exercises').querySelector('[data-index="'+index+'"][data-action="weight"]');
  if(input)input.value=value;
  b.textContent=value!==''?'⚖ '+value+' lb · Edit':'＋ Max weight';
 }});return;
}
if(b.dataset.action!=='swap')return;
const ex=state.active.exercises[Number(b.dataset.index)];
window.WorkoutUI.chooseAlternative({name:ex.name,alternative:ex.substituted?'Use original: '+ex.originalName:'Use alternative: '+ex.alternative,onSelect:()=>{
if(!ex.substituted){ex.originalName=ex.name;ex.name=ex.alternative;ex.substituted=true;}
else{ex.name=ex.originalName;ex.substituted=false;}
save();
const card=b.closest('.exercise');
const picture=card.querySelector('.exerciseImage');
const pictureImg=picture.querySelector('img');
const newSrc=photoUrl(ex.name);
picture.dataset.imageName=ex.name;
picture.setAttribute('aria-label','Expand '+ex.name+' image');
if(pictureImg){
 if(newSrc){if(pictureImg.getAttribute('src')!==newSrc)pictureImg.src=newSrc;pictureImg.alt=ex.name+' exercise';pictureImg.hidden=false;const fallback=picture.querySelector('.imageFallback');if(fallback)fallback.hidden=true;}
 else{pictureImg.hidden=true;const fallback=picture.querySelector('.imageFallback');if(fallback){fallback.hidden=false;fallback.textContent='Image unavailable';}}
}else if(newSrc){picture.innerHTML='<img loading="lazy" src="'+newSrc+'" alt="'+esc(ex.name)+' exercise" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="imageFallback" hidden>Image unavailable</span>';}
card.querySelector('.check strong').textContent=ex.name;
card.querySelector('[data-action="swap"]').textContent=ex.substituted?'Use original':'Use alternative';
card.querySelector('small.muted').textContent='Alternative: '+(ex.substituted?(ex.originalName||'Original exercise'):ex.alternative);
}});
};
$('finish').onclick=async()=>{
const s=state.active;if(!s)return;
const done=s.exercises.filter(e=>e.done).length;
if(done<s.exercises.length&&!await ask(done===0?'No exercises are checked. Finish this workout anyway?':'Only '+done+' of '+s.exercises.length+' exercises are checked. Finish anyway?','Finish workout?'))return;
if(state.active!==s)return;
s.endedAt=now();state.sessions.push(s);state.next[s.programId]=(s.dayIndex+1)%(PROGRAMS.find(p=>p.id===s.programId)?.days.length||s.dayIndex+1);state.active=null;clearTimeout(workoutReminderTimer);workoutReminderTimer=null;
save();render();
$('workoutSuccessText').textContent=s.dayName+' saved · '+done+' of '+s.exercises.length+' activities completed.';
$('workoutSuccess').hidden=false;
showSection('home');
};
$('discard').onclick=async()=>{if(!state.active||!await ask('Discard this in-progress workout? This cannot be undone.','Discard workout?'))return;state.active=null;clearTimeout(workoutReminderTimer);workoutReminderTimer=null;save();render();showSection('home');};
$('historyList').onclick=async e=>{
const deleteButton=e.target.closest('[data-delete-history]');
if(deleteButton){
 const id=deleteButton.dataset.deleteHistory;
 const session=state.sessions.find(x=>x.id===id);
 if(!session||!await ask('Delete '+session.dayName+' from '+date(session.startedAt)+'? This permanently removes the session from History, Progress, and cloud backup.','Delete workout?'))return;
 // Record the deletion before changing the history so offline/cloud reconciliation cannot restore it.
 const key='workout_pending_session_deletions_v1';
 let pending=[];try{pending=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
 if(!Array.isArray(pending))pending=[];
 if(!pending.includes(id))pending.push(id);
 try{localStorage.setItem(key,JSON.stringify(pending))}catch{alert('Unable to save deletion request. Nothing was deleted.');return;}
 state.sessions=state.sessions.filter(x=>x.id!==id);
 recalculateAllNextWorkouts();
 save();render();
 window.dispatchEvent(new Event('workout-session-delete-pending'));
 return;
}
const b=e.target.closest('[data-history]');if(!b)return;
const s=state.sessions.find(x=>x.id===b.dataset.history);if(!s)return;
$('detailsTitle').textContent=s.dayName+' · '+date(s.startedAt);
$('detailsBody').innerHTML='<p class="muted">Started: '+date(s.startedAt)+'<br>Finished: '+date(s.endedAt)+'</p>'+s.exercises.map(x=>'<p>'+ (x.done?'✓ ':'○ ')+esc(x.name)+' · '+x.sets+' × '+esc(x.reps)+(x.weight!==''?' · '+esc(x.weight)+' lb':'')+'</p>').join('');
window.WorkoutUI.openSheet('details');
};
$('closeDetails').onclick=()=>window.WorkoutUI.closeSheet('details');
$('export').onclick=()=>{
const blob=new Blob([JSON.stringify({exportedAt:now(),version:1,...state},null,2)],{type:'application/json'});
const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='workout-history-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
window.addEventListener('workout-cloud-merged',()=>{try{const incoming=JSON.parse(localStorage.getItem(KEY));if(incoming&&Array.isArray(incoming.sessions)){state=incoming;if(recalculateAllNextWorkouts())save();if(state.active){renderHistory();refreshExerciseHistory();sendWorkoutReminder();scheduleWorkoutReminder();if(window.renderWorkoutProgress)window.renderWorkoutProgress(state.sessions);}else{render();}renderProgramGrid();}}catch{}});
$('navHistory').onclick=()=>showSection('historySection');
$('homeHistory').onclick=()=>showSection('historySection');
$('homePrograms').onclick=()=>{renderProgramGrid();showSection('programSection');};
$('homeProgress').onclick=()=>{if(window.renderWorkoutProgress)window.renderWorkoutProgress(state.sessions);showSection('progressSection');};

$('historyBack').onclick=()=>showSection('home');
$('backPrograms').onclick=()=>{renderProgramGrid();showSection('programSection');};
$('programHome').onclick=()=>showSection('home');
$('dayBack').onclick=()=>{showSection('programDaysSection');};
let browsedProgram=null;
function renderProgramGrid(){
 $('programGrid').innerHTML=PROGRAMS.map(p=>'<button type="button" class="programTile" data-program="'+p.id+'"><span class="programTileIcon">▤</span><strong>'+esc(p.name)+'</strong><small>'+p.days.length+' training days</small>'+(p.id===state.programId?'<span class="selectedPill">Active program</span>':'')+'</button>').join('');
}
function renderProgramDays(p){
 browsedProgram=p;
 $('programSettings').open=false;
 $('programDaysTitle').textContent=p.name;
 $('programDaysList').innerHTML=p.days.map((d,i)=>'<button type="button" class="dayTile" data-day="'+i+'"><span><small>DAY '+(i+1)+'</small><strong>'+esc(d.name)+'</strong><small>'+d.ex.length+' exercises</small></span><span aria-hidden="true">›</span></button>').join('');
 $('selectProgram').textContent=p.id===state.programId?'Active program ✓':'Set as active program';
 $('selectProgram').disabled=p.id===state.programId||!!state.active||!!p.archived;
 $('programLock').hidden=!state.active;
 $('archiveProgram').textContent=p.archived?'Restore archived program':'Archive program';
 $('archiveProgram').disabled=!!state.active||p.id===state.programId;
}
$('programGrid').onclick=e=>{
 const b=e.target.closest('[data-program]');if(!b)return;
 const p=PROGRAMS.find(p=>p.id===b.dataset.program);if(!p)return;
 renderProgramDays(p);showSection('programDaysSection');
};
$('programDaysList').onclick=e=>{
 const b=e.target.closest('[data-day]');if(!b||!browsedProgram)return;
 const i=Number(b.dataset.day),d=browsedProgram.days[i];if(!d)return;
 $('dayTitle').textContent=d.name;
 $('dayMeta').textContent=browsedProgram.name+' · Day '+(i+1)+' of '+browsedProgram.days.length;
 $('dayWarmup').innerHTML=warmupExercises(d).map((ex,i)=>renderExerciseCard(exerciseSeed(ex,i,'warmup'),i,true)).join('');
 $('dayExercises').innerHTML=d.ex.map((ex,i)=>renderExerciseCard(exerciseSeed(ex,i,'main'),i,true)).join('');
 showSection('daySection');
};
$('selectProgram').onclick=()=>{
 if(!browsedProgram||state.active)return;
 state.programId=browsedProgram.id;if(!(state.programId in state.next))state.next[state.programId]=0;save();render();renderProgramDays(browsedProgram);renderProgramGrid();showSection('programDaysSection');
};

$('archiveProgram').onclick=async()=>{
 if(!browsedProgram||state.active||browsedProgram.id===state.programId)return;
 const newValue=!browsedProgram.archived;
 if(newValue&&!await ask('Archive '+browsedProgram.name+'? You can restore it later.','Archive program?'))return;
 browsedProgram.archived=newValue;
 localStorage.setItem(PROGRAM_CACHE,JSON.stringify(PROGRAMS));
 window.dispatchEvent(new CustomEvent('workout-program-archive',{detail:{id:browsedProgram.id,archived:newValue}}));
 $('programSettings').open=false;renderProgramGrid();showSection('programSection');
};
window.addEventListener('workout-programs-updated',()=>{
 try{const cached=JSON.parse(localStorage.getItem(PROGRAM_CACHE)||'null');if(!Array.isArray(cached)||!cached.length)return;
 PROGRAMS=normalizeProgramDayNames(cached.filter(p=>p&&p.id&&Array.isArray(p.days)&&p.days.length));
 if(!PROGRAMS.length)PROGRAMS=DEFAULT_PROGRAMS;
 if(!PROGRAMS.some(p=>p.id===state.programId)){state.programId=PROGRAMS[0].id;save()}
 // Refresh program browsing even while a workout is active. Active workouts retain their snapshot.
 render();renderProgramGrid();
 if(browsedProgram){
  const refreshed=PROGRAMS.find(p=>p.id===browsedProgram.id);
  if(refreshed){
   renderProgramDays(refreshed);
   // Refresh the currently viewed exercise details without changing the selected day.
   const currentDay=$('dayMeta').textContent.match(/Day (\d+) of/);
   if(currentDay){
    const index=Number(currentDay[1])-1,d=refreshed.days[index];
    if(d){
     $('dayTitle').textContent=d.name;
     $('dayMeta').textContent=refreshed.name+' · Day '+(index+1)+' of '+refreshed.days.length;
     $('dayWarmup').innerHTML='<ul class="warmupList">'+warmupExercises(d).map(ex=>'<li>'+esc(ex[0])+'</li>').join('')+'</ul>';
     $('dayExercises').innerHTML=d.ex.map((ex,i)=>renderExerciseCard(exerciseSeed(ex,i,'main'),i,true)).join('');
    }
   }
  }
 }
 }catch(e){console.warn('Unable to refresh cloud programs',e)}
});

$('backProgress').onclick=()=>showSection('home');
$('today').onclick=startWorkout;
function showSection(id){
 if(id==='upcoming')id='home';
 if(state.active && id==='home')id='active';
 $('stickyProgress').hidden=!state.active;
 window.WorkoutUI.navigate(id);
}
window.addEventListener('workout-tab',event=>{
 if(event.detail==='programs')renderProgramGrid();
 if(event.detail==='progress'&&window.renderWorkoutProgress)window.renderWorkoutProgress(state.sessions);
 if(event.detail==='today')showSection('home');
 else window.WorkoutUI.selectTab(event.detail);
});
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-image-name]');if(!b)return;
 const name=b.dataset.imageName,src=photoUrl(name);
 $('imageTitle').textContent=name;
 $('imageLarge').hidden=!src;
 $('imageLarge').src=src||'';
 $('imageMissing').hidden=!!src;
 window.WorkoutUI.openSheet('imageDialog');
});
$('closeImage').onclick=()=>window.WorkoutUI.closeSheet('imageDialog');
$('imageLarge').onerror=()=>{$('imageLarge').hidden=true;$('imageMissing').hidden=false;};


if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
render();
showSection(state.active?'active':'home');
scheduleWorkoutReminder();
sendWorkoutReminder();
})();
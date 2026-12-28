const clinical=[
 [
  "Prevalence survey",
  "A district wants the proportion of adults with chronic pain. Without prior data, which prevalence gives the largest required sample?",
  "50%",
  "10%",
  "90%",
  "Use fifty percent. The variance of a binary outcome is the proportion times its complement. It peaks at one quarter when the two outcomes are equally likely.",
  "1.96² × 0.25 ÷ 0.05²",
  "For a large population, how many responses give a five percentage point margin at ninety five percent confidence under simple random sampling?",
  "385",
  "193",
  "96",
  "Square one point nine six, multiply by one quarter and divide by the squared margin of zero point zero five. Round up from three hundred eighty four point one six. Invite more people if some will decline."
 ],
 [
  "Estimating a mean",
  "A therapist wants average grip strength in kilograms. What prior estimate describes individual variation for planning?",
  "Standard deviation",
  "Prevalence",
  "Odds ratio",
  "Use the standard deviation from a comparable group. A larger spread increases uncertainty about the mean. State the margin in kilograms, the same units as grip strength.",
  "(1.96 × 10 ÷ 2)²",
  "With a standard deviation of ten kilograms and a two kilogram margin, how many people are needed for a normal approximation at ninety five percent confidence?",
  "97",
  "49",
  "25",
  "Multiply ten by one point nine six and divide by two. Squaring gives ninety six point zero four, so plan for ninety seven people. Check the precision assumption if the pilot was small."
 ],
 [
  "Independent means",
  "A trial compares walking scores between different patients in two exercise programs. Which design matches this endpoint?",
  "Independent means",
  "Paired change",
  "Single prevalence",
  "Each patient contributes one score to one group. The difference between two independent means carries uncertainty from both groups. Choose a clinically important difference before planning.",
  "2 × (1.96 + 0.842)² × (10 ÷ 5)²",
  "With equal groups, a common standard deviation of ten, and a target difference of five, what total gives eighty percent power at five percent two sided significance?",
  "126",
  "63",
  "32",
  "Double the squared sum of the critical values and multiply by the squared ratio of spread to difference. Round up to sixty three per group. Two groups require one hundred twenty six completers."
 ],
 [
  "Two proportions",
  "In a stroke trial, recovery at day ninety is recorded as yes or no. Which comparison fits two independent arms?",
  "Two proportions",
  "Two continuous means",
  "Paired differences",
  "Use a recovery proportion for each arm. Keep the assessment time and recovery definition identical. The calculation needs both risks because each determines its own variance.",
  "60% − 40% = 20 percentage points",
  "If expected recovery rises from forty to sixty percent, what absolute difference should drive the calculation?",
  "0.20",
  "0.50",
  "1.50",
  "Subtract the control risk from the treatment risk. The absolute improvement is twenty percentage points. Fifty percent is the relative increase. Confusing those quantities can seriously understate recruitment."
 ],
 [
  "Paired measurements",
  "A clinic measures pain before and after therapy in the same patients. Which spread enters the paired calculation?",
  "SD of individual changes",
  "Baseline SD alone",
  "Follow-up SD alone",
  "Subtract each baseline score from its own follow up score. The spread of those differences reflects the correlation between measurements. Treating visits as independent ignores this pairing.",
  "(1.96 + 0.842)² × (6 ÷ 3)²",
  "The change score has a standard deviation of six and the target change is three. At eighty percent power and five percent two sided significance, how many complete pairs are needed by normal approximation?",
  "32",
  "64",
  "16",
  "Multiply the squared critical value sum by four. Round up to thirty two complete pairs. That means thirty two people with both visits. Allow separately for missed follow up."
 ],
 [
  "Pearson correlation",
  "A researcher studies a linear association between strength and gait speed. How should each participant contribute?",
  "One paired set of values",
  "Strength or speed alone",
  "Two unrelated records",
  "Measure both variables in each person. For a test against zero correlation, the Fisher transformation stabilizes the variance. Check the scatterplot for outliers and nonlinear patterns.",
  "3 + (2.802 ÷ 0.3095)²",
  "At eighty percent power and five percent two sided significance, roughly how many complete observations are needed to detect a correlation of point three?",
  "85",
  "30",
  "300",
  "The Fisher transform of point three is about point three one. Divide the sum of the critical values by that result, square and add three. Round up to eighty five people. Association alone cannot establish causation."
 ],
 [
  "Diagnostic accuracy",
  "A clinic validates a screening test against a reference standard. Which patients determine precision for sensitivity?",
  "Patients with disease",
  "Patients without disease",
  "Only screen-positive patients",
  "Sensitivity is the proportion with a positive screen among those with disease according to the reference standard. Specificity uses the disease free group. Verify both groups to avoid verification bias.",
  "100 ÷ 0.20 = 500",
  "If one hundred confirmed cases are needed and prevalence is twenty percent, what total gives that count in expectation?",
  "500",
  "120",
  "80",
  "Divide one hundred by zero point two. Five hundred recruits give one hundred cases on average. Actual counts vary. Also calculate the total for specificity and use the larger target."
 ],
 [
  "Cluster randomized trial",
  "A rehabilitation program is assigned to whole clinics. Why might a patient level calculation be too small?",
  "Outcomes within clinics correlate",
  "Each patient is a separate clinic",
  "Allocation removes correlation",
  "Patients in one clinic share staff and routines. Positive correlation reduces independent information. For equal clinics, multiply the independent sample size by the design effect.",
  "1 + (20 − 1) × 0.05",
  "Each clinic recruits twenty patients and the intraclass correlation is point zero five. What is the design effect?",
  "1.95",
  "1.05",
  "2.95",
  "Subtract one from twenty, multiply by point zero five, then add one. The result is one point nine five. Round recruitment to whole clinics and check power with the actual number of clusters."
 ],
 [
  "Unmatched case-control",
  "Investigators select patients with falls and unrelated controls, then look back at sedative exposure. What baseline proportion is needed alongside the odds ratio?",
  "Exposure among controls",
  "Population fall incidence",
  "Treatment response",
  "Selection starts with outcome status. Use exposure among representative controls to predict exposure among cases. Directly estimating population risk from the selected case fraction would be misleading.",
  "2 × 0.20 ÷ (0.80 + 2 × 0.20)",
  "Twenty percent of controls used sedatives. With an exposure odds ratio of two, what case exposure proportion is expected?",
  "About 33%",
  "40%",
  "10%",
  "Control odds are one to four. Double those odds to one to two. One exposed person for every two unexposed means one third are exposed. Doubling the probability would give the wrong answer."
 ],
 [
  "One-way ANOVA",
  "Three independent exercise groups report continuous strength scores. Which global test asks whether any group mean differs?",
  "One-way ANOVA",
  "Paired t test",
  "Pearson correlation",
  "Use a one way analysis of variance. Its global test compares variation between groups against variation within them. A significant result alone cannot identify which groups differ.",
  "159 ÷ 3 = 53",
  "A balanced three arm trial needs one hundred fifty nine completers. How many belong in each arm?",
  "53",
  "159",
  "80",
  "Divide the total by three for fifty three per arm. Plan losses in each arm separately. If the primary goal is a particular pairwise comparison, check power and multiplicity for that comparison."
 ],
 [
  "Survival analysis",
  "A cardiac trial compares time to first readmission. Which count primarily determines power for a log rank test?",
  "Observed first readmissions",
  "All follow-up visits",
  "Patients without an event",
  "Plan the required number of events first. People who are censored contribute time at risk but do not supply an observed event. The usual calculation assumes proportional hazards and independent censoring.",
  "380 ÷ 0.40 = 950",
  "The trial needs three hundred eighty events. If forty percent of participants have an observed event by analysis, how many people should enter?",
  "950",
  "380",
  "152",
  "Divide the required events by the observed event fraction. Plan nine hundred fifty people, or four hundred seventy five per arm. Include losses only once and check whether accrual and follow up support that fraction."
 ],
 [
  "Survival non-inferiority",
  "A shorter cancer regimen may increase progression risk. With a hazard ratio margin of one point three, which confidence limit matters for short versus standard treatment?",
  "Upper limit",
  "Lower limit",
  "Interval midpoint",
  "Higher progression hazard means harm. To rule out unacceptable harm, the upper confidence limit must be below the justified margin. Plan events using the log distance between the expected ratio and the margin.",
  "Upper bound 1.24 < margin 1.30",
  "The interval runs from point nine to one point two four. What does this support against a prespecified margin of one point three?",
  "Non-inferiority only",
  "Superiority",
  "Neither conclusion",
  "The upper end is below one point three, so the interval meets the non inferiority criterion. It includes one, so superiority is unproven. Check historical evidence and assumptions before adopting the margin."
 ],
 [
  "Non-inferiority of means",
  "Home rehabilitation may reduce walking distance slightly. Higher scores are better. Which bound for home minus clinic must exceed minus twenty metres?",
  "Lower confidence bound",
  "Upper confidence bound",
  "Standard deviation",
  "A negative difference favors the clinic. The lower limit describes the largest plausible disadvantage at the chosen confidence level. Prespecify the tolerable deficit using clinical evidence.",
  "−5 − (−20) = 15 metres",
  "Home care is expected to score five metres lower. How far is that expected effect from the minus twenty metre boundary?",
  "15 metres",
  "25 metres",
  "5 metres",
  "Subtract the boundary from minus five. The distance is fifteen metres. This gap enters the squared denominator. Planning with twenty metres instead would assume equal means and underestimate the required size."
 ],
 [
  "Binary non-inferiority",
  "A short antibiotic course must preserve cure within eight percentage points of standard care. Which effect scale directly matches that margin?",
  "Absolute risk difference",
  "Odds ratio",
  "Hazard ratio",
  "Subtract the standard cure probability from the short course probability. The unacceptable boundary is minus eight percentage points. A ratio would need a separately justified margin.",
  "88 − 90 + 8 = 6 points",
  "Expected cure is eighty eight percent versus ninety percent. What gap remains above the unacceptable boundary?",
  "6 percentage points",
  "8 percentage points",
  "10 percentage points",
  "The expected difference is minus two points. Its distance from minus eight is six points. Enter zero point zero six in a proportion formula. Check the normal approximation with a score method when cure rates are high."
 ],
 [
  "Equivalence trials",
  "Two therapies are equivalent only within five function points in either direction. What must the confidence interval show?",
  "Entirely inside both limits",
  "Includes zero",
  "Crosses both limits",
  "Equivalence requires ruling out a clinically important difference in both directions. Two one sided tests address those boundaries. Failure to detect superiority can simply reflect low precision.",
  "−5 < −3 and 4 < 5",
  "Using two tests at five percent each, the ninety percent interval runs from minus three to four. Does it meet the five point equivalence criterion?",
  "Yes, both bounds are inside",
  "No, it includes zero",
  "No, it must be symmetric",
  "Both ends fall strictly within the prespecified limits. Including zero is compatible with equivalence. Planning at exactly equal means gives more optimistic power than planning near either boundary."
 ],
 [
  "Baseline-adjusted ANCOVA",
  "A randomized trial compares final grip strength while accounting for baseline grip. Which planning input describes how much baseline may improve precision?",
  "Baseline to follow-up correlation",
  "Treatment allocation ratio alone",
  "Number of therapists",
  "Analysis of covariance adjusts the follow up comparison for baseline. A predictive baseline can reduce residual variation. Estimate the correlation from comparable data and check the common slope assumption.",
  "1 − 0.60² = 0.64",
  "With correlation point six, what fraction of the unadjusted variance remains in the simple linear model?",
  "64%",
  "40%",
  "36%",
  "Square point six to get point three six explained. Subtract it from one to get point six four remaining. Multiply the unadjusted large sample target by this factor before rounding and checking degrees of freedom."
 ],
 [
  "Poisson incidence rates",
  "An asthma trial counts repeated attacks while observation times differ. What denominator makes rates comparable?",
  "Person-time observed",
  "Number with any attack",
  "Number of clinic sites",
  "Divide events by time at risk. A patient may contribute several attacks. An analysis of whether any attack occurred loses that information. Check whether repeated events show more variation than a Poisson model allows.",
  "18 ÷ 30 = 0.60 per person-year",
  "A group reports eighteen attacks over thirty person years. What is its incidence rate?",
  "0.60 per person-year",
  "1.67 per person-year",
  "18% of participants",
  "Divide eighteen by thirty. The result is six tenths of an attack per person year. This rate is not a probability. Plan with expected rates for both groups and realistic observation time."
 ],
 [
  "Simple random allocation",
  "A stroke trial enrolls patients before assigning exercise programs. Which rule gives each new participant an independent equal chance?",
  "Fresh random draw each time",
  "Alternate assignments",
  "Use date of birth",
  "Use a fresh uniform draw for each enrollee. Alternation and birth dates can be predicted. Keep future assignments concealed so recruiters cannot selectively enroll people according to the next treatment.",
  "1–50 → A       51–100 → B",
  "Numbers one through fifty assign usual care and fifty one through one hundred assign exercise. The next draw is seventy two after three exercise assignments. What happens?",
  "Assign exercise",
  "Force usual care",
  "Repeat until balanced",
  "Seventy two lies in the exercise range. Previous assignments do not change the rule. Short runs and uneven totals are possible. If close balance is needed, choose a restricted method in advance."
 ],
 [
  "Permuted blocks",
  "A small trial wants equal allocation after each set of four enrollments. Which method fits?",
  "Shuffle two A and two B per block",
  "Draw four independent coins",
  "Always alternate A and B",
  "A permuted block keeps the counts fixed and randomizes the order. A completed block of four contains two people in each arm. Independent coin flips cannot guarantee that balance.",
  "A → B → B → ?",
  "The first three positions in a known block of four are A, B, B. Which assignment completes the block?",
  "A",
  "B",
  "Either with equal probability",
  "Only one place in group A remains. This predictability is a risk if staff know the block size and previous assignments. Keep the sequence concealed and consider randomly varying the block size in real trials."
 ],
 [
  "Stratified blocks",
  "A stroke trial wants balance separately among mild and severe cases. Which sequence structure fits?",
  "Separate blocks per severity",
  "One shared block list",
  "Assign all severe cases to B",
  "Define severity before treatment assignment. Generate a separate randomized list for each stratum. One shared list can balance total numbers while leaving one arm with more severe cases.",
  "Mild 6 + 6     •     Severe 4 + 4",
  "Twelve mild cases and eight severe cases finish equal blocks of four within severity. How many severe cases enter each arm?",
  "4",
  "6",
  "10",
  "Two complete severe blocks each contribute two people to each arm. The mild group contributes six per arm independently. Avoid creating too many small strata because unfinished blocks can still leave imbalance."
 ],
 [
  "Random integer generator",
  "A clinic has eighty eligible records and wants a systematic sample of eight. What inclusive range should produce the random start?",
  "1 to 10",
  "1 to 8",
  "1 to 80",
  "Divide eighty by eight to obtain an interval of ten. Draw a uniform integer from one through ten. That gives every possible starting position an equal chance. Check the register for recurring patterns.",
  "7 → 17 → 27 → … → 77",
  "The random start is seven. Which record comes next and what does the draw determine?",
  "17, sample inclusion",
  "8, treatment assignment",
  "14, sample inclusion",
  "Add the interval of ten each time until you have eight records. This selects records for study. Assigning treatments to enrolled participants is a separate decision. Independent integer draws can repeat unless you explicitly sample without replacement."
 ]
]
function stopMedia(){
 document.querySelectorAll('video,audio').forEach(el=>el.pause())
}
function toolRoute(n){
 return n<17?'calculator/'+n:'randomization/'+(n===20?0:n-17)
}
function lessonClock(seconds){
 return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')
}
function watchLesson(key){
 const all=lessons.concat(clinical),id=Number.isInteger(+key)&&all[+key]?+key:0
 const n=id-4,topic=all[id],clip='films/'+id
 const [duration,chapters]=filmIndex[id]
 const labels=['Foundations','Study designs','Advanced designs','Randomization']
 const group=id<4?0:id<14?1:id<21?2:3
 const menu=[0,4,14,21].map((start,g)=>{
  const end=[4,14,21,25][g]
  return '<details '+(g===group?'open':'')+'><summary>'+labels[g]+' · '+(end-start)+'</summary>'+all.slice(start,end).map(([title],k)=>
   '<a '+(id===start+k?'class="current" aria-current="page"':'')+' href="#learn/'+(start+k)+'"><span>'+String(start+k+1).padStart(2,'0')+'　'+title+'</span><time>'+lessonClock(filmIndex[start+k][0])+'</time></a>').join('')+'</details>'
 }).join('')
 const transcript=chapters.map(([at,label,words],idx)=>'<section><button data-seek="'+idx+'">'+lessonClock(at)+'　'+label+'</button><p>'+words+'</p></section>').join('')
 page.innerHTML=`<div class="library"><section class="player"><small>LESSON ${id+1} OF 25　 /　 ${labels[group].toUpperCase()}　 /　 ${lessonClock(duration)}</small>
 <h2>${topic[0]}</h2>
 <video controls playsinline preload="metadata" aria-label="${topic[0]}" src="${clip}.mp4"><track kind="captions" srclang="en" label="English" src="${clip}.vtt"></video>
 <div class="chapterbox"><label>Jump to a chapter${select('chapter',chapters.map(([at,label])=>lessonClock(at)+'　'+label))}</label></div>
 <div class="controls"><a class="btn" href="#quiz/${n<0?'foundations':n}">Quiz this topic</a>
 ${n>=0?'<a href="#'+toolRoute(n)+'">'+(n<17?'Open calculator':'Try randomization')+'</a>':''}
 ${id<24?'<a href="#learn/'+(id+1)+'">Next lesson →</a>':''}</div>
 <details class="transcript"><summary>Research Dost · Interactive transcript</summary>${transcript}</details>
 <p>Research Dost uses a synthetic teaching voice. These simulated examples illustrate planning assumptions. Check the method with a statistician before recruitment. <a href="#sources">References</a></p></section>
 <label class="mobileList">Lesson library ${select('pickLesson',all.map(([t],i)=>(i+1)+' · '+t+' ('+lessonClock(filmIndex[i][0])+')'),id)}</label><section class="playlist panel"><h3>Lesson library</h3>${menu}</section></div>`
 const video=document.querySelector('video')
 video.onplay=()=>speech?.cancel()
 function jump(ch){
  video.currentTime=chapters[ch][0]
  video.scrollIntoView({block:'center'})
  video.play().catch(()=>{})
 }
 $('chapter').onchange=e=>jump(+e.target.value)
 page.querySelectorAll('[data-seek]').forEach(b=>b.onclick=()=>jump(+b.dataset.seek))
 video.ontimeupdate=()=>{
  const current=chapters.reduce((last,c,i)=>c[0]<=video.currentTime?i:last,0)
  if(document.activeElement!==$('chapter'))$('chapter').value=current
  page.querySelectorAll('[data-seek]').forEach((btn,i)=>btn.classList.toggle('now',i===current))
 }
 $('pickLesson').onchange=e=>location.hash='learn/'+e.target.value

}
const contextNotes=[
 'Plan a pain survey with 50% expected prevalence.',
 'Estimate mean grip strength in a single sample.',
 'Compare independent walking scores in two equally sized trial arms.',
 'Compare recovery at 90 days in independent groups.',
 'The same patients report pain at both visits.',
 'Test a Pearson correlation against zero in independent participants.',
 'Plan a diagnostic study by recruiting from the general clinic population.',
 'Clinics are randomized as whole groups.',
 'Compare exposure in unmatched cases and controls.',
 'Three independent groups will be compared by one-way ANOVA.',
 'Assume equal allocation in a time-to-first-readmission trial.',
 'Compare short versus standard cancer treatment using the progression hazard ratio. Higher is worse.',
 'The acceptable deficit is 20 metres. Higher walking distance is better.',
 'The acceptable loss in cure rate is 8 percentage points.',
 'Both positive and negative differences matter for equivalence.',
 'Adjust final grip strength for its baseline value.',
 'Count recurrent attacks over observed follow-up.',
 'Use independent random assignments for consecutive enrollees.',
 'Blocks contain equal numbers of A and B.',
 'Keep separate allocation lists within severity groups.',
 'Select 8 records systematically from an ordered list of 80.'
]
function quizLobby(key){
 stopMedia()
 const choices=['Quick round · 5','All clinical topics · 21','All clinical questions · 42','Randomization · 8','Foundations · 12',...clinical.map(([name])=>name+' · 2')]
 const index=key==='foundations'?4:clinical[+key]?5+Number(key):0
 page.innerHTML=`<section class="panel quiz"><small>54 QUESTIONS　 /　 10 POINTS EACH</small>
 <h2>Choose your round</h2>${select('round',choices,index)}
 <p id="roundInfo"></p><label><input type="checkbox" id="autoVoice" checked> Narrate questions and feedback with Research Dost</label>
 <p>Answer once per case. Review missed questions at the end. Scores are for self-assessment only.</p>
 <button id="begin">Start round →</button></section>`
 function info(){
  $('roundInfo').textContent=['Five different clinical topics, shuffled each time.','One question from each study design, allocation method and the integer generator.','Both questions from each of the 21 clinical lessons.','Practice three allocation methods and the integer generator.','Sampling, bias, precision and statistical power.'][+$('round').value]||'Two questions about this lesson. Apply the concept and check your reasoning.'
 }
 $('round').onchange=info;info()
 $('begin').onclick=()=>{
  const r=+$('round').value
  const pairs=clinical.map((row,n)=>[1,7].map((p,j)=>({
   context:j?contextNotes[n]:null,items:row.slice(p,p+5),lesson:n+4,audio:[n+'-'+(2*j),n+'-'+(2*j+1)]
  })))
  const basics=bank.map((items,n)=>({items,lesson:[0,1,1,1,3,2,2,3,3,1,11,10][n],audio:['f'+n+'-0','f'+n+'-1']}))
  const pool=r<2?shuffle(pairs).slice(0,r?21:5).map(pair=>shuffle(pair)[0]):r===2?pairs.flat():r===3?pairs.slice(17).flat():r===4?basics:pairs[r-5]
  runRound(pool,$('autoVoice').checked)
 }
}
function runRound(pool,voice){
 const deck=shuffle(pool),missed=[]
 let j=0,correct=0,streak=0,best=0
 function step(){
  stopMedia();speech?.cancel()
  if(j===deck.length){
   page.innerHTML=`<section class="panel quiz"><small>ROUND COMPLETE · BEST STREAK ${best}</small><h2>${10*correct} / ${10*j} points</h2>
   <p>${correct} of ${j} correct. ${missed.length?'Revisit these cases or try the missed questions again.':'Perfect round! All cases solved.'}</p>
   <button id="newRound">Choose another round</button>
   ${missed.length?'<button id="retry">Retry missed cases</button>':''}
   ${missed.map(c=>'<details><summary>'+c.items[0]+'</summary><b>'+c.items[1]+'</b><p>'+c.items[4]+'</p><a href="#learn/'+c.lesson+'">Review lesson →</a></details>').join('')}</section>`
   $('newRound').onclick=()=>quizLobby()
   if(missed.length)$('retry').onclick=()=>runRound(missed,voice)
   window.scrollTo(0,0);return
  }
  const card=deck[j],[q,a,b,c,why]=card.items
  page.innerHTML=`<section class="panel quiz"><small>CASE ${j+1} OF ${deck.length}　 /　 ${10*correct} POINTS　 /　 STREAK ${streak}</small>
  <progress max="${deck.length}" value="${j+1}"></progress>${card.context?'<p>'+card.context+'</p>':''}<h3>${q}</h3>
  <div class="controls"><audio controls preload="metadata" aria-label="Research Dost narration"></audio>
  <label><input id="autoVoice" type="checkbox" ${voice?'checked':''}> Auto narration</label></div>
  ${shuffle([a,b,c]).map(x=>'<button class="choice">'+x+'</button>').join('')}<div id="answer" aria-live="polite"></div></section>`
  const player=document.querySelector('audio')
  player.onplay=()=>speech?.cancel()
  function speak(part){
   player.src='media/'+card.audio[part]+'.mp3'
   if(voice){speech?.cancel();player.play().catch(()=>{})}
  }
  $('autoVoice').onchange=e=>{voice=e.target.checked;if(!voice)player.pause();else player.play().catch(()=>{})}
  speak(0)
  document.querySelectorAll('.quiz .choice').forEach(btn=>btn.onclick=()=>{
   const ok=btn.textContent===a
   if(ok){correct++;best=Math.max(best,++streak)}else{missed.push(card);streak=0;btn.classList.add('wrong')}
   document.querySelectorAll('.quiz .choice').forEach(el=>{el.disabled=true;if(el.textContent===a)el.classList.add('selected')})
   $('answer').innerHTML='<div class="result"><strong>'+(ok?'Correct · +10':'Correct answer — '+a)+'</strong><p>'+why+'</p></div><button id="next">'+(j+1===deck.length?'See results':'Next case →')+'</button>'
   speak(1)
   $('next').onclick=()=>{j++;step()}
   $('answer').scrollIntoView({block:'nearest'})
  })
  page.scrollIntoView({block:'start'})
 }
 step()
}

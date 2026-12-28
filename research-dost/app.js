const lessons=[["Population and sample", "All stroke survivors in a district are our target population. The clinic register is our sampling frame. Who is missing?", "People receiving care at home may never appear on the register. A larger clinic sample cannot repair that coverage bias.", "Draw a random subset from a complete list to estimate a district average. Record refusals to assess possible selection bias."], ["Choosing a sampling method", "Number twenty four patients. To select six systematically, divide twenty four by six. Our interval is four.", "Draw a random start from one through four. Starting at two gives two, six, ten, fourteen, eighteen and twenty two. Avoid repeating patterns in the list.", "For representation across wards, draw within every ward. That is stratification. Selecting whole wards instead gives a cluster sample."], ["Precision and sample size", "Suppose half of patients have pain. We want a margin of five percentage points at ninety five percent confidence.", "Square one point nine six. Multiply by one half twice, then divide by the squared margin, zero point zero zero two five. Round up to three hundred eighty five.", "Halving the margin quadruples the unrounded sample size. For expected losses divide by the fraction retained."], ["Power and clinical effect", "In a trial, random sampling determines who enters. Random allocation determines who gets each treatment.", "A five percent significance threshold limits false positives under the null. Eighty percent power means detecting the planned effect in about eight of ten repeated trials.", "With a standard deviation of ten and a meaningful difference of five, plan sixty three per arm using the normal approximation. Verify small samples with an exact power tool."]]
const $=id=>document.getElementById(id),names=['Home','Learn','Calculator','Practice','Quiz','Sources'],titles=['Sampling &<br><span>Sample Size</span>','Video lessons','Sample size calculator','Guided practice','Scenario quiz','References & limits'],desc=['Explore sampling methods, calculate sample sizes, and test your skills with real clinical scenarios.','Watch four short lessons on sampling and study planning.','Plan recruitment across 17 designs, including survival and non-inferiority trials.','Choose from 17 clinical cases, including advanced trials, and check your calculations.','Take on five shuffled research challenges and earn points.','Check the course sources and planning assumptions.'],icons=['M3 6Q10 3 16 8Q22 3 29 6V26Q22 23 16 28Q10 23 3 26ZM16 8V28','M6 3H26V29H6ZM10 8H22V13H10ZM11 18h1m4 0h1m4 0h1M11 23h1m4 0h1m4 0h1','M11 3H21M13 3V13L4 27Q4 29 7 29H25Q28 29 28 27L19 13V3M10 19H22M15 24h1','M8 4H24V12A8 8 0 0 1 8 12ZM8 7H3Q3 17 9 16M24 7H29Q29 17 23 16M16 20V27M10 28H22']
const select=(id,list,n=0)=>'<select aria-label="'+id+'" id="'+id+'">'+list.map((a,i)=>'<option '+(n==i?'selected':'')+' value="'+i+'">'+a+'</option>').join('')+'</select>'
names.push('Randomization')
titles.push('Randomization')
desc.push('Assign participants using random numbers, blocks or stratified blocks.')
icons.splice(2,0,'M3 7H8C16 7 16 25 24 25H29M25 21L29 25L25 29M3 25H8C16 25 16 7 24 7H29M25 3L29 7L25 11')
const order=[0,1,2,6,3,4]
let speech=window.speechSynthesis
function render(){
page.oninput=null
speech?.cancel()
let [route,k]=location.hash.slice(1).split('/'),i=Math.max(0,names.findIndex(n=>n.toLowerCase()==route))
links.innerHTML=order.map(j=>names[j]).map((n,j)=>'<a class="'+(i==order[j]?'active':'')+'" href="#'+n.toLowerCase()+'">'+n+'</a>').join('')
hero.className=i?'compact':''
intro.innerHTML='<small>'+(i?'SAMPLELAB　 /　 '+names[i].toUpperCase():'✦　RESEARCH METHODS')+'</small><h1>'+titles[i]+'</h1><p>'+desc[i]+'</p>'+(i?'':'<a class=btn href="#learn">▶　Start learning　 →</a>')
talk.textContent=i?'◖))　Guide me':'◖))　Meet Research Dost'
talk.onclick=()=>{let msg='Hi, I am Research Dost. '+[desc[0]+' Start with Learn, or select any activity below.', 'Choose any lesson and press play. Read the transcript below the video.', 'Choose your outcome first. Enter percentages as whole percentages. Check the formula before using the recruitment target.', 'Pick a case. Follow the sampling instructions and calculate the number to invite. You can switch cases at any time.', 'Choose one answer per case. Each correct decision earns twenty points.',desc[5],'Choose a method and generate assignments. Compare group totals and repeat to see how chance affects balance.'][i];if(!speech)return alert(msg);if(speech.speaking)return speech.cancel();document.querySelector('video')?.pause();speech.speak(new SpeechSynthesisUtterance(msg))}
page.innerHTML=''
if(!i)page.innerHTML='<div class=row><h2>Explore the lab</h2><p>Choose any activity to begin</p></div><div class=cards>'+icons.map((p,j)=>'<a class=card style="--c:'+['#07796a','#6652c7','#aa4263','#b95b16','#356abb'][j]+';--b:'+['#dcf6ed','#eee9ff','#fce6ef','#ffeedc','#e3efff'][j]+'" href="#'+names[order[j+1]].toLowerCase()+'"><b>→</b><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg><h3>'+titles[order[j+1]]+'</h3><p>'+desc[order[j+1]]+'</p></a>').join('')+'</div>'
else if(i==6)randomization(k)
else if(i==1){
let n=+k||0;if(!lessons[n])n=0
page.innerHTML='<div class=split><div class=panel><h2>Choose a lesson</h2>'+lessons.map(([name],j)=>'<a style="display:block;text-decoration:none" class="choice '+(n==j?'selected':'')+'" href="#learn/'+j+'">0'+(j+1)+'　'+name+'</a>').join('')+'<a href="#sources">Course modules 1–2 and clinical texts</a></div><div><video controls playsinline src="'+n+'.mp4"></video><details open><summary>Transcript · '+lessons[n][0]+'</summary>'+lessons[n].slice(1).map(s=>'<p>'+s+'</p>').join('')+'</details></div></div>'
}else if(i==2||i==3)lab(i==3,k)
else if(i==4)startQuiz()
else page.innerHTML='<div class=panel><h2>Reading list</h2><p>Course materials supplied by the instructor — Sampling Design Foundations and Methods (1), Minimum Sample Size Calculation by Design (2), Exam Question Bank and Worked Solutions (3), Instructor Teaching Guide (4), and the Sampling Design and Sample Size classroom deck. Cases are adaptations with simulated data.</p><ul><li>Mahajan’s Methods in Biostatistics, 8th ed., chapters 6 and 8. Sampling and sampling variability.</li><li>Portney & Watkins, Foundations of Clinical Research, chapter 8 and Appendix C. Recruitment and power.</li><li>Hicks, Research Methods for Clinical Therapists, chapter 3. Sampling and study design.</li><li><a href="https://doi.org/10.12688/f1000research.185853.2">Naqvi et al., F1000Research 2026, 15:1147, version 2</a>. Health professions education designs. Two reviews approved with reservations.</li><li>Cochran, Sampling Techniques, 3rd ed. • Fleiss, Levin & Paik, Statistical Methods for Rates and Proportions, 3rd ed. • Buderer, Acad Emerg Med 1996, 3:895–900 (diagnostic precision).</li></ul><h2>Before using an estimate</h2><p>All estimates are approximate. Use published data or a pilot to justify the inputs. Verify with a statistician before recruitment, especially for small samples, rare events, unequal clusters, multiple outcomes or repeated measures. For survival and non-inferiority, check the specific assumptions shown with each example. Use dedicated methods for complex survey and multivariable designs. Qualitative studies require an information and saturation plan. A larger sample cannot correct biased selection.</p><p>Use aggregate or fictional values only. Calculations run in the browser. Guide speech uses your device’s speech service.</p></div>'
if(i===2||i===3){
 const route=i===2?'calculator':'practice'
 page.insertAdjacentHTML('afterbegin','<details class="advancedMenu" '+(Number(k)>=10?'':'open')+'><summary>Advanced designs · 7 clinical examples</summary><div>'+advanced.map(([title],idx)=>'<a href="#'+route+'/'+(10+idx)+'">'+title+'</a>').join('')+'</div></details>')
}
if(i===5)page.insertAdjacentHTML("beforeend","<div class=panel><h2>Advanced designs</h2>"+reading(references.map((_,n)=>n))+"</div>")
window.scrollTo(0,0)
}
let designs=[
['Prevalence survey','Estimate pain prevalence using a register.','Expected prevalence %|50','Absolute margin ± percentage points|5','Population N (0 for large population)|0','Z²p(1−p)/d². For simple random sampling without replacement use n₀/(1+(n₀−1)/N).'],
['Single mean','Estimate average grip strength in kg.','Standard deviation|10','Margin ± kg|2','(Zσ/d)²'],
['Independent means · trial or cohort','Compare walking scores in two independent groups.','Common standard deviation|10','Meaningful difference|5','Group B per A (integer)|1','(1+1/k)(Z+B)²σ²/Δ² in A. Multiply by k for B.'],
['Binary outcomes · trial or cohort','Compare recovery rates under two treatments.','Recovery A %|40','Recovery B %|60','[Z√(2m(1−m))+B√(p₁q₁+p₂q₂)]²/(p₁−p₂)² per arm. m is average risk, q = 1−p.'],
['Paired measurements','Measure change in pain before and after therapy.','SD of within-person change|6','Meaningful change|3','[(Z+B)σchange/Δ]² complete pairs'],
['Pearson correlation','Test whether strength and gait speed are associated.','Absolute expected r|0.3','3 + [(Z+B)/atanh(r)]² for H₀: ρ = 0'],
['Diagnostic accuracy','Plan a screening test to estimate both sensitivity and specificity.','Sensitivity %|90','Specificity %|85','Disease prevalence %|20','Margin ± points|5','Take the larger of Z²Se(1−Se)/(d²P) and Z²Sp(1−Sp)/(d²(1−P)). P is prevalence. Expected case mix only.'],
['Cluster randomized trial','Compare mean mobility between two arms of randomized clinics.','Common SD|10','Meaningful difference|5','Recruits per clinic|20','Intraclass correlation|0.05','2(Z+B)²σ²/Δ² per arm × [1+(m−1)ICC]. Equal clinics, conservative full recruitment m. Round to whole clinics. Check degrees of freedom and clinic loss separately.'],
['Unmatched case-control','Compare prior exposure between cases and controls.','Exposure in controls %|20','Expected odds ratio|2','p₁ = OR × p₀/(1−p₀+OR × p₀). Apply the two independent proportions formula with equal groups.'],
['One-way ANOVA','Compare mean strength across multiple exercise programs.','Number of groups|3','Cohen f|0.25','Smallest balanced N meeting target power for a noncentral F test. λ = Nf², df = g−1 and N−g. Independent normal errors and equal variances.']
]
function anova(g,f,alpha,power){
for(let n=2;n<=20000;n++){
let N=n*g,a=g-1,b=N-g,F=jStat.centralF.inv(1-alpha,a,b),x=a*F/(a*F+b),l=N*f*f/2,w=Math.exp(-l),cdf=0
for(let j=0;j<l+12*Math.sqrt(l)+30;j++){cdf+=w*jStat.beta.cdf(x,a/2+j,b/2);w*=l/(j+1)}
if(1-cdf>=power)return n}
throw Error('Outside calculator range')}
function calc(i,v,z,power,loss,alpha){
let [a,b,c,d]=v,B=jStat.normal.inv(power,0,1),S=(z+B)**2,p=a/100,q=b/100,n,k=0,unit='participants'
if(v.some((x,j)=>!(x>0)&&!(i===0&&j===2&&x===0))||loss<0||loss>=100||!Number.isFinite(loss))throw Error('Use positive inputs and loss from 0 to under 100%.')
function check(ok){if(!ok)throw Error('Check proportions, ranges and group differences. Percentages must be between 0 and 100, exclusive.')}
if(i==0){check(p<1&&q<1&&Number.isInteger(c));n=z*z*p*(1-p)/q**2;if(c)n/=1+(n-1)/c}
if(i==1)n=(z*a/b)**2
if(i==2){check(Number.isInteger(c));k=c;n=(1+1/k)*S*(a/b)**2}
if(i==3||i==8){if(i==8)q=b*p/(1-p+b*p);check(p<1&&q<1&&Math.abs(p-q)>1e-12);let m=(p+q)/2;n=((z*Math.sqrt(2*m*(1-m))+B*Math.sqrt(p*(1-p)+q*(1-q)))/(p-q))**2;k=1}
if(i==4)n=S*(a/b)**2
if(i==5){check(a<1);n=3+S/Math.atanh(a)**2}
if(i==6){check(Math.max(a,b,c,d)<100);n=z*z*Math.max(p*(1-p)/(c/100),q*(1-q)/(1-c/100))/(d/100)**2}
if(i==7){check(Number.isInteger(c)&&d<1);n=2*S*(a/b)**2*(1+(c-1)*d);k=1}
if(i==9){check(Number.isInteger(a)&&a>=3&&a<=20&&b>=.02&&b<=2);n=anova(a,b,alpha,power);k=a-1}
let base=Math.ceil(n),r=Math.ceil(base/(1-loss/100)),extra=''
if(i==7){r=Math.ceil(r/c)*c;extra=r/c+' clinics per arm. '}
let total=r*(1+k);check(Number.isSafeInteger(total)&&total>0)
if(i==0&&c&&total>c)throw Error('Target exceeds the available population. Review precision or nonresponse assumptions.')
return [total, 'Z = '+z+', B = '+B.toFixed(3)+'. Base estimate '+n.toFixed(3)+(k?' per initial group':'')+' → '+base+'. Divide by '+(1-loss/100).toFixed(4)+' retained and round up. '+extra+(k?(i==9?r+' per group':r+' + '+r*k+' in the two groups'):r+' '+unit)+'.']}
function lab(practice,key){
let i=+key||0;if(!designs[i])i=0
if(i>=10)return advancedLab(practice,i)
let [name,scenario,...fields]=designs[i],eq=fields.pop(),test=![0,1,6].includes(i)
page.innerHTML='<div class=split><div class=panel><small>STUDY DESIGN</small>'+select('design',designs.map(d=>d[0]),i)+'<h3>'+scenario+'</h3>'+fields.map((f,j)=>{let [l,x]=f.split('|');return '<label>'+l+'<input type=number step=any id=v'+j+' value="'+x+'"></label>'}).join('')+'<label>Two-sided confidence (%)'+select('confidence',[90,95,99],1)+'</label>'+(test?'<label>Power (%)'+select('power',[80,90,95])+'</label>':'')+'<label>Expected loss (%)<input id=loss type=number value=0></label><button id=run>'+(practice?'Check my target':'Calculate sample size')+'</button></div><div class=panel><small>METHOD　 /　 MODULE 2</small><h3>'+name+'</h3><p>'+eq+'</p><p>Z is the confidence critical value. B is the power quantile. Convert percentages to fractions. Round up before adjusting for loss.</p>'+(practice?'<label>How many people should you recruit in total?<input type=number id=guess></label><button id=show>Reveal steps</button>':'')+'<div id=result class=result aria-live=polite></div><p>Planning estimate only. Normal approximations except ANOVA. Verify small counts, clustering and clinical assumptions. <a href="#sources">References</a></p></div></div><div id=simulation></div>'
$('design').onchange=e=>location.hash=(practice?'practice':'calculator')+'/'+e.target.value
function compute(reveal){
try{let v=fields.map((f,j)=>$('v'+j).valueAsNumber);
let h=+$('confidence').value,[total,steps]=calc(i,v,[1.645,1.96,2.576][h],test?[.8,.9,.95][$('power').value]:.8,$('loss').valueAsNumber,[.1,.05,.01][h])
if(practice&&!reveal&&$('guess').valueAsNumber!==total){result.textContent='Try again. Check the units, rounding and number of groups. Use Reveal steps for a walkthrough.';return}
result.innerHTML='<small>'+(practice&&!reveal?'CORRECT · ':'')+'TOTAL TO RECRUIT</small><h2>'+total.toLocaleString()+'</h2>'+steps
}catch(e){result.textContent=e.message}}
$('run').onclick=()=>compute(false)
page.oninput=()=>result.textContent='Recalculate after changes.'
if(practice){$('show').onclick=()=>compute(true);result.textContent='Use the values shown or change them to try another case.';draw(i==7?3:0)}else compute(true)
}
function shuffle(a){a=[...a];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
function draw(m){
let ids=Array.from({length:24},(_,i)=>i+1),rows=[0,1,2,3].map(j=>ids.slice(j*6,j*6+6)),rand=a=>shuffle(a)[0],s=rand([1,2,3,4]),target,rule,sets=[
['Simple random','Follow six randomly drawn IDs without replacement.',shuffle(ids).slice(0,6)],
['Systematic','Start at '+s+' and select every fourth patient. Check for periodicity.',ids.filter(x=>(x-s)%4==0)],
['Stratified','Select two random IDs in every clinic to ensure representation.',rows.flatMap(a=>shuffle(a).slice(0,2))],
['Cluster','Select everyone in one randomly chosen clinic.',rand(rows)],
['Multistage','Draw two clinics, then three people within each.',shuffle(rows).slice(0,2).flatMap(a=>shuffle(a).slice(0,3))],
['Consecutive','Take the first six eligible arrivals in ID order. Time of attendance may bias results.',ids.slice(0,6)],
['Convenience','Recruit the six available volunteers. Availability can bias the sample.',shuffle(ids).slice(0,6)],
['Quota','Fill two places per clinic with the first volunteers. Selection within clinics is nonrandom.',rows.flatMap(a=>a.slice(0,2))],
['Purposive','Select the four specialist informants flagged by the investigator for interviews.',shuffle(ids).slice(0,4)],
['Snowball','Trace the referral chain starting at one seed. Networks can exclude isolated people.',shuffle(ids).slice(0,5)],
['Two-phase','Screen all 24, then draw four from the positive screens for an interview.',shuffle(ids).slice(0,4)]]
let [name,msg,t]=sets[m];if(m==10){let positives=shuffle(ids).slice(0,8);msg+=" Positive IDs: "+positives.join(", ")+". Choose any four.";t=positives}
simulation.innerHTML='<div class=panel style="margin-top:20px"><h2>Sampling simulator</h2>'+select('method',sets.map(a=>a[0]),m)+'<p>Each row represents one clinic. This miniature sampling frame is independent of the recruitment calculation. Sampling selects people. Random allocation assigns treatments after enrollment.</p><strong>'+msg+'</strong><p>'+([1,3,5,7,10].includes(m)?(m==3?'Clinic '+Math.ceil(t[0]/6):''):'Field list for this round — '+t.join(' → '))+'</p><div class=dots>'+ids.map(x=>'<button aria-pressed=false>'+x+'</button>').join('')+'</div><button id=check>Check selection</button> <button id=again>New draw</button><div class=result id=feedback aria-live=polite>Select the IDs above.</div></div>'
$('method').onchange=e=>draw(+e.target.value)
document.querySelectorAll('.dots button').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.classList.toggle('hit')))
$('again').onclick=()=>draw(m)
$('check').onclick=()=>{let a=[...document.querySelectorAll('.hit')].map(b=>+b.textContent);feedback.textContent=a.length==(m==10?4:t.length)&&a.every(x=>t.includes(x))?'Correct! '+name+' selects '+a.length+' people here.':m==10?"Choose four positive IDs.":'Review your selection. '+t.filter(x=>!a.includes(x)).length+' missing, '+a.filter(x=>!t.includes(x)).length+' extra.'}
}
const bank=[
['A registry omits homebound patients. What improves coverage?','Include home-care lists','Double clinic recruitment','Randomize treatment','More clinic records cannot represent people missing from the frame.'],
['A ward selects every tenth name after a random start. Which method?','Systematic','Consecutive','Cluster','A fixed interval follows a random start.'],
['A survey draws names randomly within every age band. Which design?','Stratified','Quota','Cluster','Each stratum contributes random observations.'],
['A team selects whole schools by lottery. Which design?','Cluster','Purposive','Simple random pupils','The school is the sampling unit.'],
['A trial assigns consenting volunteers to therapy by lottery. What is random?','Treatment allocation','Population sampling','Response rate','Assignment does not make the volunteers representative.'],
['A survey halves its margin of error. What happens to unrounded n in a large population?','Quadruples','Doubles','Halves','Precision enters the denominator squared.'],
['A study needs 80 completers with 20% loss. How many invitations?','100','96','64','Divide 80 by 0.8.'],
['Pain is measured twice in the same patients. Which variability matters for mean change?','SD of differences','Baseline SD alone','Sample range','Pairing links the observations.'],
['A trial has 80% power for a specified benefit. What is β?','20%','5%','80%','Power equals one minus the false negative probability at that effect.'],
['Interviews spread by participant referrals. Which method?','Snowball','Stratified','Systematic','Referrals follow social networks.'],
['Ten people per clinic have ICC 0.1. What is the design effect?','1.9','1.1','10','Use 1 + (10 − 1) × 0.1.'],
['A diagnostic study needs 50 cases at 10% prevalence. Expected total?','500','55','100','Divide by disease prevalence. Actual case counts vary.']]
function startQuiz(){
let qs=shuffle(bank).slice(0,5),score=0,j=0
function step(){
if(j==5){page.innerHTML='<div class=panel><small>ROUND COMPLETE</small><h2>'+score+' / 100 · '+(score>=80?'Research explorer':'Field trainee')+'</h2><p>'+score/20+' of 5 correct. This practice score is for self-assessment only.</p><button id=retry>Play again</button></div>';$('retry').onclick=startQuiz;return}
let [q,a,b,c,why]=qs[j]
page.innerHTML='<div class=panel><small>CASE '+(j+1)+' OF 5　 •　 '+score+' POINTS</small><h2>'+q+'</h2>'+shuffle([a,b,c]).map(x=>'<button class=choice>'+x+'</button>').join('')+'<div id=answer aria-live=polite></div></div>'
document.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{let ok=btn.textContent==a;if(ok)score+=20;document.querySelectorAll('.choice').forEach(el=>{el.disabled=true;if(el.textContent==a)el.classList.add('selected')});answer.innerHTML='<div class=result><strong>'+(ok?'Correct! +20':'Answer — '+a)+'</strong> '+why+'</div><button id=next>'+(j==4?'View score':'Next case →')+'</button>';$('next').onclick=()=>{j++;step()}})
}step()}
designs.push(...advanced);window.onhashchange=render;render()

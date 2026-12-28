const references = [
 ['Schoenfeld DA. Sample-size formula for the proportional-hazards regression model. Biometrics, 1983;39:499–503.', 'https://doi.org/10.2307/2531021'],
 ['FDA. Non-Inferiority Clinical Trials to Establish Effectiveness, 2016. Margin selection and interpretation.', 'https://www.fda.gov/media/78504/download'],
 ['Chow, Shao, Wang & Lokhnygina. Sample Size Calculations in Clinical Research, 3rd ed. Normal approximations and trial designs.', 'https://doi.org/10.1201/9781315183084'],
 ['Schuirmann DJ. Two one-sided tests for assessing equivalence. J Pharmacokinet Biopharm, 1987;15:657–680.', 'https://doi.org/10.1007/BF01068419'],
 ['Borm, Fransen & Lemmens. A simple sample size formula for analysis of covariance in randomized clinical trials. J Clin Epidemiol, 2007;60:1234–1238.', 'https://doi.org/10.1016/j.jclinepi.2007.02.006'],
 ['For overdispersed counts — Sample size calculation for comparing two negative binomial rates. Statistics in Medicine. Alternative model only.', 'https://doi.org/10.1002/sim.5947']
]
function reading(ids){
 return '<ul>'+ids.map(i=>'<li><a href="'+references[i][1]+'">'+references[i][0]+'</a></li>').join('')+'</ul>'
}
const survivalNote='Assumes proportional hazards, independent censoring and equal allocation. Estimate the pooled event fraction by the analysis date from accrual, follow-up and censoring. Include losses there once. Check competing risks, delayed effects and calendar feasibility separately.'
const niNote='Justify the margin before enrollment using historical control evidence and clinical judgment. Assess assay sensitivity, constancy and both intention-to-treat and per-protocol analyses. A nonsignificant superiority test cannot establish non-inferiority.'
const advanced=[
 ['Survival analysis · log-rank','Compare time to first readmission after cardiac rehabilitation. A hazard ratio below 1 favors rehabilitation.',
 ['Expected hazard ratio|0.75','Pooled observed events (%)|40'],
 'D = 4(Z + B)² / ln(HR)². Divide D by the event fraction to plan enrollment.',survivalNote,[0]],
 ['Non-inferiority · survival','Can shorter cancer treatment preserve progression-free survival? The upper confidence bound for the experimental-to-control hazard ratio must be below M.',
 ['Expected hazard ratio|1','Upper HR margin M|1.3','Pooled observed events (%)|50'],
 'D = 4(Z + B)² / ln(M/HR)². The expected HR must be below M.',survivalNote+' '+niNote,[0,1,2]],
 ['Non-inferiority · means','Can home rehabilitation preserve walking distance? Higher is better. The lower confidence bound for home minus clinic must exceed −M.',
 ['Common SD (m)|50','Allowable deficit M (m)|20','Expected home minus clinic (m)|-5'],
 'n = 2σ²(Z + B)² / (M + Δ)² per arm. Δ is the signed expected difference.',niNote+' Assumes independent observations and common variance.',[1,2]],
 ['Non-inferiority · binary','Can a shorter antibiotic course preserve cure rates? The lower confidence bound for short minus standard must exceed −M.',
 ['Standard cure (%)|90','Short-course cure (%)|88','Margin M (percentage points)|8'],
 'n = (Z + B)² [p₀(1−p₀) + p₁(1−p₁)] / (M + p₁ − p₀)² per arm. Convert rates and margin to fractions.',niNote+' Unpooled Wald approximation. Verify with a score method such as Farrington–Manning, especially near 0 or 100%.',[1,2]],
 ['Equivalence · two one-sided tests','Compare two independent physiotherapy programs on a function scale. Assume equal true means. The entire confidence interval must fall inside ±M.',
 ['Common SD (points)|12','Symmetric margin M (points)|5'],
 'n = 2σ²(Z + B)² / M² per arm. For joint power at zero difference use B = Φ⁻¹((1 + power)/2).',
 'Known-variance normal approximation for symmetric bounds. Justify both margins. Nonzero expected differences require a different power calculation. This is not a regulatory bioequivalence calculation.',[2,3]],
 ['ANCOVA · baseline adjustment','Compare follow-up grip strength between randomized groups, adjusting for baseline strength.',
 ['Follow-up SD (kg)|10','Target difference (kg)|4','Baseline–follow-up correlation|0.6'],
 'n = 2σ²(1 − r²)(Z + B)² / Δ² per arm.',
 'Large-sample estimate with one baseline covariate, common linear slope and constant residual variance. Check the correlation in comparable data and allow for missing baseline measures and small-sample degrees of freedom.',[4]],
 ['Poisson · incidence rates','Compare exacerbations per person-year in two asthma treatment arms with equal observation time.',
 ['Control rate per person-year|1.2','Treatment rate per person-year|0.9','Observed years per completer|1'],
 'n = (Z + B)²(1/λ₀ + 1/λ₁) / [t × ln(λ₁/λ₀)²] per arm.',
 'Log rate-ratio Wald approximation using alternative variance. Assumes independent Poisson increments and constant rates. For overdispersion, correlated recurrences or variable exposure use a model-specific calculation. Count lost exposure only once.',[2,5]]
]
function advancedPlan(j,values,alpha,power,loss){
 const [a,b,c]=values, survival=j<2
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 check(values.every(Number.isFinite)&&Number.isFinite(loss),'Complete every numeric field.')
 check(loss>=0&&loss<100,'Loss must be at least 0 and below 100%.')
 check(a>0&&((j===5&&Math.abs(c)<1)||j!==5)&&b>0,'Use positive rates, margins and SDs. Correlation must be strictly between −1 and 1.')
 const Z=jStat.normal.inv(1-alpha,0,1),B=jStat.normal.inv(j===4?(1+power)/2:power,0,1),K=(Z+B)**2
 const f=x=>Number(x.toPrecision(6))
 let raw,detail
 if(survival){
  const margin=j===0?1:b
  check(j===0?a!==1:margin>1&&a<margin,'For superiority HR must differ from 1. For non-inferiority use M > 1 and HR < M.')
  const fraction=(j===0?b:c)/100
  check(fraction>0&&fraction<=1,'Event percentage must be above 0 and at most 100.')
  const gap=Math.log(margin/a)
  raw=4*K/gap**2
  detail='Log distance = ln('+margin+' / '+a+') = '+f(gap)+'. Events = 4 × '+f(K)+' / ('+f(gap)+')².'
 }else{
  let variance,gap
  if(j===2||j===4||j===5){
   variance=2*a*a*(j===5?1-c*c:1)
   gap=j===2?b+c:b
   detail=j===5?'Residual variance = '+a+'² × (1 − ('+c+')²) = '+f(variance/2)+'. ':j===2?'Distance above the boundary = '+b+' + ('+c+') = '+f(gap)+'. ':'At equal means the distance to either bound is '+b+'. '
  }else if(j===3){
   check(a<100&&b<100&&c>0&&c<100,'Cure rates and margin must be strictly between 0 and 100.')
   variance=(a*(100-a)+b*(100-b))/10000
   gap=(c+b-a)/100
   detail='Distance above the boundary = ('+c+' + '+b+' − '+a+') / 100 = '+f(gap)+'. '
  }else{
   check(c>0&&a!==b,'Use positive follow-up time and distinct incidence rates.')
   variance=(1/a+1/b)/c
   gap=Math.abs(Math.log(b/a))
   detail='Absolute log rate ratio = |ln('+b+' / '+a+')| = '+f(gap)+'. '
  }
  check(gap>0,'The expected outcome must lie strictly above the non-inferiority boundary.')
  raw=variance*K/gap**2
  detail+='Per arm = '+f(variance)+' × '+f(K)+' / '+f(gap)+'².'
 }
 const base=Math.ceil(raw),retained=survival?values.at(-1)/100:1-loss/100
 const arm=Math.ceil(base/(survival?2:1)/retained)
 check(Number.isSafeInteger(2*arm)&&arm>0,'These inputs are outside the calculator range.')
 return {base,total:2*arm,steps:[
 'Z = '+f(Z)+', B = '+f(B)+'. (Z + B)² = '+f(K)+'.',
 detail+' Round '+f(raw)+' up to '+base+(survival?' observed events.':' completers per arm.'),
 'For each arm, round '+base+' / '+(survival?'2 / ':'')+f(retained)+' up to '+arm+'. Recruit '+arm+' × 2 = '+2*arm+' people.'
 ]}
}
function advancedLab(practice,i){
 const j=i-10, [title,caseText,fields,formula,limits,ids]=advanced[j]
 const survival=j<2,one=j>=1&&j<=4
 const unit=survival?'Required events across both arms':'Completers per arm'
 const mode=practice?'practice':'calculator'
 const field=(id,label,v='')=>'<label>'+label+'<input id="'+id+'" type="number" step="any" value="'+v+'"></label>'
 page.innerHTML=`<div class="split advanced"><div class="panel">
 <small>STUDY DESIGN</small>${select('design',designs.map(d=>d[0]),i)}
 <h3>${caseText}</h3><p>Simulated case · Equal allocation</p>
 ${fields.map((s,n)=>field('v'+n,...s.split('|'))).join('')}
 <label>${j===4?'Alpha per one-sided test':one?'One-sided alpha':'Two-sided alpha'} (%)
 ${select('alpha',one?[1,2.5,5]:[1,5,10],j===4?2:1)}</label>
 <label>Power (%)${select('power',[80,90,95])}</label>
 ${survival?'<p>Include all censoring and losses in the event percentage.</p>':field('loss','Expected loss (%)',10)}
 <button id="resetCase">Restore clinical example</button>
 </div><div class="panel"><small>ADVANCED DESIGN · ${practice?'PRACTICE':'CALCULATOR'}</small>
 <h2>${title}</h2><p>${formula}</p>
 <p>Z uses ${one?'the one-sided alpha':'half the two-sided alpha'}. ${j===4?'The confidence level is 1 − 2α.':'B is the standard normal quantile for power.'} Round up at each sample count and keep full precision for other values.</p>
 ${practice?field('first','1. '+unit)+field('guess','2. Total people to recruit')+'<button id="run">Check answers</button> <button id="show">Reveal steps</button>':'<button id="run">Calculate sample size</button>'}
 <div id="result" class="result" aria-live="polite"></div>
 <a href="#${practice?'calculator':'practice'}/${i}">${practice?'Open calculator':'Practice this design'} →</a>
 </div></div><div class="panel advanced"><h3>Assumptions and limitations</h3><p>${limits}</p>
 <p>Educational approximation only. These fictional values and margins are examples. Confirm the protocol, effect assumptions and operating characteristics with a trial statistician before recruitment.</p>
 <h3>Further reading</h3>${reading(ids)}</div><div id="simulation"></div>`
 $('design').onchange=e=>location.hash=mode+'/'+e.target.value
 $('resetCase').onclick=render
 const out=$('result')
 page.oninput=()=>out.textContent='Inputs changed. Calculate or check again.'
 function compute(reveal){
  try{
   const alpha=(one?[.01,.025,.05]:[.005,.025,.05])[$('alpha').value]
   const plan=advancedPlan(j,fields.map((_,n)=>$('v'+n).valueAsNumber),alpha,[.8,.9,.95][$('power').value],survival?0:$('loss').valueAsNumber)
   if(!reveal&&practice){
    const first=$('first').valueAsNumber===plan.base,second=$('guess').valueAsNumber===plan.total
    if(!first||!second){
     out.textContent=(first?'Step 1 is correct. ':'Step 1 needs another look. Check the test direction and round up. ')+(second?'Your total is correct.':survival?'Divide events by the pooled event fraction and balance both arms.':'Divide by the retained fraction, round up per arm and double.')
     return
    }
   }
   out.innerHTML='<small>'+(practice&&!reveal?'BOTH CORRECT · ':'')+'TOTAL TO RECRUIT</small><h2>'+plan.total.toLocaleString()+'</h2><strong>'+unit+' · '+plan.base+'</strong><ol>'+plan.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>'
  }catch(e){out.textContent=e.message}
 }
 $('run').onclick=()=>compute(false)
 if(practice){$('show').onclick=()=>compute(true);out.textContent='Enter both counts or reveal the worked example.';draw(0)}
 else compute(true)
}

// Rejection sampling keeps all integers equally likely.
function randomBelow(limit){
 const value=new Uint32Array(1),cut=4294967296-4294967296%limit
 do{crypto.getRandomValues(value)}while(value[0]>=cut)
 return value[0]%limit
}
function allocate(count,size,stratum){
 const rows=[]
 while(rows.length<count){
  if(!size){
   const roll=1+randomBelow(100)
   rows.push([stratum,roll,roll<=50?'A':'B'])
  }else{
   const block=Array.from({length:size},(_,i)=>i<size/2?'A':'B')
   for(let i=size-1;i>0;i--){
    const pick=randomBelow(i+1)
    ;[block[i],block[pick]]=[block[pick],block[i]]
   }
   const number=1+rows.length/size
   for(const arm of block.slice(0,count-rows.length))rows.push([stratum,number,arm])
  }
 }
 return rows
}
function randomization(key){
 const m=[0,1,2].includes(+key)?+key:0
 const methods=['Random number generator · simple','Permuted blocks','Stratified blocks']
 const about=[
 'Draw an independent integer from 1 to 100 for each enrollee. Assign 1–50 to A and 51–100 to B. An equal chance can produce unequal group sizes.',
 'Shuffle equal numbers of A and B in each block. For example, a block of four might be B, A, A, B. Each complete block restores balance.',
 'Use separate shuffled blocks for mild and severe cases. Each patient receives the next assignment in their own severity group. Balance is maintained within complete blocks in each stratum.'
 ]
 const input=(id,label,v)=>'<label>'+label+'<input id="'+id+'" type="number" min="1" max="1000" value="'+v+'"></label>'
 page.innerHTML=`<div class="split advanced"><section class="panel">
 <small>ALLOCATION METHOD</small>${select('allocation',methods,m)}
 <h3>Stroke rehabilitation trial</h3><p>Patients have already enrolled. Assign each to usual care (A) or a new exercise program (B), with a target ratio of 1:1.</p><p>${about[m]}</p>
 ${m===2?input('count','Mild cases',12)+input('severe','Severe cases',8):input('count','Enrolled participants',20)}
 ${m?'<label>Block size'+select('block',[4,6,8])+'</label>':''}
 <button id="generate">Generate allocation</button>
 <p>Try changing the numbers and compare the balance. Each run replaces the previous simulation.</p>
 </section><section class="panel"><small>SIMULATED ASSIGNMENTS</small>
 <div id="balance" class="result" aria-live="polite"></div><div id="sequence"></div></section></div>
 <details open><summary>Random integer generator</summary>
 <p>Draw one integer from an inclusive range. For example, use 1 to 20 to choose a random start for systematic sampling with interval 20. Repeated draws can repeat numbers.</p>
 <div class="split"><label>Minimum<input id="low" type="number" value="1"></label><label>Maximum<input id="high" type="number" value="100"></label></div>
 <button id="roll">Draw a number</button> <strong id="numberOut" aria-live="polite"></strong></details>
 <section class="panel advanced"><h3>Allocation and concealment</h3>
 <p>Sampling determines who enters a study. Randomization assigns treatment after enrollment. An unfinished block may leave unequal counts. Fixed blocks can make future assignments predictable.</p>
 <p>Teaching only. This visible sequence has no allocation concealment or audit trail. Never enter patient identifiers or use this tool to assign real treatments. Use an independently managed, validated system with a prespecified protocol.</p>
 <a href="https://doi.org/10.1016/S0140-6736(02)07683-3">Schulz & Grimes. Generation of allocation sequences in randomised trials. Lancet, 2002.</a></section>
 <a class="btn" href="#practice">Guided practice →</a>`
 $('allocation').onchange=e=>location.hash='randomization/'+e.target.value
 $('roll').onclick=()=>{
  const a=$('low').valueAsNumber,b=$('high').valueAsNumber
  $('numberOut').textContent=Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>=a&&b-a<4294967296?
   'Draw: '+(a+randomBelow(b-a+1)):'Use whole numbers in ascending order with a range of at most 2³² values.'
 }
 page.oninput=e=>{
  if(['low','high'].includes(e.target.id)){$('numberOut').textContent='';return}
  $('balance').textContent='Generate a new allocation for these values.';$('sequence').innerHTML=''}
 $('generate').onclick=()=>{
  const counts=[$('count').valueAsNumber]
  if(m===2)counts.push($('severe').valueAsNumber)
  if(counts.some(x=>!Number.isInteger(x)||x<1||x>1000)){
   $('balance').textContent='Enter whole counts from 1 to 1,000 per field.'
   return
  }
  const size=m?[4,6,8][$('block').value]:0
  const groups=counts.map((n,i)=>allocate(n,size,m===2?['Mild','Severe'][i]:'All'))
  const rows=groups.flat()
  function totals(list){let a=list.filter(r=>r[2]==='A').length;return 'A · '+a+'　 B · '+(list.length-a)}
  $('balance').innerHTML='<h3>'+totals(rows)+'</h3>'+rows.length+' enrolled'+(m===2?groups.map(g=>'<br>'+g[0][0]+'　'+totals(g)).join(''):'')
  $('sequence').innerHTML='<div class="scroll"><table><thead><tr><th>ID</th><th>Stratum</th><th>'+(m?'Block':'Draw')+'</th><th>Arm</th></tr></thead><tbody>'+rows.map(([s,d,a],n)=>'<tr><td>'+(n+1)+'</td><td>'+s+'</td><td>'+d+'</td><td><strong>'+a+'</strong></td></tr>').join('')+'</tbody></table></div>'
 }
 $('generate').click()
}

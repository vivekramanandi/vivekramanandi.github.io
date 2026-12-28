// Vancouver numbering shared by the reading list, methods and lesson notes.
const sources=[
 ['Khanal AB, editor. Mahajan’s methods in biostatistics for medical students and research workers. 8th ed. New Delhi: Jaypee Brothers Medical Publishers; 2016.', 'https://search.worldcat.org/search?q=bn%3A9789351529095'],
 ['Portney LG, Watkins MP. Foundations of clinical research: applications to practice. 3rd ed. Philadelphia: FA Davis Company; 2015.', 'https://search.worldcat.org/search?q=ti%3Afoundations+of+clinical+research+au%3Aportney+2015'],
 ['Hicks CM. Research methods for clinical therapists: applied project design and analysis. 3rd ed. Edinburgh: Churchill Livingstone; 1999.', 'https://search.worldcat.org/search?q=au%3AHicks+ti%3AResearch+Methods+for+Clinical+Therapists+1999'],
 ['Cochran WG. Sampling techniques. 3rd ed. New York: John Wiley & Sons; 1977.', 'https://search.worldcat.org/search?q=bn%3A9780471162407'],
 ['Chow SC, Shao J, Wang H, Lokhnygina Y. Sample size calculations in clinical research. 3rd ed. Boca Raton (FL): Chapman and Hall/CRC; 2017.', '10.1201/9781315183084'],
 ['Fleiss JL, Levin B, Paik MC. Statistical methods for rates and proportions. 3rd ed. Hoboken (NJ): John Wiley & Sons; 2003.', '10.1002/0471445428'],
 ['Naqvi WM, Divvi A, Kengadaran S, Pashine AP, Baladaniya M, Patel A, et al. Sample size determination across study designs in health professions education research: a methodology guide. Version 2. F1000Res. 2026;15:1147.', '10.12688/f1000research.185853.2'],
 ['Buderer NMF. Statistical methodology: I. Incorporating the prevalence of disease into the sample size calculation for sensitivity and specificity. Acad Emerg Med. 1996;3(9):895-900.', '10.1111/j.1553-2712.1996.tb03538.x'],
 ['Kerry SM, Bland JM. The intracluster correlation coefficient in cluster randomisation. BMJ. 1998;316(7142):1455.', '10.1136/bmj.316.7142.1455'],
 ['Schoenfeld DA. Sample-size formula for the proportional-hazards regression model. Biometrics. 1983;39(2):499-503.', '10.2307/2531021'],
 ['US Food and Drug Administration. Non-inferiority clinical trials to establish effectiveness: guidance for industry [Internet]. Silver Spring (MD): FDA; 2016 Nov [cited 2026 Dec 28]. Available from:', 'https://www.fda.gov/media/78504/download'],
 ['Schuirmann DJ. A comparison of the two one-sided tests procedure and the power approach for assessing the equivalence of average bioavailability. J Pharmacokinet Biopharm. 1987;15(6):657-80.', '10.1007/BF01068419'],
 ['Borm GF, Fransen J, Lemmens WAJG. A simple sample size formula for analysis of covariance in randomized clinical trials. J Clin Epidemiol. 2007;60(12):1234-8.', '10.1016/j.jclinepi.2007.02.006'],
 ['Zhu H, Lakkis H. Sample size calculation for comparing two negative binomial rates. Stat Med. 2014;33(3):376-87.', '10.1002/sim.5947'],
 ['Schulz KF, Grimes DA. Generation of allocation sequences in randomised trials: chance, not choice. Lancet. 2002;359(9305):515-9.', '10.1016/S0140-6736(02)07683-3'],
 ['Schulz KF, Grimes DA. Allocation concealment in randomised trials: defending against deciphering. Lancet. 2002;359(9306):614-8.', '10.1016/S0140-6736(02)07750-4']
]
const sourceMap=[[1,2,3,4],[1,3,4],[1,4,6],[2,5],[4,6,7],[1,5],[2,5],[5,6],[2,5],[1,2,7],[8],[5,9],[5,6],[2,7],[10],[5,10,11],[5,11],[5,6,11],[5,12],[13],[5,6,14],[15,16],[15,16],[15,16],[4,15]]
function citations(numbers){
 return '<ol class="citations">'+numbers.map(n=>{
  const [text,where]=sources[n-1],doi=where.startsWith('10.')
  const link=doi?'https://doi.org/'+where:where
  return '<li value="'+n+'">'+text+' <a href="'+link+'" target="_blank" rel="noopener noreferrer">'+(doi?'doi:'+where:where.includes('worldcat')?'WorldCat record search':where)+'</a></li>'
 }).join('')+'</ol>'
}
function citeTopic(n){
 const ids=sourceMap[n]
 return '<details class="topicRefs"><summary>References ['+ids.join(', ')+']</summary>'+citations(ids)+(n===20?'<p>Reference 14 covers an alternative for overdispersed counts.</p>':'')+'<a href="#sources">All references</a></details>'
}
function sourcePage(){
 return '<section class="panel"><h2>References</h2><p>Numbers match the citations in each lesson and calculator. Catalogue links help locate books. Some publishers require library access.</p>'+citations(sources.map((_,i)=>i+1))+'<h3>Using the estimates</h3><p>Justify each assumption using appropriate evidence. Review the planned analysis, sample size, randomization and missing-data strategy with a statistician. All cases are simulated. Never enter identifiable patient information.</p></section>'
}

// Written study notes use the same clinical assumptions as each lesson.
const guides = [
 ['Who does a survey represent?', 'A stroke service needs the proportion of district residents who still need help walking six months after stroke.', [
 ['Define the population','1,000 eligible residents','Use the same residency, time and walking criteria for everyone. Count each person once.'],
 ['Check coverage','800 ÷ 1,000 = 80%','The clinic list misses 200 people. Someone absent from this list has no chance of being selected.'],
 ['Separate selection from response','160 ÷ 800 = 20% selected','Of the 160 selected, 128 respond. The response rate is 128 ÷ 160 = 80%. Its denominator is the invited group.'],
 ['Report the observed proportion','48 ÷ 128 = 37.5%','This is the proportion needing help among respondents. Homebound residents may have different needs.']],
 'Combine clinic and community lists securely, remove duplicates and offer accessible interviews before generalizing to the district.'],
 ['Choose a sampling method','Three wards have eight patients each. The team can interview six people about discharge advice.',[
 ['Set the sampling fraction','6 ÷ 24 = 25%','A simple random draw without replacement gives everyone a one-in-four chance but might omit a ward.'],
 ['Calculate the systematic interval','24 ÷ 6 = 4','Draw an integer from 1 through 4. Starting at 2 selects records 2, 6, 10, 14, 18 and 22.'],
 ['Allocate within strata','6 × (8 ÷ 24) = 2 per ward','For guaranteed representation, draw two names at random within each ward.'],
 ['Compare cluster sampling','1 whole ward = 8 invitations','Selecting a single ward changes both the count and the unit of selection. Patients may share the same staff and routines.']],
 'Check list order for repeating patterns. Sampling determines who enters the study. Treatment allocation occurs after enrollment.'],
 ['Turn precision into invitations','Plan a large independent survey of persistent pain at 95% confidence.',[
 ['Set the margin','50% ± 5 percentage points','The illustrative interval spans 45% to 55%. Use d = 0.05 for the absolute margin.'],
 ['Calculate variance','0.50 × (1 − 0.50) = 0.25','This is the largest possible variance for a binary response.'],
 ['Find completed responses','1.96² × 0.25 ÷ 0.05² = 384.16','Round up to 385 responses. Halving the margin multiplies the unrounded count by four.'],
 ['Allow for nonresponse','385 ÷ 0.80 = 481.25','Invite at least 482 people to plan for 20% nonresponse.']],
 'An invitation allowance addresses numbers. It cannot correct a biased list or systematic refusal.'],
 ['Power a comparison of walking scores','Plan a two-arm superiority trial with a meaningful difference of 5 points and common standard deviation of 10.',[
 ['Specify the decision','Two-sided α = 0.05','Under no effect, the test has a 5% long-run false-positive rate.'],
 ['Set power','1 − β = 0.80','At the target effect, the chance of a false negative is 20%. The normal quantiles are 1.96 and approximately 0.842.'],
 ['Size each independent arm','2 × (1.96 + 0.842)² × (10 ÷ 5)² ≈ 62.8','Plan for 63 completed scores in each arm. The factor of two accounts for the two independent means.'],
 ['Allow for loss','63 ÷ 0.90 = 70 per arm','With 10% loss, recruit 140 people in total.']],
 'Choose the target benefit with patients and clinicians. Verify the normal approximation with the intended analysis.'],
 ['Plan a pain prevalence survey','Define pain over the same seven days for every eligible adult.',[
 ['Choose the expected proportion','p = 0.50','Without reliable prior evidence, this maximizes p(1 − p). A credible estimate of 10% would give a smaller variance of 0.09.'],
 ['Set confidence and margin','Z = 1.96 and d = 0.05','Five percentage points is an absolute margin. Its square is 0.0025.'],
 ['Compute the minimum','0.9604 ÷ 0.0025 = 384.16','The numerator is 1.96² × 0.25. Round up to 385 complete responses.'],
 ['Inflate for 15% loss','385 ÷ 0.85 ≈ 452.94','Invite at least 453 adults.']],
 'This assumes a large population and simple random sampling. Check finite population correction or clustering if relevant.'],
 ['Estimate average grip strength','Use one prespecified summary per patient, even when patients make several attempts.',[
 ['Distinguish spread and precision','SD = 10 kg, margin = 2 kg','The SD describes differences between people. The margin concerns uncertainty about the mean.'],
 ['Check a candidate count','10 ÷ √100 = 1 kg','At 100 patients, the 95% margin would be approximately 1.96 kg.'],
 ['Solve for the sample','(1.96 × 10 ÷ 2)² = 96.04','The normal approximation calls for 97 patients with usable assessments.'],
 ['Allow for missing assessments','97 ÷ 0.90 ≈ 107.78','Invite 108 patients for 10% expected loss.']],
 'If the true SD is 12 kg, the unrounded sample increases by (12 ÷ 10)² = 1.44, or 44%.'],
 ['Compare two independent means','Compare week-12 scores for separate supervised exercise and home exercise groups.',[
 ['Quantify the effect','5 ÷ 10 = 0.5 SD','The clinically relevant change is half the expected common standard deviation.'],
 ['Combine the critical values','(1.96 + 0.842)² ≈ 7.85','Use 80% power and 5% two-sided significance.'],
 ['Solve per group','2 × 7.85 × (10 ÷ 5)² ≈ 62.8','Round to 63 per group, or 126 complete participants.'],
 ['Plan enrollment','63 ÷ 0.90 = 70','Two arms need 140 recruits if 10% are lost.']],
 'Recalculate if allocation is unequal, variances differ substantially or clinic-level assignment creates clustering.'],
 ['Compare recovery proportions','Use independent walking by day 90 as a binary outcome. Expect 40% recovery under usual care and 60% under treatment.',[
 ['Measure the absolute benefit','0.60 − 0.40 = 0.20','The increase is 20 percentage points. The relative increase is 50%, a different quantity.'],
 ['Find the two variance terms','2 × 0.50 × 0.50 = 0.50','The pooled risk is 0.50. The separate risks contribute 0.40 × 0.60 + 0.60 × 0.40 = 0.48.'],
 ['Apply the normal approximation','(1.96√0.50 + 0.84162√0.48)² ÷ 0.20²','At 80% power and two-sided 5% significance, keep full precision and round up to 97 per group.'],
 ['Convert to recruitment','97 ÷ 0.90 → 108 per arm','Plan 194 complete outcomes or 216 recruits with 10% loss.']],
 'Prespecify how to handle missing assessments. A missed visit does not necessarily mean failure to recover.'],
 ['Use within-patient changes','Measure pain before and after six weeks of treatment. Positive change means improvement.',[
 ['Calculate changes','8 − 5 = 3 and 6 − 4 = 2','Subtract follow-up pain from baseline pain for each person separately.'],
 ['Find the SD of change','√(25 + 25 − 2 × 0.28 × 5 × 5) = 6','The two observations are correlated. The calculation uses a correlation of 0.28 and an SD of 5 at each visit.'],
 ['Size the paired comparison','(1.96 + 0.842)² × (6 ÷ 3)² ≈ 31.4','At 80% power and 5% two-sided significance, plan 32 complete pairs.'],
 ['Count people','32 ÷ 0.80 = 40','Start with 40 people if one fifth will lack a complete pair.']],
 'A before-and-after comparison alone cannot distinguish treatment effects from natural recovery.'],
 ['Detect a Pearson correlation','Test zero correlation between strength and gait speed against a target correlation of 0.30.',[
 ['Pair the observations','1 participant → 1 point','Each person provides both measurements. Inspect the scatterplot for curvature and influential observations.'],
 ['Transform the correlation','½ × ln((1 + 0.30) ÷ (1 − 0.30)) ≈ 0.30952','The Fisher transformation gives an approximate standard error of 1 ÷ √(n − 3).'],
 ['Solve for complete pairs','3 + [(1.96 + 0.84162) ÷ 0.30952]²','At 80% power and two-sided 5% significance, round up to 85 people.'],
 ['Allow for missing values','85 ÷ 0.90 → 95','Recruit 95 people if 10% of pairs will be incomplete.']],
 'Correlation measures linear association. Age and other common causes can affect both measurements.'],
 ['Estimate sensitivity and specificity','Validate a neuropathy screen against a reference standard with 20% expected prevalence and a 5-point margin at 95% confidence.',[
 ['Size the disease-positive group','1.96² × 0.90 × 0.10 ÷ 0.05² ≈ 138.30','Sensitivity is estimated among patients with confirmed disease.'],
 ['Convert to total screened','138.2976 ÷ 0.20 → 692','Use the unrounded case requirement when converting to total recruitment.'],
 ['Check specificity','1.96² × 0.85 × 0.15 ÷ 0.05² ≈ 195.92','Specificity uses the disease-free group. Divide by 0.80 and round up to 245 total patients.'],
 ['Satisfy both requirements','max(692, 245) = 692','Recruit for the larger total. This is an expected mix, so monitor actual disease counts.']],
 'Use the reference standard consistently, including in screen-negative patients. Lower prevalence may require substantially more screening.'],
 ['Randomize entire clinics','Start with the independent walking-score estimate of 63 completers per arm. Each clinic can recruit 20 people.',[
 ['Identify the dependency','20 − 1 = 19 peers','Patients in a clinic share staff, treatment routines and facilities.'],
 ['Find the design effect','1 + 19 × 0.05 = 1.95','The assumed intraclass correlation is 0.05. Equal cluster sizes are assumed.'],
 ['Adjust the patient count','63 × 1.95 = 122.85','This worked example rounds the starting estimate first. Plan approximately 123 complete outcomes per arm.'],
 ['Round to whole clinics','123 ÷ 20 → 7 clinics per arm','Fourteen clinics provide 280 participant places before additional loss.']],
 'Check power with the actual cluster count, unequal clinic sizes and possible clinic withdrawal.'],
 ['Plan an unmatched case-control study','Compare prior sedative exposure in older adults with falls and unrelated controls from the same population.',[
 ['Convert control exposure to odds','0.20 ÷ 0.80 = 0.25','The odds compare exposed with unexposed controls.'],
 ['Apply the assumed odds ratio','2 × 0.25 = 0.50','The assumed odds ratio doubles the odds of exposure among cases.'],
 ['Convert back to probability','0.50 ÷ 1.50 = 0.3333…','Use one third as the expected case exposure probability and one fifth among controls.'],
 ['Compare exposure proportions','172 cases + 172 controls = 344','Use the independent two-proportion method at 80% power and 5% two-sided significance, with equal allocation and no continuity correction.']],
 'Use a matched-pair calculation when controls are individually matched. The proportion of cases recruited cannot estimate population incidence.'],
 ['Compare three exercise programs','Use a global one-way ANOVA for independent groups with a common within-group SD of 10.',[
 ['Find the grand mean','(47 + 50 + 53) ÷ 3 = 50','With equal group weights, deviations are −3, 0 and +3.'],
 ['Estimate the effect size','√[(9 + 0 + 9) ÷ 3] ÷ 10 ≈ 0.245','For the planning illustration, specify Cohen’s f = 0.25.'],
 ['Search for adequate power','λ = N × 0.25²','For each balanced total, compute noncentral F power using 2 and N − 3 degrees of freedom. At 5% significance, the first total reaching 80% power is 159.'],
 ['Allow for 10% loss','159 ÷ 3 = 53 per arm','Divide 53 by 0.90 and round to 59. Recruit 177 participants.']],
 'A significant global test does not identify which groups differ. Plan primary contrasts and multiplicity separately.'],
 ['Plan a time-to-event comparison','Compare time from discharge to first readmission under proportional hazards.',[
 ['Define the event and censoring','Day 40 event vs day 90 censored','A patient readmitted on day 40 provides one event. Someone observed without readmission for 90 days contributes follow-up time.'],
 ['Specify the effect','ln(0.75)² ≈ 0.08276','An expected hazard ratio of 0.75 is a 25% relative reduction in instantaneous hazard among those at risk.'],
 ['Calculate events','4 × (1.96 + 0.84162)² ÷ ln(0.75)² → 380','Equal allocation, two-sided 5% significance and 80% power give the required number of observed events.'],
 ['Translate events into people','380 ÷ 0.40 = 950','At a pooled event fraction of 40%, plan for 475 per group. A fraction of 25% would require 1,520 people.']],
 'Include the recruitment calendar, follow-up and censoring in the pooled event fraction. Avoid counting losses twice. Review competing events and nonproportional hazards.'],
 ['Test non-inferiority in survival','The shorter cancer treatment is acceptable only if an excessive increase in progression hazard can be ruled out.',[
 ['Define the unfavorable direction','Expected HR = 1.00, upper margin = 1.30','A progression hazard ratio above 1 favors the standard treatment. Justify the margin clinically before recruitment.'],
 ['Measure distance on the log scale','ln(1.30 ÷ 1.00) ≈ 0.26236','If the expected ratio approaches 1.30, the gap shrinks and the required event count increases.'],
 ['Calculate required events','4 × (1.96 + 0.84162)² ÷ ln(1.30)² → 457','Use one-sided α = 0.025, 80% power and equal allocation.'],
 ['Convert to enrollment','457 ÷ 0.50 = 914','At 50% observed events, recruit 457 per group.'],
 ['Interpret the interval','0.90 to 1.24 lies below the upper margin','The upper bound of 1.24 supports non-inferiority. The interval includes 1, so superiority is unproven.']],
 'Assess active-control evidence, adherence, censoring and analysis populations. A point estimate alone cannot establish non-inferiority.'],
 ['Test non-inferiority of walking distance','Measure home minus clinic walking distance at 12 weeks. Higher is better.',[
 ['Locate the boundary','Minimum acceptable difference = −20 m','The lower confidence limit must be greater than −20 m.'],
 ['Measure the expected gap','−5 − (−20) = 15 m','An expected 5 m loss uses up part of the acceptable deficit.'],
 ['Size each group','2 × 50² × (1.96 + 0.84162)² ÷ 15² ≈ 174.4','At a common SD of 50 m, one-sided α = 0.025 and 80% power, round to 175 completers per group.'],
 ['Allow for loss','175 ÷ 0.90 → 195','Recruit 390 people across two groups.']],
 'Prespecify the margin independently of the available sample. Check both intention-to-treat and per-protocol results.'],
 ['Test non-inferiority of cure rates','Compare short-course minus standard-course cure probabilities. Use an absolute margin of 8 percentage points.',[
 ['Compute the difference','0.88 − 0.90 = −0.02','The expected short-course cure rate is 2 points lower. The unacceptable boundary is −0.08.'],
 ['Find the remaining gap','−0.02 − (−0.08) = 0.06','Square 0.06 to obtain 0.0036. Using 0.08 here would assume equal rates.'],
 ['Add the risk variances','0.90 × 0.10 + 0.88 × 0.12 = 0.1956','The two groups contribute separately in the unpooled normal approximation.'],
 ['Size and inflate each arm','0.1956 × (1.96 + 0.84162)² ÷ 0.0036 → 427','At one-sided α = 0.025 and 80% power, divide 427 by 0.90 and round up to 475 per arm. Recruit 950 people.']],
 'The lower confidence limit must exceed −0.08. Check the Wald approximation with a suitable score-based method, particularly at high cure rates.'],
 ['Evaluate equivalence','Two programs are interchangeable on this endpoint only when a clinically important difference can be excluded in both directions.',[
 ['Specify symmetric limits','−5 < mean difference < +5','Use two one-sided tests. The planning example assumes a true difference of zero and an SD of 12 points.'],
 ['Choose the matched interval','1 − 2 × 0.05 = 90%','Testing each side at 5% corresponds to a 90% two-sided confidence interval. The critical value is 1.645.'],
 ['Use central power','(1 + 0.80) ÷ 2 = 0.90','Use the 90th percentile, approximately 1.282, to target 80% joint power at the center.'],
 ['Plan for both arms','2 × (12 ÷ 5)² × (1.645 + 1.282)² → 99','With 10% loss, recruit 110 per arm or 220 total.'],
 ['Check both bounds','−5 < −3 and 4 < 5','An interval from −3 to 4 satisfies both limits even though it crosses zero.']],
 'If a nonzero difference is anticipated, use a joint power calculation for that specific effect.'],
 ['Adjust for baseline grip strength','Compare final grip strength between randomized arms using a common linear relationship with baseline.',[
 ['Start unadjusted','2 × (1.96 + 0.84162)² × (10 ÷ 4)² ≈ 98.11','Use SD 10 kg, target difference 4 kg, 80% power and 5% two-sided significance. Keep the fractional result.'],
 ['Estimate explained variation','0.60² = 0.36','Baseline strength explains 36% of the outcome variance in this one-covariate model.'],
 ['Keep the residual portion','98.11 × (1 − 0.36) ≈ 62.79','Round to 63 complete cases per arm.'],
 ['Allow for missing data','63 ÷ 0.90 = 70 per arm','Recruit 140 people in total.']],
 'Check the anticipated correlation in a similar population. A weaker relationship reduces the benefit of adjustment.'],
 ['Compare Poisson incidence rates','Count recurrent asthma attacks per observed person-year with equal follow-up time planned in each arm.',[
 ['Choose a denominator','18 attacks ÷ 30 person-years = 0.60','Rates can exceed one because a person can have several attacks.'],
 ['Specify the effect','0.90 ÷ 1.20 = 0.75','The expected rate is 25% lower under treatment. The squared natural log of 0.75 is about 0.08276.'],
 ['Calculate exposure','(1.96 + 0.84162)² × (1 ÷ 1.20 + 1 ÷ 0.90) ÷ ln(0.75)²','At 80% power and two-sided 5% significance, plan approximately 185 person-years per group.'],
 ['Convert to people','185 ÷ 0.90 → 206 per arm','At one year per completer and 10% with no follow-up, recruit 412 people.']],
 'Allow for lost exposure only once. Overdispersion or correlated attacks may require a negative binomial or recurrent-event model.'],
 ['Assign treatment by independent draws','Use an independent uniform integer for each enrolled patient after eligibility and consent are confirmed.',[
 ['Set a rule in advance','1–50 → usual care, 51–100 → exercise','Each group receives 50 of the 100 possible integers, so each probability is 0.50.'],
 ['Apply the rule once','12 → A, 84 → B, 50 → A','The boundary is inclusive. A draw of 51 goes to B.'],
 ['Check independence','0.50 × 0.50 × 0.50 = 0.125','Three exercise assignments in a row have probability 1 in 8. The next assignment still has equal chances.'],
 ['Complete the example','72 → B','The four assignments happen to balance. With 20 participants, the expected number per arm is 10, but the actual count may differ.']],
 'Never redraw to force balance. Keep future assignments concealed from recruiters. Use this simulator only for teaching.'],
 ['Build permuted blocks','The team wants equal treatment counts at the end of every complete block of four.',[
 ['Set the contents','2 A + 2 B = 4 positions','A block contains two assignments for each group.'],
 ['Count possible orders','4 × 3 ÷ 2 = 6','Choose two positions for A. Divide by two because exchanging the two A selections leaves the same sequence.'],
 ['Shuffle within each block','A B B A • B A B A','These two complete blocks produce four people in each arm. Block orders may repeat.'],
 ['Check an unfinished block','10 = 2 × 4 + 2','Stopping at 10 can produce six versus four. If the first three positions in a block are A, B, B, the last must be A.']],
 'A known fixed block size can make allocation predictable. Conceal the list and consider varying the block size under a prespecified protocol.'],
 ['Balance allocation within severity groups','Prespecify mild and severe stroke categories and classify patients before revealing treatment.',[
 ['Create separate lists','Mild → list 1, severe → list 2','Generate independently permuted blocks within each stratum.'],
 ['Use only the relevant list','Mild A • severe B • severe A','The first mild patient advances the mild list once. The two severe patients advance only the severe list.'],
 ['Count assignments in completed blocks','12 mild ÷ 4 = 3 blocks','Each block contributes two to each arm, giving six mild patients per treatment. Eight severe cases give two blocks and four per treatment.'],
 ['Combine counts','6 + 4 = 10 per arm','Each arm has the same severity mix in this example.']],
 'Avoid too many small strata. Incomplete blocks may leave imbalance. Account for severity in the planned analysis.'],
 ['Draw a systematic sample','Audit eight distinct records from a fixed register of 80 eligible patients.',[
 ['Find the interval','80 ÷ 8 = 10','Number records 1 to 80. A whole-number interval of ten is available here.'],
 ['Draw one random start','10 − 1 + 1 = 10 possibilities','Choose uniformly from 1 to 10 inclusive. Assume the generator returns 7.'],
 ['Add the interval','7, 17, 27, 37, 47, 57, 67, 77','Eight selections require seven jumps. Check the final position with 7 + 7 × 10 = 77.'],
 ['Check the inclusion probability','8 ÷ 80 = 10%','Each record has a one-in-ten chance. Once the start is known, all remaining selections are determined.']],
 'Check for a recurring pattern every ten records. This procedure selects records for an audit and does not assign treatments.']
]
function explain(id){
 const [title,scenario,steps,check]=guides[id]
 return `<section class="walkthrough"><small>STEP BY STEP</small><h2>${title}</h2><p>${scenario}</p><ol>${steps.map(([label,formula,meaning])=>`<li><h3>${label}</h3><div class="math">${formula}</div><p>${meaning}</p></li>`).join('')}</ol><div class="result"><strong>Before using this result</strong><p>${check}</p></div>${citeTopic(id)}</section>`
}

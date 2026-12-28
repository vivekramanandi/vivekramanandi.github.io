const filmIndex=[
 [
  189,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Imagine you are planning this study with your clinical team. As we work through the example, keep an eye on who gets counted, and why."
   ],
   [
    14.35,
    "Who needs care?",
    "A district plans a home exercise service. The director wants to know how many adults still need help walking six months after a stroke. Before counting anything, agree on the time window, the definition of help, and who qualifies as a resident."
   ],
   [
    33.64,
    "Target population",
    "All stroke survivors in a district are our target population. The clinic register is our sampling frame. Who is missing?"
   ],
   [
    44.88,
    "1,000 eligible  •  800 listed",
    "Suppose community nurses have confirmed one thousand eligible survivors. Only eight hundred appear on the outpatient register. Divide eight hundred by one thousand. Coverage is eighty percent, leaving two hundred people with no chance of selection from this list."
   ],
   [
    64.72,
    "160 ÷ 800 = 20%",
    "Imagine that a random draw from the register selects a hundred and sixty people. Each listed person had a one in five chance. Compare that with a homebound resident outside the register. Their probability of selection was zero, no matter how fairly we drew names."
   ],
   [
    84.84,
    "Coverage bias",
    "People receiving care at home may never appear on the register. A larger clinic sample cannot repair that coverage bias."
   ],
   [
    94.83,
    "128 ÷ 160 = 80%",
    "Now only a hundred and twenty eight people respond. Divide the number interviewed by the number selected. The response rate is also eighty percent. Notice that coverage and response happen at different stages and use different denominators."
   ],
   [
    113.27,
    "48 ÷ 128 = 37.5%",
    "Forty eight respondents need assistance. Divide forty eight by one hundred and twenty eight to get thirty seven and a half percent. This describes respondents. Applying it to the whole district assumes the people we missed have comparable needs. Is that plausible for a mobility survey?"
   ],
   [
    136.49,
    "Selecting a sample",
    "Draw a random subset from a complete list to estimate a district average. Record refusals to assess possible selection bias."
   ],
   [
    148.14,
    "800 + 200 = 1,000",
    "Link clinic and community lists with appropriate privacy safeguards. Remove duplicates before drawing again. Offer home visits so attendance does not determine participation. Compare response across mobility groups and explain any gaps you cannot close. A narrow confidence interval cannot measure missing coverage."
   ],
   [
    173.66,
    "Check your reasoning",
    "Before you leave, explain the calculation in your own words. Which number came from earlier evidence? Which one was a choice made by the study team? Try the quiz below to check your reasoning."
   ]
  ]
 ],
 [
  201,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Have a pen handy. We will work through a clinical decision, one step at a time. Try the calculation yourself before I show you the answer."
   ],
   [
    15.85,
    "24 patients  •  3 wards",
    "Three wards each have eight eligible patients. We can interview six people about discharge instructions. Do we want every patient to have a chance, or do we also need every ward represented? Those goals lead to different ways of drawing the sample."
   ],
   [
    37.14,
    "Sampling interval",
    "Number twenty four patients. To select six systematically, divide twenty four by six. Our interval is four."
   ],
   [
    47.71,
    "6 ÷ 24 = 25%",
    "For a simple random sample, assign each patient a unique number. Shuffle the numbers and take the first six without replacement. Each person has a one in four chance. By chance alone, one ward might contribute no names. Random does not guarantee balanced groups."
   ],
   [
    68.99,
    "24 ÷ 6 = 4",
    "Now use the ordered list. Imagine taking one name from each run of four. Once we choose the first position, the remaining selections follow automatically. Check the list before doing this. If every fourth record is a new admission, our result might depend heavily on the starting position."
   ],
   [
    91.66,
    "Starting at 2",
    "Draw a random start from one through four. Starting at two gives two, six, ten, fourteen, eighteen and twenty two. Avoid repeating patterns in the list."
   ],
   [
    106.72,
    "6 × 8 ÷ 24 = 2",
    "To guarantee representation, multiply six places by the ward share of eight out of twenty four. Allocate two places to each ward. Randomly draw two different names from each list. Equal ward sizes give every patient the same inclusion probability here."
   ],
   [
    128.42,
    "1 ward × 8 patients",
    "Suppose instead the team can travel to only one ward. Randomly choosing a ward and inviting everyone yields eight invitations. Staff routines can make responses within a ward similar. A single ward cannot tell us how much wards vary, even with a complete response."
   ],
   [
    149.76,
    "Wards as groups",
    "For representation across wards, draw within every ward. That is stratification. Selecting whole wards instead gives a cluster sample."
   ],
   [
    161.46,
    "Selection ≠ allocation",
    "Taking the first six people who volunteer would be easier. It might also favor those who already understand their instructions. Document the list, the random mechanism and refusals. Assigning an enrolled patient to a treatment later is a different decision from selecting that patient for interview."
   ],
   [
    184.04,
    "Check your reasoning",
    "Here is a useful exercise. Change just one assumption and predict which way the answer will move. Then check it in the lab. In a real protocol, report both the original assumption and its source."
   ]
  ]
 ],
 [
  199,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. What would you write in the methods section of a study protocol? Let’s use a clinical example to see where the numbers come from."
   ],
   [
    12.16,
    "Target 50%  •  margin ±5 points",
    "A physiotherapy service needs to estimate how common persistent pain is. Suppose the observed proportion lands at fifty percent. A margin of five percentage points gives approximate limits of forty five and fifty five percent. This is an absolute margin. Five percent of fifty would be only two and a half points."
   ],
   [
    38.92,
    "Confidence interval",
    "Suppose half of patients have pain. We want a margin of five percentage points at ninety five percent confidence."
   ],
   [
    49.68,
    "95%  →  Z = 1.96",
    "Picture repeating the same sampling procedure in many comparable populations. About ninety five percent of the intervals constructed this way should contain the true proportion under the model. The normal curve leaves two and a half percent in each tail, giving a critical value of one point nine six."
   ],
   [
    72.02,
    "0.50 × 0.50 = 0.25",
    "Multiply the expected proportion by one minus that proportion. This is the variance of a yes or no observation. At one half it reaches a maximum. That makes one half a conservative planning value when plausible prevalence is genuinely unknown."
   ],
   [
    90.84,
    "Computing the target",
    "Square one point nine six. Multiply by one half twice, then divide by the squared margin, zero point zero zero two five. Round up to three hundred eighty five."
   ],
   [
    105.61,
    "3.8416 × 0.25 = 0.9604",
    "Start with the squared critical value. Multiply by the variance to get zero point nine six zero four. The margin goes in the denominator because tighter precision requires more information. Always convert percentages to fractions before squaring."
   ],
   [
    125.94,
    "385 ÷ 0.80 → 482",
    "Suppose one in five invitees will not respond. We need three hundred eighty five responses after loss. Divide by zero point eight to get four hundred eighty one point two five. Invite at least four hundred eighty two. Adding twenty percent to the response target would fall short."
   ],
   [
    148.98,
    "Changing precision",
    "Halving the margin quadruples the unrounded sample size. For expected losses divide by the fraction retained."
   ],
   [
    158.57,
    "±5 points → ±2.5 points",
    "Before doubling your precision, check the budget. The standard error shrinks with the square root of the sample size. Four times the people buy half the uncertainty. This estimate assumes independent observations from a large population. A small register or sampling whole clinics changes that calculation."
   ],
   [
    183.05,
    "Check your reasoning",
    "Take a moment to write down the result, including its units. Could another researcher reproduce it from your notes? Use the worked example below to compare your reasoning, then try the two questions for this lesson."
   ]
  ]
 ],
 [
  203,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Today, I want you to check a study plan with me. Listen for the assumption that matters most. Changing it can change the entire calculation."
   ],
   [
    15.44,
    "Two therapies  •  one outcome",
    "A patient asks whether a new exercise program improves walking enough to matter. The trial team chooses a functional score at twelve weeks. Before looking at results, patients and clinicians identify five points as a meaningful difference between the group averages."
   ],
   [
    35.75,
    "Two random decisions",
    "In a trial, random sampling determines who enters. Random allocation determines who gets each treatment."
   ],
   [
    45.26,
    "Null difference = 0",
    "Imagine repeating the study when both programs truly work equally well. A false positive means we report a difference even though none exists. The significance level sets a long run limit on that error under our assumptions. It does not tell us the probability that a particular finding is false."
   ],
   [
    68.03,
    "Power = 1 − 0.20 = 0.80",
    "Now imagine a real five point benefit. In repeated trials sized for eighty percent power, about twenty in a hundred will miss that effect. A smaller benefit is harder to detect. Power always belongs to a particular effect, design and analysis."
   ],
   [
    89.37,
    "Error and power",
    "A five percent significance threshold limits false positives under the null. Eighty percent power means detecting the planned effect in about eight of ten repeated trials."
   ],
   [
    102.9,
    "1.96 + 0.842 ≈ 2.802",
    "For a two sided five percent test, take one point nine six. Add the normal quantile for eighty percent power, about zero point eight four two. Square the sum to obtain about seven point eight five. We keep extra digits until the final rounding."
   ],
   [
    123.28,
    "2 × 7.85 × (10 ÷ 5)²",
    "Divide the expected standard deviation of ten by the meaningful difference of five. Square that ratio to get four. Multiply by seven point eight five, then by two because both independent group means have sampling error. That gives roughly sixty two point eight per arm."
   ],
   [
    147.35,
    "Checking the estimate",
    "With a standard deviation of ten and a meaningful difference of five, plan sixty three per arm using the normal approximation. Verify small samples with an exact power tool."
   ],
   [
    161.48,
    "63 ÷ 0.90 → 70 per arm",
    "Ten percent loss leaves ninety percent available for analysis. Divide sixty three by zero point nine to get seventy per arm, or one hundred forty recruits. If the clinically relevant effect were halved, the unrounded sample requirement would quadruple. Confirm that the chosen effect reflects a real patient benefit."
   ],
   [
    187.63,
    "Check your reasoning",
    "Before you leave, explain the calculation in your own words. Which number came from earlier evidence? Which one was a choice made by the study team? Try the quiz below to check your reasoning."
   ]
  ]
 ],
 [
  200,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Imagine you are planning this study with your clinical team. As we work through the example, keep an eye on who gets counted, and why."
   ],
   [
    14.25,
    "Pain in the last 7 days",
    "The district team must first agree on what counts as pain. Ask the same question about the same seven day period in every household. Include each eligible adult just once. Our target is a proportion at a specified time."
   ],
   [
    32.92,
    "Clinical question",
    "A district wants the proportion of adults with chronic pain. Without prior data, which prevalence gives the largest required sample?"
   ],
   [
    43.69,
    "50%",
    "Use fifty percent. The variance of a binary outcome is the proportion times its complement. It peaks at one quarter when the two outcomes are equally likely."
   ],
   [
    56.68,
    "50 in 100  •  10 in 100",
    "Compare two hypothetical groups of a hundred adults. In one group, half report pain. In the other, ten report pain. Repeated samples usually fluctuate more in the evenly split group. That difference is why prior prevalence matters."
   ],
   [
    75.85,
    "0.10 × 0.90 = 0.09",
    "Try the smaller proportion. Multiply one tenth by nine tenths. The result is zero point zero nine, much smaller than one quarter. If a reliable local study supports this value, the precision target can require fewer interviews."
   ],
   [
    94.59,
    "95%  •  1.96² = 3.8416",
    "Use the large sample confidence interval for a proportion. Its half width equals the critical value times the standard error. Rearranging gives sample size as the squared critical value times variance, divided by the squared margin."
   ],
   [
    112.58,
    "0.05² = 0.0025",
    "Write five percentage points as five hundredths. Square it before dividing. Using five instead would change the denominator by a factor of ten thousand. Watch how the small denominator pushes up the number of people required."
   ],
   [
    130.62,
    "Your turn",
    "For a large population, how many responses give a five percentage point margin at ninety five percent confidence under simple random sampling?"
   ],
   [
    142.37,
    "1.96² × 0.25 ÷ 0.05²",
    "Square one point nine six, multiply by one quarter and divide by the squared margin of zero point zero five. Round up from three hundred eighty four point one six. Invite more people if some will decline."
   ],
   [
    160.15,
    "385 ÷ 0.85 → 453",
    "If fifteen percent decline, divide the completed sample by eighty five hundredths. Round up to four hundred fifty three invitations. That adjustment protects the count. Compare respondents with nonrespondents where possible because pain may itself affect willingness to participate."
   ],
   [
    182.75,
    "Check your reasoning",
    "Here is a useful exercise. Change just one assumption and predict which way the answer will move. Then check it in the lab. In a real protocol, report both the original assumption and its source."
   ]
  ]
 ],
 [
  203,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Have a pen handy. We will work through a clinical decision, one step at a time. Try the calculation yourself before I show you the answer."
   ],
   [
    15.85,
    "One reading per patient",
    "A team wants a reference value for grip strength after wrist rehabilitation. Define which hand is measured and how repeated attempts are combined. Three squeezes from one patient are not three independent patients. Use one prespecified summary for each person."
   ],
   [
    37.44,
    "Clinical question",
    "A therapist wants average grip strength in kilograms. What prior estimate describes individual variation for planning?"
   ],
   [
    47.7,
    "Standard deviation",
    "Use the standard deviation from a comparable group. A larger spread increases uncertainty about the mean. State the margin in kilograms, the same units as grip strength."
   ],
   [
    61.54,
    "Spread 10 kg  •  margin 2 kg",
    "The standard deviation measures how patients differ. The margin describes how closely we want to estimate the group mean. The two numbers carry the same units but answer different questions. A wide range of individual results can coexist with a precise mean."
   ],
   [
    81.25,
    "SE = 10 ÷ √100 = 1 kg",
    "Picture one hundred independent patients. The square root of a hundred is ten. Divide the standard deviation by ten. The standard error is one kilogram. Across repeated samples, this describes how much the sample mean fluctuates."
   ],
   [
    100.37,
    "1.96 × 1 kg = 1.96 kg",
    "Multiply that standard error by the critical value. A hundred people give a margin just under two kilograms. This provides a useful check. Our exact planning calculation should land slightly below a hundred, before allowing for missing data."
   ],
   [
    119.53,
    "n = (Z × SD ÷ margin)²",
    "Start from the required margin and solve for sample size. Divide the critical value times the spread by the desired precision. Square the entire result to undo the square root in the standard error."
   ],
   [
    134.79,
    "Your turn",
    "With a standard deviation of ten kilograms and a two kilogram margin, how many people are needed for a normal approximation at ninety five percent confidence?"
   ],
   [
    147.64,
    "(1.96 × 10 ÷ 2)²",
    "Multiply ten by one point nine six and divide by two. Squaring gives ninety six point zero four, so plan for ninety seven people. Check the precision assumption if the pilot was small."
   ],
   [
    163.55,
    "97 ÷ 0.90 → 108",
    "Allow ten percent for missing assessments. Divide ninety seven by zero point nine and round up to one hundred eight invitations. If the true spread is twelve instead of ten, the initial requirement rises by forty four percent. Check an alternative spread before committing resources."
   ],
   [
    186.5,
    "Check your reasoning",
    "Take a moment to write down the result, including its units. Could another researcher reproduce it from your notes? Use the worked example below to compare your reasoning, then try the two questions for this lesson."
   ]
  ]
 ],
 [
  205,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. What would you write in the methods section of a study protocol? Let’s use a clinical example to see where the numbers come from."
   ],
   [
    12.16,
    "Two arms  •  week 12",
    "A rehabilitation team compares a supervised program with home exercise. Every patient contributes a score at twelve weeks. We want the difference between treatment averages. A sample chosen for estimating just one average would ignore uncertainty in the other group."
   ],
   [
    34.77,
    "Clinical question",
    "A trial compares walking scores between different patients in two exercise programs. Which design matches this endpoint?"
   ],
   [
    44.9,
    "Independent means",
    "Each patient contributes one score to one group. The difference between two independent means carries uncertainty from both groups. Choose a clinically important difference before planning."
   ],
   [
    58.92,
    "SD = 10  •  difference = 5",
    "A previous trial suggests a standard deviation of ten points in each group. Patients identify five points as worth pursuing. Divide five by ten. The target difference is half a standard deviation. It is the clinical judgment that gives that number meaning."
   ],
   [
    79.79,
    "Z = 1.96  •  B ≈ 0.842",
    "Use a two sided five percent significance level and eighty percent power. Add one point nine six to about zero point eight four two. Square that sum to obtain roughly seven point eight five. More power would increase the second term."
   ],
   [
    99.51,
    "(10 ÷ 5)² = 4",
    "Now turn the effect upside down for the sample size equation. Divide ten by five and square. That gives four. If measurement error increases, so does this factor. Consistent testing conditions can improve precision before any recruitment begins."
   ],
   [
    120.22,
    "2 × 7.85 × 4 ≈ 62.8",
    "With equal groups the two variances add. Multiply by two to include both arms. The resulting number belongs to each group. Rounding the combined result first could leave one arm short of its required count."
   ],
   [
    137.98,
    "Your turn",
    "With equal groups, a common standard deviation of ten, and a target difference of five, what total gives eighty percent power at five percent two sided significance?"
   ],
   [
    151.17,
    "2 × (1.96 + 0.842)² × (10 ÷ 5)²",
    "Double the squared sum of the critical values and multiply by the squared ratio of spread to difference. Round up to sixty three per group. Two groups require one hundred twenty six completers."
   ],
   [
    166.06,
    "63 + 63 → 70 + 70",
    "For ten percent attrition, divide sixty three by ninety percent separately in each arm. Recruit seventy in each. This normal approximation assumes independent groups and similar variation. With unequal allocation or a small trial, check a dedicated two sample power method."
   ],
   [
    189.33,
    "Check your reasoning",
    "Before you leave, explain the calculation in your own words. Which number came from earlier evidence? Which one was a choice made by the study team? Try the quiz below to check your reasoning."
   ]
  ]
 ],
 [
  203,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Today, I want you to check a study plan with me. Listen for the assumption that matters most. Changing it can change the entire calculation."
   ],
   [
    15.44,
    "Recovery by day 90",
    "Define success before enrollment. Suppose recovery means walking independently by day ninety. A patient who never returns is missing an assessment. Automatically labeling that person as a treatment failure would impose an assumption that needs clinical justification."
   ],
   [
    36.23,
    "Clinical question",
    "In a stroke trial, recovery at day ninety is recorded as yes or no. Which comparison fits two independent arms?"
   ],
   [
    47.33,
    "Two proportions",
    "Use a recovery proportion for each arm. Keep the assessment time and recovery definition identical. The calculation needs both risks because each determines its own variance."
   ],
   [
    62.12,
    "40 per 100 → 60 per 100",
    "Picture a hundred patients under each program. Forty recover under usual care and sixty under treatment. That makes twenty additional recoveries per hundred treated. These are planning expectations based on earlier evidence, not results of this new study."
   ],
   [
    80.81,
    "Average risk = 0.50",
    "Take the average of the two anticipated proportions for equal allocation. It is one half. Under the null hypothesis we use a common risk. Twice one half times one half gives zero point five for the pooled variance term."
   ],
   [
    98.8,
    "0.40 × 0.60 × 2 = 0.48",
    "Under the alternative, each group contributes its own variance. Both happen to be zero point two four in this example. Add them. Take the square root of each variance term separately before applying the corresponding normal critical value."
   ],
   [
    118.32,
    "(1.96√0.50 + 0.842√0.48)²",
    "Use five percent two sided significance and eighty percent power. The weighted roots sum to about one point nine seven. Square the sum. We still need to divide by the squared absolute difference in recovery probabilities."
   ],
   [
    136.71,
    "Your turn",
    "If expected recovery rises from forty to sixty percent, what absolute difference should drive the calculation?"
   ],
   [
    146.47,
    "60% − 40% = 20 percentage points",
    "Subtract the control risk from the treatment risk. The absolute improvement is twenty percentage points. Fifty percent is the relative increase. Confusing those quantities can seriously understate recruitment."
   ],
   [
    162.89,
    "3.88 ÷ 0.04 → 97 per arm",
    "Keeping full precision gives just under ninety seven per group. Recruit for a hundred ninety four complete assessments before losses. With ten percent attrition, plan one hundred eight per arm. When expected successes or failures are scarce, verify the approximation with an appropriate binary method."
   ],
   [
    185.54,
    "Check your reasoning",
    "Here is a useful exercise. Change just one assumption and predict which way the answer will move. Then check it in the lab. In a real protocol, report both the original assumption and its source."
   ]
  ]
 ],
 [
  204,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Imagine you are planning this study with your clinical team. As we work through the example, keep an eye on who gets counted, and why."
   ],
   [
    14.25,
    "Pain today and in 6 weeks",
    "Ask every participant to rate pain on the same scale at baseline and at six weeks. Define improvement as baseline minus follow up. Positive changes then mean less pain. The research question concerns the average of those changes across people."
   ],
   [
    33.51,
    "Clinical question",
    "A clinic measures pain before and after therapy in the same patients. Which spread enters the paired calculation?"
   ],
   [
    43.37,
    "SD of individual changes",
    "Subtract each baseline score from its own follow up score. The spread of those differences reflects the correlation between measurements. Treating visits as independent ignores this pairing."
   ],
   [
    58.04,
    "8 − 5 = 3  •  6 − 4 = 2",
    "The first patient improves from eight to five. The second improves from six to four. Their changes are three and two. Keep each person's measurements together. Shuffling the follow up scores would destroy the information carried by the pairs."
   ],
   [
    76.42,
    "Variance = 25 + 25 − 14",
    "Suppose both visits have a standard deviation of five and a correlation of zero point two eight. Add the two variances. Subtract twice the correlation times both standard deviations. Fifty minus fourteen leaves thirty six. The square root gives six."
   ],
   [
    99.58,
    "6 ÷ 3 = 2",
    "The target mean improvement is three points. Divide the standard deviation of change by three. We get two. Square it to get four. Notice there is only one list of change scores, even though we scheduled two visits."
   ],
   [
    117.53,
    "1.96 + 0.842 ≈ 2.802",
    "For a two sided five percent test with eighty percent power, add the normal critical values. Square this sum before multiplying by the ratio we just calculated. A paired test uses the participant as the unit of analysis."
   ],
   [
    136.06,
    "Your turn",
    "The change score has a standard deviation of six and the target change is three. At eighty percent power and five percent two sided significance, how many complete pairs are needed by normal approximation?"
   ],
   [
    152.47,
    "(1.96 + 0.842)² × (6 ÷ 3)²",
    "Multiply the squared critical value sum by four. Round up to thirty two complete pairs. That means thirty two people with both visits. Allow separately for missed follow up."
   ],
   [
    166.96,
    "32 ÷ 0.80 = 40 people",
    "If one in five pairs will be incomplete, start with forty participants. Retain the link between visits using study identifiers. Improvement alone does not establish a treatment effect. Natural recovery could also explain the change in a study without a control group."
   ],
   [
    187.49,
    "Check your reasoning",
    "Take a moment to write down the result, including its units. Could another researcher reproduce it from your notes? Use the worked example below to compare your reasoning, then try the two questions for this lesson."
   ]
  ]
 ],
 [
  206,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Have a pen handy. We will work through a clinical decision, one step at a time. Try the calculation yourself before I show you the answer."
   ],
   [
    15.85,
    "Strength and gait speed",
    "Imagine each patient's grip strength on a horizontal axis and gait speed on a vertical axis. One person gives one dot. An upward trend suggests a positive relationship. A curved pattern can be strong even when a straight line summarizes it poorly."
   ],
   [
    36.38,
    "Clinical question",
    "A researcher studies a linear association between strength and gait speed. How should each participant contribute?"
   ],
   [
    46.02,
    "One paired set of values",
    "Measure both variables in each person. For a test against zero correlation, the Fisher transformation stabilizes the variance. Check the scatterplot for outliers and nonlinear patterns."
   ],
   [
    61.77,
    "H₀: r = 0  •  target 0.30",
    "We plan to test zero population correlation against a clinically interesting association of point three. The magnitude matters for a two sided test. A negative association of the same strength would require the same number of observations under this model."
   ],
   [
    81.59,
    "(1 + 0.30) ÷ (1 − 0.30)",
    "A correlation cannot exceed one in magnitude. Transform it to a less constrained scale. Add point three to one, then divide by one minus point three. One point three divided by point seven is about one point eight five seven."
   ],
   [
    101.77,
    "½ × ln(1.857) ≈ 0.3095",
    "Take the natural logarithm, then halve it. This gives about zero point three zero nine five. The transformed estimate has an approximate standard error of one divided by the square root of the sample size minus three."
   ],
   [
    119.67,
    "2.802 ÷ 0.3095 ≈ 9.05",
    "Use the normal critical values for five percent two sided significance and eighty percent power. Divide their sum by the transformed correlation. Square the result before adding back the three in the standard error formula."
   ],
   [
    136.65,
    "Your turn",
    "At eighty percent power and five percent two sided significance, roughly how many complete observations are needed to detect a correlation of point three?"
   ],
   [
    149.33,
    "3 + (2.802 ÷ 0.3095)²",
    "The Fisher transform of point three is about point three one. Divide the sum of the critical values by that result, square and add three. Round up to eighty five people. Association alone cannot establish causation."
   ],
   [
    167.87,
    "85 ÷ 0.90 → 95 recruits",
    "For ten percent incomplete pairs, divide eighty five by zero point nine and round up. Plan ninety five recruits. Check whether age or another factor influences both measurements. A simple correlation cannot adjust for those factors or establish which variable came first."
   ],
   [
    190.63,
    "Check your reasoning",
    "Before you leave, explain the calculation in your own words. Which number came from earlier evidence? Which one was a choice made by the study team? Try the quiz below to check your reasoning."
   ]
  ]
 ],
 [
  202,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. What would you write in the methods section of a study protocol? Let’s use a clinical example to see where the numbers come from."
   ],
   [
    12.16,
    "One screen  •  one reference",
    "A health center wants to validate a brief screen for neuropathy. Picture a table with disease status across the top and screening results down the side. Classify everyone using the same independent reference standard, even when the screen is negative."
   ],
   [
    30.97,
    "Clinical question",
    "A clinic validates a screening test against a reference standard. Which patients determine precision for sensitivity?"
   ],
   [
    41.35,
    "Patients with disease",
    "Sensitivity is the proportion with a positive screen among those with disease according to the reference standard. Specificity uses the disease free group. Verify both groups to avoid verification bias."
   ],
   [
    57.97,
    "Sensitivity 90%  •  margin ±5",
    "Assume ninety percent sensitivity. Multiply point nine by point one to get point zero nine. Multiply by one point nine six squared for ninety five percent confidence. Divide by point zero five squared. We need about a hundred and thirty nine people with disease."
   ],
   [
    81.88,
    "138.30 ÷ 0.20 → 692",
    "If twenty percent of eligible patients have neuropathy, divide the unrounded disease count by point two. Round up the total to six hundred ninety two. This planning convention keeps full precision until the final recruitment number."
   ],
   [
    99.57,
    "Specificity 85%  •  margin ±5",
    "Now look at people without disease. Use point eight five times point one five. Multiply by the same squared critical value, then divide by the squared margin. That gives roughly one hundred ninety six disease free people."
   ],
   [
    117.51,
    "196 ÷ 0.80 = 245",
    "Eighty percent are expected to be disease free. Divide one hundred ninety six by point eight, giving about two hundred forty five. Both requirements must be met. The larger total, six hundred ninety two, drives recruitment. Try a simpler case next."
   ],
   [
    138.69,
    "Your turn",
    "If one hundred confirmed cases are needed and prevalence is twenty percent, what total gives that count in expectation?"
   ],
   [
    147.66,
    "100 ÷ 0.20 = 500",
    "Divide one hundred by zero point two. Five hundred recruits give one hundred cases on average. Actual counts vary. Also calculate the total for specificity and use the larger target."
   ],
   [
    163.47,
    "Prevalence 20% → 10%",
    "If prevalence falls to ten percent, finding the same number of cases takes roughly twice as many recruits. Check the case count during planning with a range of plausible prevalence values. When exact precision matters, verify the interval method and allow for inconclusive results."
   ],
   [
    185.3,
    "Check your reasoning",
    "Here is a useful exercise. Change just one assumption and predict which way the answer will move. Then check it in the lab. In a real protocol, report both the original assumption and its source."
   ]
  ]
 ],
 [
  209,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Today, I want you to check a study plan with me. Listen for the assumption that matters most. Changing it can change the entire calculation."
   ],
   [
    15.44,
    "Clinic policy  •  patient outcome",
    "Imagine testing a new rehabilitation protocol taught to an entire clinic. If therapists must deliver both programs, their techniques may spill over between patients. Assigning whole clinics helps separate programs, but the people who receive treatment still provide the outcome scores."
   ],
   [
    37.12,
    "Clinical question",
    "A rehabilitation program is assigned to whole clinics. Why might a patient level calculation be too small?"
   ],
   [
    46.77,
    "Outcomes within clinics correlate",
    "Patients in one clinic share staff and routines. Positive correlation reduces independent information. For equal clinics, multiply the independent sample size by the design effect."
   ],
   [
    62.57,
    "63 per arm before clustering",
    "First, size the trial as if patients were independent. For a standard deviation of ten and a difference of five, the equal arm normal approximation at eighty percent power and five percent two sided significance gives about sixty three completers per group."
   ],
   [
    82.89,
    "20 patients  •  ICC = 0.05",
    "A patient in a clinic of twenty shares staff with nineteen others. The intraclass correlation describes similarity within clinics. Even a small correlation matters because it accumulates across many patients. Obtain a plausible estimate from similar facilities."
   ],
   [
    104.09,
    "1 + (m − 1) × ICC",
    "Start with one unit of variance. Add the number of other patients in each clinic times that correlation. The result compares the variance under clustering with what we would expect from independent observations. This simple expression assumes equal clinic sizes."
   ],
   [
    124.26,
    "20 patients per clinic",
    "Before multiplying anything, consider the unit you can recruit. A fraction of a clinic cannot be randomized. We will first adjust the individual target, then divide by capacity and round upwards separately in each arm."
   ],
   [
    143.47,
    "Your turn",
    "Each clinic recruits twenty patients and the intraclass correlation is point zero five. What is the design effect?"
   ],
   [
    154.11,
    "1 + (20 − 1) × 0.05",
    "Subtract one from twenty, multiply by point zero five, then add one. The result is one point nine five. Round recruitment to whole clinics and check power with the actual number of clusters."
   ],
   [
    171.27,
    "123 ÷ 20 → 7 clinics per arm",
    "Multiply sixty three by one point nine five. Round up to a hundred twenty three. Divide by twenty. Seven clinics per arm give fourteen clinics and two hundred eighty people. Check small sample degrees of freedom and possible clinic dropout separately."
   ],
   [
    192.47,
    "Check your reasoning",
    "Take a moment to write down the result, including its units. Could another researcher reproduce it from your notes? Use the worked example below to compare your reasoning, then try the two questions for this lesson."
   ]
  ]
 ],
 [
  205,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Imagine you are planning this study with your clinical team. As we work through the example, keep an eye on who gets counted, and why."
   ],
   [
    14.25,
    "Falls and prior exposure",
    "A hospital recruits older patients after a fall. It selects controls from the same source population who could have become cases. For both groups, look up sedative use during the same period before the index date. This helps prevent unequal opportunities to record exposure."
   ],
   [
    36.54,
    "Clinical question",
    "Investigators select patients with falls and unrelated controls, then look back at sedative exposure. What baseline proportion is needed alongside the odds ratio?"
   ],
   [
    49.98,
    "Exposure among controls",
    "Selection starts with outcome status. Use exposure among representative controls to predict exposure among cases. Directly estimating population risk from the selected case fraction would be misleading."
   ],
   [
    65.85,
    "20 exposed  •  80 unexposed",
    "Start with a hypothetical hundred controls. Twenty used sedatives, eighty did not. A proportion divides twenty by everyone. Odds divide twenty by eighty. So the exposure proportion is point two, while the odds are point two five."
   ],
   [
    86.25,
    "Case odds = 2 × 0.25",
    "Suppose earlier research suggests an odds ratio of two. Multiply control odds by two. Expected exposure odds in cases are now point five. To get a probability back, divide the odds by one plus the odds."
   ],
   [
    104.9,
    "p = odds ÷ (1 + odds)",
    "A useful check is to convert in the other direction. A probability of one half implies equal counts exposed and unexposed. Those odds would be one, not point five. Keep the two scales separate when specifying the effect."
   ],
   [
    123.35,
    "Equal cases and controls",
    "Once we have the two exposure probabilities, plan for a difference between independent proportions. We will use a two sided five percent test, eighty percent power and equal numbers. The result is a count for each group."
   ],
   [
    141.56,
    "Your turn",
    "Twenty percent of controls used sedatives. With an exposure odds ratio of two, what case exposure proportion is expected?"
   ],
   [
    152.65,
    "2 × 0.20 ÷ (0.80 + 2 × 0.20)",
    "Control odds are one to four. Double those odds to one to two. One exposed person for every two unexposed means one third are exposed. Doubling the probability would give the wrong answer."
   ],
   [
    168.3,
    "172 cases + 172 controls",
    "Using the unrounded exposure probabilities gives about a hundred seventy two per group with the normal approximation. That means three hundred forty four people. For matched cases and controls, the number of discordant pairs matters instead. Do not reuse this unmatched calculation."
   ],
   [
    189.49,
    "Check your reasoning",
    "Before you leave, explain the calculation in your own words. Which number came from earlier evidence? Which one was a choice made by the study team? Try the quiz below to check your reasoning."
   ]
  ]
 ],
 [
  211,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Have a pen handy. We will work through a clinical decision, one step at a time. Try the calculation yourself before I show you the answer."
   ],
   [
    15.85,
    "Three exercise programs",
    "A team compares strength after resistance training, balance training and usual care. Each participant receives one program. The first question is global. Are all three population means equal? Choose a single primary outcome and assessment time before estimating the sample."
   ],
   [
    38.11,
    "Clinical question",
    "Three independent exercise groups report continuous strength scores. Which global test asks whether any group mean differs?"
   ],
   [
    49.63,
    "One-way ANOVA",
    "Use a one way analysis of variance. Its global test compares variation between groups against variation within them. A significant result alone cannot identify which groups differ."
   ],
   [
    65.57,
    "Within groups  •  between groups",
    "Picture three clouds of points. If their centers are close relative to the spread within each cloud, the programs are difficult to distinguish. Moving the centers apart while holding the spread fixed increases the effect size."
   ],
   [
    83.67,
    "Means 47, 50, 53  •  SD 10",
    "Consider a pilot with means of forty seven, fifty and fifty three. With equal group weights, the grand mean is fifty. Subtract fifty from each mean. The deviations are minus three, zero and three. Square them to get nine, zero and nine."
   ],
   [
    105.77,
    "√[(9 + 0 + 9) ÷ 3] ÷ 10",
    "Average those squares and take the square root. The result is about two point four five. Divide by the common within group standard deviation of ten. Cohen’s effect size is about point two four five. For a separate illustration, use point two five."
   ],
   [
    127.26,
    "f = 0.25  •  power = 80%",
    "At a five percent significance level, the calculator tries increasing equal group counts. For each total, the noncentrality parameter equals that total times the squared effect size. It uses a noncentral F distribution until power reaches eighty percent."
   ],
   [
    148.81,
    "Your turn",
    "A balanced three arm trial needs one hundred fifty nine completers. How many belong in each arm?"
   ],
   [
    157.53,
    "159 ÷ 3 = 53",
    "Divide the total by three for fifty three per arm. Plan losses in each arm separately. If the primary goal is a particular pairwise comparison, check power and multiplicity for that comparison."
   ],
   [
    173.41,
    "53 ÷ 0.90 → 59 per group",
    "Allow ten percent loss. Divide fifty three by point nine and round up to fifty nine per group. Three groups require a hundred seventy seven recruits. Check equal variance assumptions and decide how to handle planned comparisons before starting the trial."
   ],
   [
    194.25,
    "Check your reasoning",
    "Here is a useful exercise. Change just one assumption and predict which way the answer will move. Then check it in the lab. In a real protocol, report both the original assumption and its source."
   ]
  ]
 ],
 [
  205,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. What would you write in the methods section of a study protocol? Let’s use a clinical example to see where the numbers come from."
   ],
   [
    12.16,
    "Day 0 → readmission or censoring",
    "Start the clock at hospital discharge. A readmission on day forty counts as an event. A patient followed through day ninety without readmission contributes ninety days at risk and is then censored. Record both the elapsed time and the event indicator."
   ],
   [
    32.24,
    "Clinical question",
    "A cardiac trial compares time to first readmission. Which count primarily determines power for a log rank test?"
   ],
   [
    42.15,
    "Observed first readmissions",
    "Plan the required number of events first. People who are censored contribute time at risk but do not supply an observed event. The usual calculation assumes proportional hazards and independent censoring."
   ],
   [
    58.97,
    "HR = 0.75  •  equal allocation",
    "Suppose the new program reduces the instantaneous readmission hazard by a quarter at each time among people still at risk. That gives a hazard ratio of point seven five. This does not imply a twenty five percentage point reduction in cumulative risk."
   ],
   [
    80.37,
    "ln(0.75) ≈ −0.28768",
    "Under no treatment effect the hazard ratio is one, whose natural logarithm is zero. The difference on the log scale is about minus point two eight eight. Square the difference to get about point zero eight two eight."
   ],
   [
    97.6,
    "4 × (1.96 + 0.842)²",
    "For equal allocation, multiply the squared sum of normal critical values by four. Five percent two sided significance and eighty percent power give a numerator near thirty one point four. Equal allocation is what gives the multiplier of four."
   ],
   [
    118.86,
    "31.40 ÷ 0.08276 → 380",
    "Divide the numerator by the squared log difference. Keeping full precision gives a little over three hundred seventy nine events. Round up. Before calculating people, estimate the pooled event fraction using enrollment dates, follow up length and losses."
   ],
   [
    138.72,
    "Your turn",
    "The trial needs three hundred eighty events. If forty percent of participants have an observed event by analysis, how many people should enter?"
   ],
   [
    150.07,
    "380 ÷ 0.40 = 950",
    "Divide the required events by the observed event fraction. Plan nine hundred fifty people, or four hundred seventy five per arm. Include losses only once and check whether accrual and follow up support that fraction."
   ],
   [
    167.53,
    "380 ÷ 0.25 = 1,520",
    "What if only one in four people has an observed event? Now the target jumps to fifteen hundred twenty people. Extending follow up might help. If death prevents readmission or the hazards change unevenly over time, review the analysis with a survival specialist."
   ],
   [
    188.88,
    "Check your reasoning",
    "Take a moment to write down the result, including its units. Could another researcher reproduce it from your notes? Use the worked example below to compare your reasoning, then try the two questions for this lesson."
   ]
  ]
 ],
 [
  217,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Today, I want you to check a study plan with me. Listen for the assumption that matters most. Changing it can change the entire calculation."
   ],
   [
    15.44,
    "Short treatment vs standard",
    "Patients may value a shorter cancer treatment because it reduces the burden of visits. The team needs evidence that any increase in progression hazard stays acceptably small. Choose an endpoint and an upper margin before viewing outcomes. Higher hazard means worse disease control."
   ],
   [
    37.93,
    "Clinical question",
    "A shorter cancer regimen may increase progression risk. With a hazard ratio margin of one point three, which confidence limit matters for short versus standard treatment?"
   ],
   [
    50.91,
    "Upper limit",
    "Higher progression hazard means harm. To rule out unacceptable harm, the upper confidence limit must be below the justified margin. Plan events using the log distance between the expected ratio and the margin."
   ],
   [
    68.03,
    "Expected HR = 1  •  margin 1.30",
    "For teaching, suppose the treatments truly have equal hazards. Our boundary is a hazard ratio of one point three. That means thirty percent higher hazard, not thirty additional progressions per hundred patients. A real margin needs historical evidence and clinical agreement."
   ],
   [
    91.28,
    "ln(1.30 ÷ 1.00) ≈ 0.2624",
    "Divide the upper margin by the expected hazard ratio and take the natural logarithm. This is the distance to the unacceptable boundary. If the shorter treatment is expected to perform a little worse, the gap shrinks and required events increase."
   ],
   [
    110.31,
    "4 × (1.96 + 0.842)² ÷ 0.2624²",
    "Use a one sided error probability of two and a half percent, eighty percent power and equal allocation. Multiply the squared sum of critical values by four. Divide by the squared log gap. Use full precision throughout."
   ],
   [
    129.62,
    "457 events ÷ 0.50 = 914",
    "Round up to four hundred fifty seven progressions or other protocol defined events. If half of participants have an observed event, recruit nine hundred fourteen people. That means four hundred fifty seven per arm. The equality of those two counts is a coincidence."
   ],
   [
    149.74,
    "Your turn",
    "The interval runs from point nine to one point two four. What does this support against a prespecified margin of one point three?"
   ],
   [
    160.76,
    "Upper bound 1.24 < margin 1.30",
    "The upper end is below one point three, so the interval meets the non inferiority criterion. It includes one, so superiority is unproven. Check historical evidence and assumptions before adopting the margin."
   ],
   [
    178.29,
    "1.24 vs 1.30  •  1.34 vs 1.30",
    "Change the upper confidence bound to one point three four. The interval now allows too much harm. That would leave non inferiority unproven, even if the best estimate remained one. Assess adherence, censoring and both primary analysis populations before interpreting the trial."
   ],
   [
    201.29,
    "Check your reasoning",
    "Before you leave, explain the calculation in your own words. Which number came from earlier evidence? Which one was a choice made by the study team? Try the quiz below to check your reasoning."
   ]
  ]
 ],
 [
  212,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Imagine you are planning this study with your clinical team. As we work through the example, keep an eye on who gets counted, and why."
   ],
   [
    14.25,
    "Walking distance at 12 weeks",
    "Home visits reduce travel, but patients still need confidence that mobility will be preserved. The outcome is walking distance in metres. Define the contrast as home care minus clinic care. A negative number then means the home group walks less."
   ],
   [
    35.82,
    "Clinical question",
    "Home rehabilitation may reduce walking distance slightly. Higher scores are better. Which bound for home minus clinic must exceed minus twenty metres?"
   ],
   [
    48.46,
    "Lower confidence bound",
    "A negative difference favors the clinic. The lower limit describes the largest plausible disadvantage at the chosen confidence level. Prespecify the tolerable deficit using clinical evidence."
   ],
   [
    62.76,
    "Margin = 20 m  •  SD = 50 m",
    "Suppose prior clinical evidence supports a maximum tolerable deficit of twenty metres. Earlier measurements suggest a common standard deviation of fifty metres. The margin reflects a clinical decision. The standard deviation describes variation among people. One cannot stand in for the other."
   ],
   [
    86.09,
    "Expected difference = −5 m",
    "Expect the home program to perform slightly worse. Put minus five on a number line. Mark the unacceptable boundary at minus twenty. Moving left from minus five toward the boundary reduces the gap that protects us against a wrong conclusion."
   ],
   [
    105.69,
    "One-sided α = 0.025",
    "Only an excessive loss is being ruled out. Use a one sided significance level of two and a half percent and eighty percent power. The normal critical values are approximately one point nine six and point eight four two."
   ],
   [
    124.76,
    "2 × 50² × (1.96 + 0.842)²",
    "Square the common standard deviation and double it for two independent groups. Multiply by the squared sum of critical values. We have the numerator. The denominator is the squared distance between the expected difference and the boundary. Work that out before continuing."
   ],
   [
    146.0,
    "Your turn",
    "Home care is expected to score five metres lower. How far is that expected effect from the minus twenty metre boundary?"
   ],
   [
    155.86,
    "−5 − (−20) = 15 metres",
    "Subtract the boundary from minus five. The distance is fifteen metres. This gap enters the squared denominator. Planning with twenty metres instead would assume equal means and underestimate the required size."
   ],
   [
    173.36,
    "39,244 ÷ 225 → 175 per arm",
    "Using full precision gives about a hundred seventy four point four per arm. Round up to a hundred seventy five. With ten percent loss divide by point nine, giving a hundred ninety five recruits per group. Compare both assigned treatment and protocol adherent analyses."
   ],
   [
    194.87,
    "Check your reasoning",
    "Here is a useful exercise. Change just one assumption and predict which way the answer will move. Then check it in the lab. In a real protocol, report both the original assumption and its source."
   ]
  ]
 ],
 [
  206,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Have a pen handy. We will work through a clinical decision, one step at a time. Try the calculation yourself before I show you the answer."
   ],
   [
    15.85,
    "Short course vs standard",
    "Shorter antibiotic courses may reduce side effects. To judge whether cure is preserved, use the same definition and assessment day for both groups. Suppose the standard course cures ninety in every hundred people and the shorter course cures eighty eight."
   ],
   [
    37.17,
    "Clinical question",
    "A short antibiotic course must preserve cure within eight percentage points of standard care. Which effect scale directly matches that margin?"
   ],
   [
    48.84,
    "Absolute risk difference",
    "Subtract the standard cure probability from the short course probability. The unacceptable boundary is minus eight percentage points. A ratio would need a separately justified margin."
   ],
   [
    64.82,
    "Margin = 8 percentage points",
    "A loss of eight cures in a hundred is the proposed boundary for this example. Setting it requires evidence that the active comparator works and that enough benefit would remain. Do not choose an easy margin just to make a smaller study possible."
   ],
   [
    84.36,
    "0.90 × 0.10 = 0.0900",
    "First calculate the control contribution to variance. Multiply point nine by its complement, point one. Repeat for the shorter course. Point eight eight times point one two equals point one zero five six."
   ],
   [
    102.03,
    "0.0900 + 0.1056 = 0.1956",
    "Add the two contributions. For a one sided error probability of two and a half percent and eighty percent power, multiply this sum by about seven point eight five. This is the squared sum of the two normal critical values."
   ],
   [
    121.68,
    "Gap = margin + treatment − control",
    "The denominator uses the expected difference measured from the boundary. Keep the sign. A negative treatment effect uses up part of the allowed deficit. Express the gap as a probability before squaring it in the next step."
   ],
   [
    138.77,
    "Your turn",
    "Expected cure is eighty eight percent versus ninety percent. What gap remains above the unacceptable boundary?"
   ],
   [
    148.48,
    "88 − 90 + 8 = 6 points",
    "The expected difference is minus two points. Its distance from minus eight is six points. Enter zero point zero six in a proportion formula. Check the normal approximation with a score method when cure rates are high."
   ],
   [
    167.61,
    "1.5353 ÷ 0.0036 → 427 per arm",
    "Divide by point zero zero three six and round up to four hundred twenty seven completers per arm. With ten percent loss that becomes four hundred seventy five each. This is a Wald approximation. Verify the result with a score based method, especially when cure is near universal."
   ],
   [
    190.19,
    "Check your reasoning",
    "Take a moment to write down the result, including its units. Could another researcher reproduce it from your notes? Use the worked example below to compare your reasoning, then try the two questions for this lesson."
   ]
  ]
 ],
 [
  199,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. What would you write in the methods section of a study protocol? Let’s use a clinical example to see where the numbers come from."
   ],
   [
    12.16,
    "Two limits  •  one claim",
    "Two exercise programs use different equipment. A clinic wants to offer either one without materially changing function scores. A difference in either direction matters here. Agree in advance that the average difference should lie between minus five and plus five points."
   ],
   [
    32.96,
    "Clinical question",
    "Two therapies are equivalent only within five function points in either direction. What must the confidence interval show?"
   ],
   [
    43.77,
    "Entirely inside both limits",
    "Equivalence requires ruling out a clinically important difference in both directions. Two one sided tests address those boundaries. Failure to detect superiority can simply reflect low precision."
   ],
   [
    60.83,
    "−5 < difference < +5",
    "Start with the lower limit. We need evidence that the new program is not worse by five or more. Then consider the upper limit. We also need evidence that it is not better by five or more. Both tests must succeed together."
   ],
   [
    79.45,
    "Each test α = 0.05",
    "With five percent significance for each one sided test, the matching two sided confidence interval is ninety percent. The normal critical value is about one point six four five. For planning, assume the true mean difference is exactly zero."
   ],
   [
    98.24,
    "80% central power → Z = 1.282",
    "An eighty percent chance of meeting both bounds at the center leaves ten percent in each tail. Use the ninetieth percentile of the normal distribution, about one point two eight two. Using the ordinary eighty percent quantile would give too small a target."
   ],
   [
    117.27,
    "2 × (12 ÷ 5)² × (1.645 + 1.282)²",
    "Use a common standard deviation of twelve and a margin of five. Divide twelve by five and square it. Multiply by two and by the squared sum of our critical values. Rounding upwards gives ninety nine completers per group."
   ],
   [
    135.7,
    "Your turn",
    "Using two tests at five percent each, the ninety percent interval runs from minus three to four. Does it meet the five point equivalence criterion?"
   ],
   [
    149.53,
    "−5 < −3 and 4 < 5",
    "Both ends fall strictly within the prespecified limits. Including zero is compatible with equivalence. Planning at exactly equal means gives more optimistic power than planning near either boundary."
   ],
   [
    165.45,
    "99 ÷ 0.90 = 110 per arm",
    "Ten percent loss takes us to one hundred ten recruits in each arm. Now suppose the true difference is closer to an equivalence limit. Success is less likely. Recalculate joint power for that expected difference before finalizing the protocol."
   ],
   [
    184.26,
    "Check your reasoning",
    "Before you leave, explain the calculation in your own words. Which number came from earlier evidence? Which one was a choice made by the study team? Try the quiz below to check your reasoning."
   ]
  ]
 ],
 [
  211,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Today, I want you to check a study plan with me. Listen for the assumption that matters most. Changing it can change the entire calculation."
   ],
   [
    15.44,
    "Baseline → follow-up",
    "Suppose stronger patients at enrollment tend to retain an advantage after treatment. We compare final grip strength between randomized groups while accounting for where people started. Picture two fitted lines. Their vertical separation at the same baseline value represents the adjusted difference."
   ],
   [
    37.64,
    "Clinical question",
    "A randomized trial compares final grip strength while accounting for baseline grip. Which planning input describes how much baseline may improve precision?"
   ],
   [
    49.7,
    "Baseline to follow-up correlation",
    "Analysis of covariance adjusts the follow up comparison for baseline. A predictive baseline can reduce residual variation. Estimate the correlation from comparable data and check the common slope assumption."
   ],
   [
    66.33,
    "SD = 10 kg  •  target = 4 kg",
    "We expect follow up scores to have a standard deviation of ten kilograms. The target difference is four. For independent groups, divide ten by four and square. That gives six point two five. Start with the unadjusted requirement."
   ],
   [
    86.45,
    "2 × 7.849 × 6.25 ≈ 98.11",
    "At five percent two sided significance and eighty percent power, the squared sum of normal critical values is about seven point eight five. Multiply by two and by six point two five. Keep the unrounded estimate for the adjustment."
   ],
   [
    106.29,
    "Correlation = 0.60",
    "If baseline and follow up scores were unrelated, adjustment would explain little variation. If closely linked, baseline tells us a lot about final scores. Obtain the correlation from similar patients with the same interval between visits and the same measurement protocol."
   ],
   [
    127.1,
    "Residual fraction = 1 − r²",
    "The square of the correlation is the fraction of outcome variance explained in this simple model. Subtract that fraction from one. We multiply by the unexplained part because that is the variation left after adjustment."
   ],
   [
    144.95,
    "Your turn",
    "With correlation point six, what fraction of the unadjusted variance remains in the simple linear model?"
   ],
   [
    153.55,
    "1 − 0.60² = 0.64",
    "Square point six to get point three six explained. Subtract it from one to get point six four remaining. Multiply the unadjusted large sample target by this factor before rounding and checking degrees of freedom."
   ],
   [
    170.1,
    "98.11 × 0.64 → 63 per arm",
    "Multiply before rounding. The result is about sixty two point eight, so allow sixty three complete patients in each group. With ten percent loss recruit seventy each. Verify a common linear slope and check small sample corrections. Overestimating correlation risks an underpowered trial."
   ],
   [
    194.28,
    "Check your reasoning",
    "Here is a useful exercise. Change just one assumption and predict which way the answer will move. Then check it in the lab. In a real protocol, report both the original assumption and its source."
   ]
  ]
 ],
 [
  199,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Imagine you are planning this study with your clinical team. As we work through the example, keep an eye on who gets counted, and why."
   ],
   [
    14.25,
    "Attacks per year at risk",
    "A respiratory clinic follows people with asthma. Someone may have several exacerbations. Specify when a new episode begins and ends. A patient followed for six months contributes half a person year. Two such patients contribute one person year together."
   ],
   [
    34.16,
    "Clinical question",
    "An asthma trial counts repeated attacks while observation times differ. What denominator makes rates comparable?"
   ],
   [
    43.71,
    "Person-time observed",
    "Divide events by time at risk. A patient may contribute several attacks. An analysis of whether any attack occurred loses that information. Check whether repeated events show more variation than a Poisson model allows."
   ],
   [
    61.32,
    "1.2 vs 0.9 attacks per year",
    "Assume the control rate is one point two attacks per person year. The new program is expected to reduce that to point nine. Divide point nine by one point two. The rate ratio is point seven five, a relative reduction of one quarter."
   ],
   [
    81.37,
    "ln(0.75)² ≈ 0.08276",
    "Take the natural log of the rate ratio. It is negative because the treatment rate is lower. Square the log to get approximately zero point zero eight two eight. This represents the squared separation from equal rates on the log scale."
   ],
   [
    100.04,
    "1 ÷ 1.2 + 1 ÷ 0.9 ≈ 1.944",
    "For equal observation time, add the reciprocal rates. Multiply by the squared sum of critical values, about seven point eight five for eighty percent power at five percent two sided significance. The numerator is about fifteen point two six."
   ],
   [
    120.97,
    "15.26 ÷ 0.08276 → 185",
    "Divide by the squared log ratio. We need about a hundred eighty five person years per arm. With one full year per completer that means one hundred eighty five people per arm. Compare that planning exercise with this observed clinic rate."
   ],
   [
    140.48,
    "Your turn",
    "A group reports eighteen attacks over thirty person years. What is its incidence rate?"
   ],
   [
    148.86,
    "18 ÷ 30 = 0.60 per person-year",
    "Divide eighteen by thirty. The result is six tenths of an attack per person year. This rate is not a probability. Plan with expected rates for both groups and realistic observation time."
   ],
   [
    164.33,
    "185 ÷ 0.90 → 206 per arm",
    "If a tenth contribute no follow up, recruit two hundred six per group. Do not inflate again for loss already included in observed time. When some patients have many more attacks than expected, consider a negative binomial model for extra variation."
   ],
   [
    183.01,
    "Check your reasoning",
    "Take a moment to write down the result, including its units. Could another researcher reproduce it from your notes? Use the worked example below to compare your reasoning, then try the two questions for this lesson."
   ]
  ]
 ],
 [
  221,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Have a pen handy. We will work through a clinical decision, one step at a time. Try the calculation yourself before I show you the answer."
   ],
   [
    15.85,
    "Usual care or extra exercise?",
    "A stroke rehabilitation unit enrolls patients one by one. Everyone has consented before the treatment decision. The therapist knows each patient's walking ability and may have strong preferences. How can the research team keep those preferences out of the allocation process?"
   ],
   [
    36.14,
    "Clinical question",
    "A stroke trial enrolls patients before assigning exercise programs. Which rule gives each new participant an independent equal chance?"
   ],
   [
    48.19,
    "Fresh random draw each time",
    "Use a fresh uniform draw for each enrollee. Alternation and birth dates can be predicted. Keep future assignments concealed so recruiters cannot selectively enroll people according to the next treatment."
   ],
   [
    64.99,
    "1 to 50  •  51 to 100",
    "Choose a uniform random integer from one through a hundred, including both ends. There are fifty possible numbers for usual care and fifty for extra exercise. Fifty divided by a hundred gives one half. Each patient gets the same probability."
   ],
   [
    84.57,
    "12 → A  •  84 → B  •  50 → A",
    "Walk through three draws. Twelve means usual care. Eighty four means exercise. Fifty goes to usual care because the boundary includes fifty. Fifty one would go to exercise. Fix that rule in advance so nobody can reinterpret a borderline draw."
   ],
   [
    106.2,
    "20 × 0.50 = 10 expected",
    "For twenty independent participants, multiply twenty by one half. That gives ten expected assignments to each arm across repeated trials. An actual list might contain twelve and eight. Do not switch the final two assignments just to force the totals to match."
   ],
   [
    127.63,
    "0.5 × 0.5 × 0.5 = 0.125",
    "What is the chance that the first three all receive exercise? Multiply one half by itself three times. The answer is one eighth. A streak can happen without anyone interfering. The next person's chance remains one half."
   ],
   [
    146.02,
    "Your turn",
    "Numbers one through fifty assign usual care and fifty one through one hundred assign exercise. The next draw is seventy two after three exercise assignments. What happens?"
   ],
   [
    160.3,
    "1–50 → A       51–100 → B",
    "Seventy two lies in the exercise range. Previous assignments do not change the rule. Short runs and uneven totals are possible. If close balance is needed, choose a restricted method in advance."
   ],
   [
    177.34,
    "A = 2  •  B = 2 in this example",
    "Combine our first three example draws with seventy two. Two people have usual care and two have exercise. This particular balance is a coincidence. Record each approved assignment once. Redrawing when staff dislike the outcome would undermine the protection randomization provides."
   ],
   [
    200.06,
    "Check your reasoning",
    "Try a fresh draw in the randomization lab. Compare your result with mine. What changed by chance, and what stayed fixed by design? For a real trial, keep upcoming assignments concealed in a validated system managed independently of recruiters."
   ]
  ]
 ],
 [
  206,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. What would you write in the methods section of a study protocol? Let’s use a clinical example to see where the numbers come from."
   ],
   [
    12.16,
    "A small two-arm trial",
    "Imagine enrollment stops after only a few weeks. Independent draws could leave a small trial with very unequal numbers. Permuted blocks limit local imbalance while still letting chance determine treatment order. They are useful when recruitment changes over time."
   ],
   [
    32.36,
    "Clinical question",
    "A small trial wants equal allocation after each set of four enrollments. Which method fits?"
   ],
   [
    41.34,
    "Shuffle two A and two B per block",
    "A permuted block keeps the counts fixed and randomizes the order. A completed block of four contains two people in each arm. Independent coin flips cannot guarantee that balance."
   ],
   [
    57.91,
    "4 places = 2 A + 2 B",
    "Start with four blank positions. Choose two positions for usual care. Fill the other two with exercise. This creates balance within each complete block. The order matters because the next eligible patient must receive the next unused assignment."
   ],
   [
    79.05,
    "4 × 3 ÷ 2 = 6 orders",
    "There are four ways to pick the first position for usual care and three remaining choices for the second. Divide by two because switching the two chosen positions gives the same allocation. Six different balanced orders remain. Sample an order uniformly for each new block."
   ],
   [
    99.95,
    "A B B A  •  B A B A",
    "Read the first block from left to right. After four patients there are two per arm. The second block can have a different order. After eight patients, four are in each arm. A new block can also repeat an earlier order by chance."
   ],
   [
    118.35,
    "10 ÷ 4 = 2 blocks + 2 places",
    "Suppose we stop at ten enrollments. Two blocks are complete, but only two assignments in the next block have been used. If both are usual care, the final count is six versus four. Balance is guaranteed only after a complete block."
   ],
   [
    137.47,
    "Your turn",
    "The first three positions in a known block of four are A, B, B. Which assignment completes the block?"
   ],
   [
    146.89,
    "A → B → B → ?",
    "Only one place in group A remains. This predictability is a risk if staff know the block size and previous assignments. Keep the sequence concealed and consider randomly varying the block size in real trials."
   ],
   [
    163.88,
    "Fixed size or concealed sizes?",
    "If recruiters know exactly how each block ends, they may be able to predict treatment. Varying block sizes can reduce predictability, but it does not replace concealment. Generate the sequence independently and release just one assignment after eligibility and enrollment are locked."
   ],
   [
    185.82,
    "Check your reasoning",
    "Try a fresh draw in the randomization lab. Compare your result with mine. What changed by chance, and what stayed fixed by design? For a real trial, keep upcoming assignments concealed in a validated system managed independently of recruiters."
   ]
  ]
 ],
 [
  213,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Today, I want you to check a study plan with me. Listen for the assumption that matters most. Changing it can change the entire calculation."
   ],
   [
    15.44,
    "Two severity groups",
    "A rehabilitation trial includes both mild and severe stroke. Baseline severity predicts recovery. A small trial could have more severe cases in one arm by chance. The team decides to balance treatments separately within two clinically defined severity categories."
   ],
   [
    36.85,
    "Clinical question",
    "A stroke trial wants balance separately among mild and severe cases. Which sequence structure fits?"
   ],
   [
    45.95,
    "Separate blocks per severity",
    "Define severity before treatment assignment. Generate a separate randomized list for each stratum. One shared list can balance total numbers while leaving one arm with more severe cases."
   ],
   [
    60.24,
    "Mild → list 1  •  severe → list 2",
    "Before allocation, measure severity using the prespecified scale. Apply a fixed cutoff. Assign the patient to the appropriate list before revealing treatment. If a score is missing, follow a written rule rather than switching strata after seeing the next assignment."
   ],
   [
    81.38,
    "Mild A B B A  •  Severe B A A B",
    "Imagine the first patient is mild. Take the first mild position, which is A. The next patient is severe. Start the severe list at B. A second severe patient takes the next severe position, A. The mild list has not moved since the first patient."
   ],
   [
    102.69,
    "12 ÷ 4 = 3 complete blocks",
    "Twelve mild cases complete three blocks of four. Each block contributes two patients to each treatment. Multiply three by two. The result is six mild patients in each arm. Keep the severe count separate until the end."
   ],
   [
    121.52,
    "8 ÷ 4 = 2 complete blocks",
    "Eight severe cases complete two blocks. We can now predict the totals without knowing the order inside those blocks. Work out how many severe patients receive each treatment. Then add those numbers to the mild counts to check the entire trial."
   ],
   [
    139.92,
    "Your turn",
    "Twelve mild cases and eight severe cases finish equal blocks of four within severity. How many severe cases enter each arm?"
   ],
   [
    151.39,
    "Mild 6 + 6     •     Severe 4 + 4",
    "Two complete severe blocks each contribute two people to each arm. The mild group contributes six per arm independently. Avoid creating too many small strata because unfinished blocks can still leave imbalance."
   ],
   [
    169.69,
    "6 + 4 = 10 per arm",
    "Each treatment receives six mild and four severe patients. The total is ten per arm. If we add five hospitals as another stratification factor, two severity bands become ten lists. Sparse lists may never finish a block. Plan the analysis to account for stratification."
   ],
   [
    192.08,
    "Check your reasoning",
    "Try a fresh draw in the randomization lab. Compare your result with mine. What changed by chance, and what stayed fixed by design? For a real trial, keep upcoming assignments concealed in a validated system managed independently of recruiters."
   ]
  ]
 ],
 [
  208,
  [
   [
    0,
    "Research Dost",
    "Hello, I’m Research Dost. Imagine you are planning this study with your clinical team. As we work through the example, keep an eye on who gets counted, and why."
   ],
   [
    14.25,
    "One register  •  80 patients",
    "A clinic wants to audit eight records for documented fall prevention advice. The register contains eighty distinct eligible records. Lock the list first. Give each row a unique position, and keep identifying details outside this teaching exercise."
   ],
   [
    33.77,
    "Clinical question",
    "A clinic has eighty eligible records and wants a systematic sample of eight. What inclusive range should produce the random start?"
   ],
   [
    44.64,
    "1 to 10",
    "Divide eighty by eight to obtain an interval of ten. Draw a uniform integer from one through ten. That gives every possible starting position an equal chance. Check the register for recurring patterns."
   ],
   [
    61.4,
    "80 ÷ 8 = 10",
    "Divide the number of eligible records by the sample target. The answer is ten, which gives a whole number interval in this example. Think of the list as eight rows of ten records. Our first draw selects one column in this arrangement."
   ],
   [
    80.02,
    "10 − 1 + 1 = 10 values",
    "Enter a minimum of one and a maximum of ten in the integer generator. Both limits are included. Subtract the lower value from the upper and add one. That gives ten possible starting positions, each with probability one tenth."
   ],
   [
    98.19,
    "Start 7  •  interval 10",
    "Suppose the generator returns seven. Mark record seven in the first row. Move down exactly one row without changing the column. Each move adds ten to the record number. You need only one random draw for this systematic procedure."
   ],
   [
    116.5,
    "7 + (8 − 1) × 10 = 77",
    "To check the last selection, start at seven. Eight selections require seven jumps. Multiply seven by ten and add the starting value. The final record should be seventy seven. If your list runs beyond eighty, revisit the interval or the starting position."
   ],
   [
    138.02,
    "Your turn",
    "The random start is seven. Which record comes next and what does the draw determine?"
   ],
   [
    146.21,
    "7 → 17 → 27 → … → 77",
    "Add the interval of ten each time until you have eight records. This selects records for study. Assigning treatments to enrolled participants is a separate decision. Independent integer draws can repeat unless you explicitly sample without replacement."
   ],
   [
    165.48,
    "8 ÷ 80 = 10% inclusion",
    "Each record has a ten percent chance of inclusion, but selection of one record determines the rest. A repeating ten record pattern could bias a particular draw. Inspect the ordering first. If you want eight different simple random records, shuffle the full list and take eight without replacement."
   ],
   [
    187.19,
    "Check your reasoning",
    "Try a fresh draw in the randomization lab. Compare your result with mine. What changed by chance, and what stayed fixed by design? For a real trial, keep upcoming assignments concealed in a validated system managed independently of recruiters."
   ]
  ]
 ]
]
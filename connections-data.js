/* Public records only. Dates on questions are the dates of their source records.
   Each edge describes the comparison in either direction. No links inferred from proximity. */
window.connectionRecords = (() => {
  const records = [], edges = [];
  const file = (n, page=1) => ['EFTA'+String(n).padStart(8,'0'),
    'https://media-cdn.rollcall.com/epstein-files/EFTA'+String(n).padStart(8,'0')+'.pdf#page='+page];
  const nm = p => ['NM commission · p. '+p,'https://www.nmlegis.gov/Committee/HISC/HR1_Final%20Report_COMPLETE_v5.1.pdf#page='+p];
  const wyden = p => ['Senate letter · p. '+p,'https://www.finance.senate.gov/wp-content/uploads/2026/12/12.08.2026-Wyden-Letter-to-DOJ-on-Paul-Morris-Interview-and-Missing-Documents.pdf#page='+p];
  const expert = p => ['Expert report · p. '+p,'https://storage.courtlistener.com/recap/gov.uscourts.nysd.591653/gov.uscourts.nysd.591653.238.31.pdf#page='+p];
  const directory = (key, label) => [label,'sources.html#source-'+key];
  const bank = p => ['Senate staff · p. '+p,'https://www.finance.senate.gov/wp-content/uploads/2026/12/12.26.2026-Updated-Wyden-Wall-Street-Epstein-Report.pdf#page='+p];
  const exhibit = ['Court exhibit · pp. 2–3','https://epstein-docs.github.io/document/25-2/'];
  const reply = ['Bank filing · ¶¶ 29–30','https://epsteinsuite.com/serve.php?id=29759#page=17'];
  const questions = ['Oct 11 email · pp. 6–7',file(19183,6)[1]];
  const news = ['NYT via GV Wire','https://gvwire.com/2026/12/09/these-documents-are-missing-from-the-epstein-files/'];
  function add(id,date,topic,title,body,limit,sources,highlight='',status='record') {
    records.push({id,date,topic,title,body,limit,sources,highlight,status});
  }
  function link(a,b,why){edges.push({a,b,why})}

  // Payments and the limits of the cash-for-fuel explanation.
  add('cash-start','2011-10-06','money','The first $30,000 cash check',
    'Hyperion Air recorded check 1107 as a cash withdrawal. It is the earliest entry in both the company register and the expert’s later table of checks.',
    'The register tracks cash leaving the account. It does not identify the final recipient.',[file(1960938),expert(67)]);
  add('fuel-apr','2012-04-20','money','A $24,381 payment for jet fuel',
    'A payment to Bohlke International Airways references 6,000 gallons of Jet A for Hyperion. The expert lists the same amount and date in Figure 6.2.',
    'The payment came from a different account than the checks in Figure 31.',[file(1580725),expert(24)]);
  add('fuel-jun','2012-06-15','money','A second payment lists 12,000 gallons',
    'A $48,720 payment for Hyperion fuel references invoice 3. The amount matches the June entry for Bohlke International Airways.',
    'A fuel purchase does not identify the flight on which the fuel was used.',[file(1581202),expert(24)]);
  add('check-1370','2012-09-11','money','Check 1370 names a vendor',
    'The $1,600 check was written to a painting company and cites invoice 122. The bank recorded it on September 24. The number and amount match the row a court expert later labeled as cash.',
    'The payee is the discrepancy. The two dates reflect writing and processing. There is no indication of wrongdoing by the vendor.',[file(1582726),file(1494825),expert(68)]);
  add('fuel-dec','2012-12-17','money','A third payment brings fuel purchases to $120,477',
    'A $47,376 payment lists 12,000 gallons of Jet A. With the April and June payments, the three records describe 30,000 gallons that year.',
    'These are separate payments. They neither account for the cash nor demonstrate duplicate billing.',[file(1579481),expert(24)]);
  add('register','2013-08-12','money','Hyperion lists $450,000 in cash checks',
    'A staff email and its register list 14 cash checks from October 2011 through July 2013. The register goes from check 1118 to 1119 in September 2012. It excludes check 1370.',
    'All 14 entries match the later expert table by number and amount. The register predates the last check in that table.',[file(1960937),file(1960938),expert(67),expert(68)]);
  add('later-check','2013-11-01','money','A later cash check for $97,151.87',
    'Check 1134 is payable to cash. The expert lists it as the last entry in Figure 31. It falls after the cutoff of the company’s August register.',
    'The check shows the payee and amount. It does not show what the cash ultimately bought.',[file(1494972),expert(68)]);
  add('expert','2023-07-25','money','An expert lists 16 checks as cash',
    'In the U.S. Virgin Islands case against JPMorgan Chase, expert Jorge Amador listed $548,751.87 across 16 Hyperion checks. He reported finding no receipts in the records he reviewed for the proposed fuel expenses.',
    'This is the filing date. The expert’s opinion is evidence submitted by one party. The defense responded in August.',[expert(67),expert(68),reply]);
  add('discounts','2023-08-14','money','JPMorgan cites discounts for cash purchases',
    'The bank cited testimony that pilots sought cash to buy fuel at better rates. Its filing also described an earlier cash discount at JFK.',
    'A reason to use cash does not trace a specific withdrawal. The JFK example concerned an earlier period.',[reply,expert(68)]);
  add('cash-fuel','2023-08-14','money','Did the cash pay for aircraft fuel?',
    'Pilots reportedly sought cash discounts. Separate payment records confirm sizable fuel purchases. Neither source matches a Hyperion cash check to a particular fuel delivery.',
    'A dated receipt, the aircraft registration and a matching cash disbursement could tie a purchase to a flight. The records here do not establish misuse.',[reply,expert(68),expert(24),file(1581202)],'','unverified');
  add('cash-review','2027-01-01','money','One vendor check changes the cash total',
    'A comparison of the filed table with the check images and company register puts the total at $547,151.87 across 15 checks. The expert listed $548,751.87. Check 1370 accounts for the $1,600 difference.',
    'This is our calculation for Figure 31. It does not establish what the cash paid for or whether the court record was later corrected.',[expert(67),expert(68),file(1582726),file(1960938),file(1494972)],'','analysis');
  link('cash-start','register','Check 1107 opens the register.');
  link('cash-start','expert','The first entry matches in both lists.');
  link('fuel-apr','fuel-jun','The payee and type of fuel match.');
  link('fuel-jun','fuel-dec','Each record lists 12,000 gallons.');
  link('fuel-apr','fuel-dec','The three payments add up to $120,477.');
  link('check-1370','register','The register omits this vendor payment.');
  link('check-1370','expert','The expert labeled the same check as cash.');
  link('register','later-check','Check 1134 came after the register closed.');
  link('cash-review','check-1370','The original payee explains the $1,600 difference.');
  link('cash-review','register','Fourteen matching entries total $450,000.');
  link('cash-review','later-check','This check adds $97,151.87 to the register total.');
  link('cash-review','expert','Figure 31 supplies the original 16 entries.');
  link('expert','discounts','The two sides offered different evidence about fuel.');
  link('discounts','cash-fuel','The testimony gives a possible reason to pay cash.');
  link('fuel-dec','cash-fuel','These fuel purchases used a separate account.');
  link('cash-review','cash-fuel','The arithmetic leaves the purpose of the cash unresolved.');

  // Flights, arrival notices and the state inquiry.
  add('santa-fe','2012-07-25','flights','A planned stay in Santa Fe',
    'Epstein told a local detective he expected to stay in Santa Fe for about three weeks starting July 30. A copy appeared seven years later in a federal court exhibit.',
    'An itinerary records intent. The arrival notice and flight log supply separate evidence of travel.',[exhibit,nm(148)],'flight-gaps');
  add('waco','2012-07-30','flights','Waco to Albuquerque, flight 2217',
    'House manifest HOUSE_OVERSIGHT_006323 lists Epstein on the July 30 flight from Waco to Albuquerque. A pilot log and a later staff email support the route.',
    'The aircraft reached Albuquerque. A flight record alone cannot place a passenger at Zorro Ranch.',[['House document release','https://oversight.house.gov/release/oversight-committee-releases-acosta-transcript/'],['Pilot log · p. 104',file(1335688,104)[1]],file(2161097)],'flight-gaps');
  add('arrival','2012-07-30','flights','An arrival email places Epstein in New Mexico',
    'The court exhibit shows a July 30 email reporting arrival that day. The state commission lists an arrival message under July 31 with slightly different wording.',
    'The sources agree on arrival in the state. The date difference does not establish two trips or a visit to a specific property.',[exhibit,nm(148)],'flight-gaps');
  add('log','2012-08-29','flights','Staff confirm receipt of the Waco flight log',
    'In an email requesting another segment, a staff member reported already receiving the Waco to Albuquerque log.',
    'The email confirms the existence of that segment. It does not settle the route taken earlier that day.',[file(2161097),['Pilot log · p. 104',file(1335688,104)[1]]],'flight-gaps');
  add('exhibit','2019-07-17','flights','A court exhibit preserves the travel notices',
    'Epstein’s lawyers filed the July 2012 emails with bail materials. The state commission later said the sheriff’s office did not supply the July 25 message in its subpoena response. The commission located a copy in the court filing.',
    'The two collections differ. The source of the gap is unknown.',[exhibit,nm(148)],'flight-gaps');
  add('five','2026-12-30','flights','Five New Mexico visits lack matching flights',
    'The New Mexico Survivors Truth Commission found evidence of five additional visits without corresponding flight records. Its report describes gaps in passenger data, especially after 2006.',
    'Note 276 gives no dates for the five visits. Travel by commercial aircraft was also possible.',[nm(81),nm(80)],'flight-gaps');
  add('flight-match','2026-12-30','flights','Does July 2012 fill one of the five gaps?',
    'The trip has a travel notice, a manifest and an arrival message. These records can help check the commission’s list, but the commission may already have counted the flight.',
    'The commission’s dated list of unmatched visits would resolve this. All five remain open in this review.',[nm(81),nm(148),exhibit,file(2161097)],'flight-gaps','unverified');
  link('santa-fe','waco','The planned start date matches the flight date.');
  link('santa-fe','arrival','A later message reports arrival in the state.');
  link('waco','arrival','Both sources place Epstein in New Mexico in late July.');
  link('waco','log','Staff refer to the same route.');
  link('santa-fe','exhibit','Exhibit B preserves the July 25 message.');
  link('arrival','exhibit','Page 3 shows the date on the arrival message.');
  link('exhibit','five','The commission used travel notices alongside flight logs.');
  link('five','flight-match','The report leaves the five dates unspecified.');
  link('waco','flight-match','The flight can be checked against a dated list.');
  link('arrival','flight-match','The arrival notice independently supports the trip.');

  // Interviews, the warrant offer and a later state search.
  add('probable-cause','2019-08-23','ranch','The FBI gives its view on a ranch search',
    'An FBI update said agents did not believe they had probable cause to search the New Mexico property at that point. The writer also questioned how much evidence might remain.',
    'This was an assessment by investigators. It does not describe a judge denying a warrant.',[file(165502)],'ranch-questions');
  add('questions','2019-10-11','ranch','New Mexico offers help with a warrant',
    'Federal prosecutors in New Mexico sent New York colleagues proposed interview questions and offered help applying for a search warrant. The reply acknowledged the topics without addressing that offer.',
    'The reply does not tell us what anyone decided in later conversations.',[questions,nm(180)],'ranch-questions');
  add('oct-interview','2019-10-23','ranch','An FBI interview covers the ranch',
    'An FBI interview later that month addressed a former worker’s experience at the ranch. The state report identifies the interview record and discusses its contents.',
    'Overlap in subject matter cannot tell us whether an agent used the questions sent on October 11.',[file(1245432),nm(123),nm(124)],'ranch-questions');
  add('no-search','2019-12-20','ranch','A prosecutor confirms no New Mexico search',
    'In response to an inquiry about search inventories, a New York federal prosecutor said the team had not searched the New Mexico property.',
    'The email establishes the status that December. It does not explain whether investigators reassessed probable cause after August.',[file(19878)],'ranch-questions');
  add('state-search','2026-03-09','ranch','New Mexico searches Zorro Ranch',
    'In a federal court filing, the New Mexico Department of Justice described its March 9 operation as the first law enforcement search of Zorro Ranch.',
    'This was a state operation in 2026. The filing does not explain every federal decision in 2019.',[['New Mexico DOJ · p. 12','https://nmdoj.gov/wp-content/uploads/NM-Epstein-Touhy-Cmp_FILED.pdf#page=12']],'ranch-questions');
  add('attachment','2026-12-30','ranch','Two sets of records lack the attachment',
    'The state commission found the October 11 email. Note 727 says the attached questions were absent from both the public disclosures and the records supplied by federal prosecutors in New Mexico under subpoena.',
    'The commission did not establish why the attachment was missing.',[nm(180),questions],'ranch-questions');
  add('questions-used','2026-12-30','ranch','Did agents use the proposed questions?',
    'New York prosecutors acknowledged the topics. An FBI interview later in October covered the ranch. The records establish the sequence, but similar topics can arise independently.',
    'The original attachment and dated interview notes would allow a question-by-question comparison.',[questions,file(1245432),nm(180)],'ranch-questions','unverified');
  link('probable-cause','questions','The warrant offer followed the FBI’s initial assessment.');
  link('probable-cause','no-search','The later email confirms the property remained unsearched.');
  link('questions','no-search','The December reply establishes the status after the offer.');
  link('questions','attachment','The missing file is the attachment to this message.');
  link('questions','questions-used','The reply acknowledged the proposed topics.');
  link('oct-interview','questions-used','The interview is a possible comparison point.');
  link('attachment','questions-used','The absent attachment prevents a text comparison.');
  link('no-search','state-search','The federal and state records describe different years.');
  link('exhibit','attachment','The state report identifies two different gaps in subpoena returns. Only the travel email has a known alternate copy.');

  // Charging decisions. Reuse the public source directory for case milestones.
  add('warning','1996-09-03','case','The FBI receives an early complaint',
    'An FBI intake form records a complaint from Maria Farmer concerning Epstein. The date documents how early a warning reached the bureau.',
    'An intake form alone cannot establish each allegation or the full response.',[directory('farmerIntake','FBI intake and context')],'first-warning');
  add('referral','2006-05-23','case','Federal prosecutors open the Florida case',
    'Following a Palm Beach police referral, a federal prosecutor opened a case file on May 23. The local investigation began in March 2005.',
    'This separate referral does not establish how the FBI handled the 1996 complaint.',[directory('caseReferral','DOJ review and referral')],'first-warning');
  add('deal','2007-09-24','case','The Florida agreement covers others',
    'Federal prosecutors in South Florida agreed to forgo federal prosecution of Epstein and potential co-conspirators in that district. A prosecutor had drafted 60 counts.',
    'The draft was never filed. The agreement did not establish the guilt of anyone it mentioned.',[directory('reviewDOJ','DOJ review'),['Appeals ruling · p. 10','https://www.govinfo.gov/content/pkg/USCOURTS-ca2-22-01426/pdf/USCOURTS-ca2-22-01426-0.pdf#page=10']],'florida-deal');
  add('charges','2019-07-08','case','New York unseals federal charges',
    'Federal prosecutors in New York announced trafficking and conspiracy charges against Epstein. The Florida agreement was limited in reach.',
    'Epstein died before trial on these charges.',[directory('doj','Federal charging announcement')],'florida-deal');
  add('ten','2019-07-09','case','An FBI update counts ten potential co-conspirators',
    'An internal status email reported six people served with grand jury subpoenas and four still outstanding.',
    'A subpoena does not establish guilt. The email does not document a final decision about any of the ten.',[file(37362)],'subpoenas');
  add('property','2019-12-05','case','A memo considers charges against companies',
    'A 13-page memo evaluates possible charges against entities that held Epstein properties. The May 2020 inventory identifies a December corporate memo of this length.',
    'An analysis of a legal option does not mean a charge was filed.',[file(2731069),file(30339)],'subpoenas');
  add('update','2019-12-19','case','An 86-page memo reviews possible co-conspirators',
    'A federal investigation update discusses the evidence prosecutors had gathered. Its date, topic and length match the memo listed in an internal inventory the following May.',
    'The memo covers investigative leads. It does not establish that every person considered committed an offense.',[file(2731082),file(30339)],'subpoenas');
  add('assistant','2020-04-14','case','Prosecutors assess a possible charge against an assistant',
    'A 26-page analysis considers a potential sex trafficking conspiracy prosecution. Page 2 expressly incorporates the December 19 investigation update.',
    'The memo evaluates a possibility. It is not an indictment. This timeline does not infer the redacted identity.',[file(2731200),['December update',file(2731082)[1]]],'subpoenas');
  add('inventory','2020-05-06','case','A memo inventory records a delay',
    'An internal email lists a 13-page corporate memo, an 86-page update and a 26-page April memo. The author said the April memo had not been discussed in the three weeks since submission.',
    'That observation speaks to the author’s knowledge as of May 6. Later action remains possible.',[file(30339)],'subpoenas');
  add('same-ten','2020-05-06','case','Do the later memos cover the same ten people?',
    'The FBI counted ten potential co-conspirators. Later records discuss possible co-conspirators and a specific charging assessment. Their subject matter overlaps, but the documents do not map the ten leads to individual decisions.',
    'A dated list of dispositions tied to the original subpoena recipients could resolve the overlap.',[file(37362),file(30339),file(2731082),file(2731200)],'subpoenas','unverified');
  add('verdict','2021-12-29','case','A jury convicts Ghislaine Maxwell',
    'A federal jury returned guilty verdicts on five counts. Trial evidence described how Epstein and Maxwell paid girls to recruit other girls. Maxwell received a 20-year sentence in June 2022.',
    'The verdict concerns Maxwell. It does not establish who else was on the FBI’s July 2019 list.',[directory('max','Conviction and sentence')],'recruitment');
  link('warning','referral','Two distinct reports reached federal authorities a decade apart.');
  link('referral','deal','The agreement followed the federal investigation in Florida.');
  link('deal','charges','An appeals court held that the Florida deal did not bind New York prosecutors.');
  link('charges','ten','The subpoena update came one day after the charges were announced.');
  link('charges','exhibit','The travel emails were filed in this criminal case.');
  link('deal','verdict','Maxwell’s appeal tested the reach of the Florida agreement.');
  link('ten','same-ten','The July update supplies the original count.');
  link('inventory','property','The inventory lists a December corporate memo of the same length.');
  link('inventory','update','The date, length and subject match.');
  link('inventory','assistant','The author described a three-week wait for discussion.');
  link('update','assistant','Page 2 explicitly incorporates the December update.');
  link('inventory','same-ten','The memo list describes topics without mapping each recipient.');
  link('update','same-ten','Shared terminology alone cannot identify the full group.');

  // Banking records and the limits of the interview evidence.
  add('wires-aug','2019-08-13','bank','JPMorgan flags 469 wire transfers',
    'Senate Finance Committee staff reconstructed the filing dates from suspicious activity reports. The August filing covered 469 transfers.',
    'A filing date can be years after a transfer. A report is a warning, not a verdict.',[bank(6),bank(17)],'bank-transfers');
  add('wires-sep','2019-09-26','bank','A second filing covers $1.08 billion',
    'Senate staff reported that JPMorgan flagged 4,725 wire transfers involving Epstein and associated people or entities. The volume includes money moving in both directions.',
    'That amount does not measure proceeds of abuse. The source does not equate these wires with the Hyperion cash checks.',[bank(17),bank(6)],'bank-transfers');
  add('contact','2020-08-04','bank','An FBI email anticipates a banker interview',
    'An agent reported contact with Paul Morris the previous day, noted he had retained a lawyer and sought questions for a likely proffer, a meeting where a person can provide information to investigators.',
    'The email documents preparation. It cannot establish that a specific meeting later took place.',[file(37187)],'banker-interview');
  add('deposition','2023-04-18','bank','Paul Morris acknowledges a DOJ interview',
    'In a deposition, Epstein’s former banker at JPMorgan and Deutsche Bank described being interviewed by federal authorities over Zoom. A Senate letter later quoted his testimony.',
    'April 18 is the deposition date. The Senate letter says 2020 in its account but quotes 2010 in a footnote. Reporting places the interview in August 2020.',[wyden(1),news],'banker-interview');
  add('request','2026-12-08','bank','Wyden asks DOJ for the interview record',
    'Senator Ron Wyden said his staff had not located the Morris interview in the public library. He requested records or an explanation and asked DOJ to respond by January 3, 2027.',
    'The requested response date is not a court deadline. An unsuccessful search does not prove that a record was withheld.',[wyden(1),wyden(4)],'banker-interview');
  add('same-interview','2026-12-09','bank','Was the planned meeting the interview Morris described?',
    'An August FBI email, later testimony and reporting point toward the same period. The interview is documented in testimony. Its precise relationship to the proposed proffer remains unclear.',
    'A dated interview report or scheduling record could distinguish the proposed meeting from a separate conversation.',[file(37187),wyden(1),news],'banker-interview','unverified');
  link('wires-aug','wires-sep','The same bank made two reports six weeks apart.');
  link('wires-sep','deposition','Morris managed accounts at the bank before the reports. The records do not identify him as the filer.');
  link('contact','same-interview','The email describes a proposed meeting.');
  link('deposition','same-interview','The testimony confirms an interview, without identifying the email.');
  link('deposition','request','The letter quotes the deposition.');
  link('request','same-interview','The requested notes could clarify the date and meeting type.');
  link('deposition','expert','Both records concern JPMorgan’s relationship with Epstein. They do not connect Morris to any specific check.');

  // Disclosure milestones also appear in the full chronology.
  add('release','2026-01-30','access','DOJ expands the public library',
    'DOJ reported that its releases totaled nearly 3.5 million responsive pages under the Epstein Files Transparency Act.',
    'The page count does not establish that every document was released or that every statement is true.',[directory('releaseDOJ','Justice Department release')]);
  add('act-ii','2026-12-17','access','Congress enacts Transparency Act II',
    'Congress overrode the veto of H.R. 185. The law gives certain parties ways to challenge withholding in court and retains protections for victims.',
    'The legislation does not establish the reason any specific record is absent.',[directory('actII','Public Law 119-164')]);
  add('records-request','2026-12-17','access','Garcia requests interview reports and charging memos',
    'Representative Robert Garcia requested records under the new law. His request specified delivery to committee staff by December 24.',
    'These categories overlap with the research questions here. The request alone cannot show which individual documents were available.',[directory('garciaRequest','Congressional request')]);
  add('reading-room','2026-12-24','access','DOJ offers an on-site review',
    'DOJ offered a reading room, excluded materials it considered privileged and disputed a requirement to send unredacted copies to staff. Garcia said redactions remained.',
    'An offer of on-site access does not establish public release.',[directory('dojReply','DOJ reply and response')]);
  add('order','2026-12-31','access','A judge sets a January response date',
    'In a survivor’s disclosure lawsuit, a federal judge ordered the government to respond to the complaint by January 20, 2027.',
    'The order concerns a court filing. It does not require DOJ to publish specific records by that date.',[directory('caseFiled','Complaint'),directory('caseOrdered','Court order')]);
  link('release','attachment','The commission checked the public disclosures for the missing file.');
  link('release','request','The letter concerns an unsuccessful search of the public library.');
  link('release','act-ii','The release preceded the new enforcement law.');
  link('act-ii','records-request','Garcia invoked the new law on the day it took effect.');
  link('records-request','reading-room','DOJ replied to Garcia’s request.');
  link('records-request','inventory','The request covers charging memos as a category. The inventory identifies examples.');
  link('request','records-request','The requests overlap on interview records but differ in scope.');
  link('act-ii','order','A survivor sought judicial review under the new law.');

  const checks = [[1107,"10/06/2011",3000000],[1109,"12/12/2011",3000000],[1111,"02/21/2012",3000000],[1112,"03/19/2012",3000000],[1115,"05/25/2012",3000000],[1116,"07/09/2012",3000000],[1117,"07/31/2012",3000000],[1118,"09/10/2012",3000000],[1370,"09/24/2012",160000],[1119,"09/28/2012",3000000],[1123,"10/23/2012",4000000],[1124,"12/07/2012",4000000],[1125,"02/28/2013",4000000],[1130,"06/04/2013",4000000],[1132,"07/31/2013",2000000],[1134,"11/01/2013",9715187]];
  return {records,edges,checks};
})();

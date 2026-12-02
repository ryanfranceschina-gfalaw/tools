""""Do I Have a Case?" and the "What Happens If" guides.

/resources/do-i-have-a-case explains, in general terms, what a lawyer looks at before taking a
civil rights case, and links the guides. /resources/what-happens-if/<slug> answers the questions
visitors most often ask the Ask GFA chat. The chat's case screener (assets/chat/chat.js) links here.

Verified in Lexis Protege, December 2, 2026 (notes in the session record). General information only:
no outcome promises, no merits opinions, no comparisons (Rules 7.01, 7.02). Re-verify after each
legislative session and when the Supreme Court or Fifth Circuit changes the law.
"""
BASE = '/resources/what-happens-if'
HUB = '/resources/do-i-have-a-case'
REVIEWED = 'December 2026'
PUBLISHED = '2026-12-02'

CRIM_CTA = ('<div class="cl-cta"><h2>Charged with a crime?</h2><p>GFA LAW criminal cases start with a $350 consultation with an attorney, after a detailed intake. '
            'Criminal defense starts at $4,000 for misdemeanors and $7,500 for felonies (posted December 1, 2026, honored for engagements signed through February 28, 2027). '
            'GFA LAW attorneys are not court-appointed counsel.</p><div class="btns"><a class="btn" href="/criminal">See fees and start the intake</a></div></div>')
CIV_CTA = ('<div class="cl-cta"><h2>Want a lawyer to look at it?</h2><p>Civil matters start with a flat $350 Written Legal Review: an attorney reviews what you send and answers in writing. '
           'If the firm cannot take your matter, the fee is refunded in full. Paying for a review does not mean the firm has agreed to take your case.</p>'
           '<div class="btns"><a class="btn" href="/civil">Start a Written Legal Review</a><a class="btn ghost" href="' + HUB + '">Do I have a case?</a></div></div>')

G = []

G.append(dict(
 slug='police-did-not-read-me-my-rights', q='the police did not read me my rights?', short='No Miranda Warnings', cta='crim',
 desc='What happens if police do not read you your Miranda rights in Texas: the charge is not dismissed, but statements from custodial interrogation can be kept out of evidence. You cannot sue over the warnings alone.',
 lede='Your case is not thrown out just because no one read you your rights. The usual remedy is narrower: statements you made while in custody and being questioned may be kept out of evidence. A missing warning is also not a basis for a lawsuit by itself.',
 secs=[
  ('When warnings are required', '<p>Miranda warnings are required only for <b>custodial interrogation</b>: questioning by police after you are under arrest or otherwise held in a way a reasonable person would see as similar to an arrest. If you were not in custody, or you were not being questioned, no warning was required. Statements you volunteer on your own, without being asked, are generally not excluded even if you are under arrest.</p>'),
  ('What happens to the case', '<p>If police questioned you in custody without the required warnings, the remedy is that the prosecution generally cannot use those statements to prove guilt. The charge itself is not dismissed for that reason. The State can still try the case with other evidence: video, witnesses, test results, and anything found in a lawful search.</p>'
   '<p>Texas adds its own rules. Under Code of Criminal Procedure article 38.22, an oral statement made during custodial interrogation is generally admissible only if it was electronically recorded, the warnings were given on the recording, and you knowingly, intelligently and voluntarily waived your rights. Your defense lawyer will check each requirement.</p>'),
  ('Can I sue because they did not read me my rights?', '<p>No, not for that alone. In <i>Vega v. Tekoh</i> (2022), the Supreme Court held that a Miranda violation does not support a civil rights lawsuit under 42 U.S.C. 1983. The protection is enforced in the criminal case, by keeping the statements out. If something more happened, such as force, an arrest without probable cause, or a search without a warrant, that is a different question. See <a href="' + HUB + '">Do I have a case?</a></p>'),
  ('What to do now', '<ul><li>Do not discuss the case with police, on jail phones or on social media. Say, "I am going to remain silent. I want a lawyer."</li><li>Write down when you were arrested, when questioning started, and what was said, while you remember it.</li><li>Tell your defense lawyer about every conversation you had with officers, recorded or not.</li></ul>')],
 sources='U.S. Const. amend. V; Tex. Code Crim. Proc. arts. 38.22, 2B.0202; <i>Vega v. Tekoh</i>, 597 U.S. 134 (2022); <i>Wexler v. State</i>, 625 S.W.3d 162 (Tex. Crim. App. 2021); <i>United States v. Sanchez</i>, 449 F.2d 204 (5th Cir. 1971).',
 related=['charges-were-dropped-can-i-sue', 'police-entered-my-home-without-a-warrant', 'i-missed-my-court-date']))

G.append(dict(
 slug='an-officer-was-rude-or-cursed-at-me', q='an officer was rude, cursed at me or threatened me?', short='A Rude or Abusive Officer', cta='civ',
 desc='What happens if a police officer is rude, curses at you, insults you or threatens you in Texas: words alone usually are not a civil rights violation, but retaliation for your speech can be. How to file a complaint.',
 lede='Being insulted, cursed at or threatened by an officer is wrong, and you can complain about it. Under federal law in Texas, though, words alone are usually not enough for a civil rights lawsuit. What the officer did matters more than what the officer said.',
 secs=[
  ('Words alone', '<p>The Fifth Circuit, the federal appeals court for Texas, has long held that verbal abuse by an officer, including insults, profanity and threats, does not by itself violate the Constitution or support a lawsuit under 42 U.S.C. 1983. Courts have dismissed claims where the only harm was what an officer said, with no force, arrest or other action.</p>'),
  ('When it can become a case', '<p>The picture changes when the officer <b>does</b> something. Examples include using force, arresting or citing you, searching you, or seizing your property. If an officer took action against you because of something you said, wrote or recorded, that may be First Amendment retaliation. A retaliation claim generally requires that you were engaged in protected activity, that the officer\'s action would deter a person of ordinary firmness from continuing, and that the action was substantially motivated by your protected activity. The First Amendment protects a great deal of verbal criticism of police.</p>'),
  ('Filing a complaint', '<p>You can file a complaint with the officer\'s department. For many Texas officers, a complaint must be in writing and signed by the person making it, and the officer must receive a copy before discipline can be imposed (Government Code 614.022 and 614.023). If you also have a criminal case, talk to your lawyer before you write anything, because what you write can be used in that case.</p>'),
  ('What to do now', '<ul><li>Save any video and write down the officer\'s name, badge number, agency, and the date, time and place.</li><li>Request the body camera video with our free <a href="/tools/texas-public-records-request">Public Records Request Generator</a>.</li><li>If force, an arrest or a search was involved, see <a href="' + HUB + '">Do I have a case?</a></li></ul>')],
 sources='42 U.S.C. 1983; Tex. Gov\'t Code 614.022, 614.023; <i>Bender v. Brumley</i>, 1 F.3d 271 (5th Cir. 1993); <i>Siglar v. Hightower</i>, 112 F.3d 191 (5th Cir. 1997); <i>Robertson v. Plano City</i>, 70 F.3d 21 (5th Cir. 1995); <i>Keenan v. Tejeda</i>, 290 F.3d 252 (5th Cir. 2002).',
 related=['charges-were-dropped-can-i-sue', 'i-waited-too-long-to-sue', 'police-entered-my-home-without-a-warrant']))

G.append(dict(
 slug='charges-were-dropped-can-i-sue', q='my charges were dropped? Can I sue?', short='Dropped Charges', cta='civ',
 desc='What happens if your criminal charges are dropped or dismissed in Texas: can you sue for false arrest or malicious prosecution? Probable cause, the two-year deadline, and the effect of a conviction.',
 lede='Maybe, but a dismissal alone does not prove the arrest was unlawful. Prosecutors drop cases for many reasons. A lawsuit depends on whether officers lacked a legal basis for what they did, and the deadline may already be running.',
 secs=[
  ('False arrest: the question is probable cause', '<p>A false arrest claim under 42 U.S.C. 1983 requires showing the officer lacked probable cause. Probable cause exists when the facts known to the officer at the moment of arrest would let a reasonable person conclude that a crime was being or had been committed. If there was probable cause for <b>any</b> offense, even one different from the charge the officer chose, the false arrest claim generally fails (<i>Devenpeck v. Alford</i>, 2004).</p>'),
  ('Malicious prosecution', '<p>A Fourth Amendment malicious prosecution claim requires, among other things, that the prosecution ended without a conviction. Since <i>Thompson v. Clark</i> (2022), a dismissal is enough for that part; you do not have to show the dismissal proved your innocence. You still must show that the charges lacked probable cause and that you were seized because of them, and officers can raise qualified immunity.</p>'),
  ('The clock may already be running', '<p>In Texas, Section 1983 claims generally must be filed within two years. For false arrest, the clock usually starts when you are held under legal process, such as when you go before a magistrate, not when the charges are later dropped (<i>Wallace v. Kato</i>, 2007). Do not wait for the criminal case to end before talking to a civil rights lawyer. See <a href="' + BASE + '/i-waited-too-long-to-sue">deadlines to sue</a>.</p>'),
  ('If you pleaded guilty or were convicted', '<p>You generally cannot bring a claim that would necessarily mean an existing conviction is invalid, unless the conviction is first reversed, expunged or otherwise set aside (<i>Heck v. Humphrey</i>, 1994). Courts apply this rule to false arrest claims. A plea, even to a minor charge, can end a civil claim, so talk to a civil rights lawyer before accepting a plea deal.</p>'),
  ('Clearing your record', '<p>A dismissed charge may be eligible for expunction. Check with our free <a href="/tools/record-clearing-checker">Record Clearing Checker</a>.</p>')],
 sources='42 U.S.C. 1983; Tex. Civ. Prac. &amp; Rem. Code 16.003; <i>Devenpeck v. Alford</i>, 543 U.S. 146 (2004); <i>Thompson v. Clark</i>, 596 U.S. 36 (2022); <i>Wallace v. Kato</i>, 549 U.S. 384 (2007); <i>Heck v. Humphrey</i>, 512 U.S. 477 (1994); <i>Deville v. Marcantel</i>, 567 F.3d 156 (5th Cir. 2009); <i>Sappington v. Bartee</i>, 195 F.3d 234 (5th Cir. 1999).',
 related=['i-waited-too-long-to-sue', 'an-officer-was-rude-or-cursed-at-me', 'police-did-not-read-me-my-rights']))

G.append(dict(
 slug='i-refused-a-breath-or-blood-test', q='I refuse a breath or blood test in Texas?', short='Refusing a DWI Test', cta='crim',
 desc='What happens if you refuse a breath or blood test after a DWI arrest in Texas: 180-day or two-year license suspension, the 15-day deadline to request an ALR hearing, refusal used at trial, and blood search warrants.',
 lede='Refusing a breath or blood test after a DWI arrest triggers an automatic license suspension, the refusal can be used against you at trial, and police can still seek a warrant for your blood. You have only 15 days to fight the suspension.',
 secs=[
  ('Your license', '<p>For a refusal, the Department of Public Safety suspends your license for <b>180 days</b>. The suspension is <b>two years</b> if your driving record shows one or more alcohol or drug related enforcement contacts in the 10 years before the arrest (Transportation Code 724.035).</p>'),
  ('The 15-day deadline', '<p>You can contest the suspension at an administrative license revocation (ALR) hearing, but DPS must <b>receive</b> your request no later than the 15th day after you receive notice of the suspension. If the notice was mailed, it is treated as received on the fifth day after mailing. If you do not request a hearing, the suspension takes effect on the 40th day after notice. A timely request puts the suspension on hold until the judge decides (Transportation Code 724.033, 724.035, 724.041).</p>'),
  ('At trial', '<p>Your refusal can be introduced into evidence at your criminal trial (Transportation Code 724.061). Before asking for a specimen, the officer must tell you, orally and in writing, that a refusal may be used against you and that the officer may seek a warrant (724.015).</p>'),
  ('Search warrants for blood', '<p>Refusing does not end the matter. Officers may apply to a magistrate for a search warrant to draw your blood, and a warrant requires a sworn affidavit showing probable cause (Code of Criminal Procedure 18.01, 18.02). Without a warrant, an officer generally may not require a specimen unless there are exigent circumstances (Transportation Code 724.012). Whether a warrant or blood draw was valid is a common issue in DWI defense.</p>'),
  ('What to do now', '<ul><li>Find the date you received the suspension notice and count 15 days. Do not miss it.</li><li>Keep the notice, your bond paperwork and any property receipts.</li><li>Read our guide to <a href="/resources/texas-criminal-charges/dwi">DWI in Texas</a>.</li></ul>')],
 sources='Tex. Transp. Code 524.001, 724.012, 724.015, 724.033, 724.035, 724.041, 724.061; Tex. Code Crim. Proc. arts. 18.01, 18.02; <i>Tex. Dep\'t of Pub. Safety v. Alford</i>, 209 S.W.3d 101 (Tex. 2006).',
 related=['i-missed-my-court-date', 'police-did-not-read-me-my-rights', 'police-entered-my-home-without-a-warrant']))

G.append(dict(
 slug='i-missed-my-court-date', q='I missed my court date?', short='A Missed Court Date', cta='crim', urgent=True,
 desc='What happens if you miss a court date in Texas: bond forfeiture, an arrest warrant (capias), and a separate bail jumping charge that can be a felony. What to do right away.',
 lede='Missing court is serious and needs attention today. The court can forfeit your bond and issue a warrant for your arrest, and the State can file a separate charge for failing to appear. Acting quickly, with a lawyer, gives you the most options.',
 secs=[
  ('Bond forfeiture and a warrant', '<p>When a defendant on bond does not appear, the judge calls the defendant\'s name at the courthouse door and, if the defendant does not appear within a reasonable time, enters a judgment forfeiting the bond against the defendant and any sureties (Code of Criminal Procedure 22.01, 22.02). The bonding company is notified. A <b>capias</b>, an arrest warrant, must then issue for the defendant (article 23.05). After arrest, the court may require a new bond, and can require it in cash.</p>'),
  ('A new charge: bail jumping and failure to appear', '<p>Separately, it is a crime to intentionally or knowingly fail to appear after being released on condition that you appear later (Penal Code 38.10). The level depends on the original charge:</p><ul><li><b>Class C misdemeanor</b> if the original offense is punishable by fine only;</li><li><b>Class A misdemeanor</b> for most other misdemeanors;</li><li><b>third-degree felony</b> if the original charge is a felony, punishable by 2 to 10 years in prison.</li></ul><p>A <b>reasonable excuse</b> for missing court is a defense. Keep proof of anything that kept you from court, such as hospital records.</p>'),
  ('What to do right now', '<ul><li>Call your lawyer or the court clerk today to find out whether a warrant has issued and when the case is reset.</li><li>Contact your bonding company if you have one.</li><li>Gather proof of why you missed court.</li><li>If you do not have a lawyer, start the criminal intake now and email info@gfalaw.us with the court and the date you missed. The firm cannot promise to act before a hearing.</li></ul>')],
 sources='Tex. Penal Code 38.10; Tex. Code Crim. Proc. arts. 22.01, 22.02, 22.03, 23.05; <i>State v. Votta</i>, 299 S.W.3d 130 (Tex. Crim. App. 2009); <i>Walker v. State</i>, 291 S.W.3d 114 (Tex. App. 2009). Punishment range: Tex. Penal Code 12.34.',
 related=['i-refused-a-breath-or-blood-test', 'police-did-not-read-me-my-rights', 'a-protective-order-was-issued-against-me']))

G.append(dict(
 slug='a-protective-order-was-issued-against-me', q='a protective order is issued against me? What about my guns?', short='Protective Orders and Guns', cta='civ',
 desc='What happens to your gun rights if a Texas protective order is issued against you: the federal ban under 922(g)(8), the Texas Class A offense, License to Carry suspension, and when the bars end.',
 lede='A protective order can take away your right to have a firearm for as long as the order lasts, under both federal and Texas law. Possessing a gun while you are subject to the order can be a crime.',
 secs=[
  ('Federal law', '<p>Under 18 U.S.C. 922(g)(8), you may not possess a firearm or ammunition while you are subject to a court order that:</p><ul><li>was issued after a hearing you had actual notice of and a chance to participate in;</li><li>restrains you from harassing, stalking or threatening an intimate partner or that partner\'s child; and</li><li>either finds you are a credible threat to their physical safety, or explicitly prohibits using or threatening physical force against them.</li></ul><p>The Supreme Court upheld this law in <i>United States v. Rahimi</i> (2024), in a case where the court had found a credible threat.</p>'),
  ('Texas law', '<p>A Texas court that finds family violence may prohibit you from possessing a firearm in the protective order, and must suspend your License to Carry (Family Code 85.022). Possessing a firearm after you receive notice of a qualifying order and before it expires is a <b>Class A misdemeanor</b>, punishable by up to a year in jail (Penal Code 46.04(c)). Carrying a handgun while barred can be a felony.</p>'),
  ('How long it lasts', '<p>A Texas protective order generally lasts for the period stated in the order, up to two years, or until the second anniversary of its issuance if no period is stated. Some orders can last longer, and a court can end an order early (Family Code 85.025). The order-based firearm bars generally end when the order expires or is terminated. A separate disqualification, such as a family violence conviction, can still apply after that.</p>'),
  ('What to do now', '<ul><li>If a hearing is scheduled, do not wait: the hearing is your chance to contest the order and the findings that trigger the firearm bars.</li><li>Read the order closely for any surrender instructions and follow them.</li><li>Do not contact the other party in violation of the order.</li><li>If you are permanently barred by a conviction, see whether you can apply for <a href="/tools/restore-my-rights">federal firearm rights restoration</a>.</li></ul>')],
 sources='18 U.S.C. 922(g)(8), 924; Tex. Penal Code 46.04(c); Tex. Fam. Code 85.022, 85.025; <i>United States v. Rahimi</i>, 602 U.S. 680 (2024).',
 related=['i-missed-my-court-date', 'i-waited-too-long-to-sue', 'police-entered-my-home-without-a-warrant']))

G.append(dict(
 slug='i-waited-too-long-to-sue', q='I wait too long to sue the police or the government?', short='Deadlines to Sue', cta='civ',
 desc='Deadlines to sue police or the government in Texas and Maryland: the two-year and three-year limits for Section 1983 claims, six-month and one-year notice of claim rules, and why to act now.',
 lede='If you wait too long, you can lose the claim no matter how strong it was. Federal civil rights claims have a filing deadline, and claims under state law against a government often require written notice much sooner.',
 secs=[
  ('Texas', '<ul><li><b>Federal civil rights claims (42 U.S.C. 1983):</b> generally two years, borrowed from Texas\'s personal injury statute (Civil Practice and Remedies Code 16.003). The clock usually starts when you know, or have reason to know, of the injury. Some claims start later, and tolling can apply in limited situations.</li><li><b>Texas Tort Claims Act:</b> a governmental unit is entitled to written notice within <b>six months</b> of the incident, describing the injury or damage, the time and place, and what happened. A city charter or ordinance can set a <b>shorter</b> deadline; one Texas city required notice within 90 days. Missing the notice deadline generally ends the claim, unless the government had actual notice of the injury and its possible fault (Civil Practice and Remedies Code 101.101).</li></ul>'),
  ('Maryland', '<ul><li><b>Federal civil rights claims:</b> generally three years, borrowed from Maryland\'s general limitations statute (Courts and Judicial Proceedings 5-101).</li><li><b>Claims against a county, city or other local government:</b> written notice generally within <b>one year</b> after the injury, stating the time, place and cause (Courts and Judicial Proceedings 5-304), with limited exceptions.</li><li><b>Claims against the State of Maryland:</b> a written claim to the State Treasurer within <b>one year</b>, then suit within three years after the claim arises (State Government 12-106).</li></ul>'),
  ('Why a pending criminal case is not a reason to wait', '<p>Many deadlines keep running while a related criminal case is pending. For false arrest, the two-year Texas clock usually starts when you are held under legal process, not when the case ends. A lawyer can file and ask the court to pause the civil case if needed. See <a href="' + BASE + '/charges-were-dropped-can-i-sue">dropped charges</a>.</p>'),
  ('What to do now', '<ul><li>Write down the exact date of the incident and of any arrest, magistration, dismissal or acquittal.</li><li>Do not rely on these general rules for your own deadline; the right deadline depends on the claim, the defendant and the facts.</li><li>If your incident is approaching six months (Texas) or one year (Maryland), treat it as urgent.</li></ul>')],
 sources='42 U.S.C. 1983; Tex. Civ. Prac. &amp; Rem. Code 16.003, 101.101; Md. Code, Cts. &amp; Jud. Proc. 5-101, 5-304; Md. Code, State Gov\'t 12-106; <i>Wallace v. Kato</i>, 549 U.S. 384 (2007); <i>Redburn v. City of Victoria</i>, 898 F.3d 486 (5th Cir. 2018); <i>Reyes v. Jefferson County</i>, 601 S.W.3d 795 (Tex. 2020); <i>Varner v. City of Andrews</i>, 657 S.W.3d 658 (Tex. App. 2022); <i>Grattan v. Burnett</i>, 710 F.2d 160 (4th Cir. 1983); <i>Peacock v. Debley</i>, 261 Md. App. 540 (2024).',
 related=['charges-were-dropped-can-i-sue', 'an-officer-was-rude-or-cursed-at-me', 'police-entered-my-home-without-a-warrant']))

G.append(dict(
 slug='police-entered-my-home-without-a-warrant', q='police entered my home without a warrant?', short='Warrantless Home Entry', cta='civ',
 desc='What happens if police enter your home without a warrant in Texas: when consent or an emergency allows it, suppression of evidence in a criminal case, and civil rights claims subject to qualified immunity.',
 lede='The home gets the strongest protection the Fourth Amendment offers. A warrantless entry without real consent or a genuine emergency is presumed unreasonable. It can lead to evidence being thrown out, and sometimes to a civil rights claim.',
 secs=[
  ('The rule', '<p>A warrantless, nonconsensual entry into a home is presumptively unreasonable (<i>Payton v. New York</i>, 1980). Texas law adds that even when an officer could arrest you without a warrant, the officer may not enter a residence to make that arrest unless a resident consents or exigent circumstances require it (Code of Criminal Procedure 14.05).</p>'),
  ('Consent', '<p>Consent must be voluntary. Opening the door is not necessarily consent: the Fifth Circuit found no consent where armed officers in the middle of the night ordered a resident to open her door in a way that made her believe she had no choice (<i>Fontenot v. Cormier</i>, 1995).</p>'),
  ('Emergencies', '<p>Officers may enter without a warrant in genuine emergencies, such as hot pursuit of a suspected felon, to prevent the destruction of evidence, when there is danger to people inside, or to give emergency aid to someone injured or in imminent danger (<i>Brigham City v. Stuart</i>, 2006). The question is whether the entry was objectively reasonable under all the circumstances. Officers cannot create the emergency themselves, and once inside, the search must stay within the scope of the emergency.</p>'),
  ('What can happen next', '<ul><li><b>In a criminal case:</b> evidence obtained in violation of the Constitution or Texas law cannot be used against you (Code of Criminal Procedure 38.23), subject to a good-faith exception for officers relying on a warrant.</li><li><b>In a civil case:</b> an unlawful entry can support a claim under 42 U.S.C. 1983. Officers can raise qualified immunity, which shields them unless the specific conduct violated clearly established law. Courts sometimes find an entry unconstitutional and still grant immunity.</li><li><b>Deadlines:</b> generally two years in Texas. See <a href="' + BASE + '/i-waited-too-long-to-sue">deadlines to sue</a>.</li></ul>'),
  ('What to do now', '<ul><li>Save any doorbell, phone or security camera video right away; many systems overwrite it.</li><li>Write down who entered, when, what was said at the door and what was searched or taken.</li><li>Request the body camera video with our free <a href="/tools/texas-public-records-request">Public Records Request Generator</a>.</li></ul>')],
 sources='U.S. Const. amend. IV; 42 U.S.C. 1983; Tex. Code Crim. Proc. arts. 14.05, 38.23; <i>Payton v. New York</i>, 445 U.S. 573 (1980); <i>Brigham City v. Stuart</i>, 547 U.S. 398 (2006); <i>Fontenot v. Cormier</i>, 56 F.3d 669 (5th Cir. 1995); <i>Linicomn v. Hill</i>, 902 F.3d 529 (5th Cir. 2018); <i>Gutierrez v. State</i>, 221 S.W.3d 680 (Tex. Crim. App. 2007); <i>Darden v. City of Fort Worth</i>, 880 F.3d 722 (5th Cir. 2018).',
 related=['charges-were-dropped-can-i-sue', 'i-waited-too-long-to-sue', 'police-did-not-read-me-my-rights']))

BY = {g['slug']: g for g in G}
CHECK_BTN = '<a class="btn" href="/tools/case-review-finder" data-gfa-check>Check whether we can help</a>'

def _art(title):
    return [{"@type": "Article", "headline": title, "datePublished": PUBLISHED, "dateModified": PUBLISHED,
             "author": {"@id": "https://www.gfalaw.us/#firm"}, "publisher": {"@id": "https://www.gfalaw.us/#firm"}, "inLanguage": "en-US"}]

def _cards(slugs):
    return ''.join('<a class="card rv" href="%s/%s"><h3>What happens if %s</h3><p>%s</p><span class="more">Read</span></a>' % (BASE, s, BY[s]['q'], BY[s]['short']) for s in slugs if s in BY)

def page(g):
    title = 'What happens if ' + g['q']
    alert = ('<div class="alert" style="margin-top:18px"><b>Time-sensitive.</b> If this is happening now, start the intake today and email info@gfalaw.us with the court and dates.</div>' if g.get('urgent') else '')
    body = ('<section class="phero"><div class="wrap">{{crumbs}}\n<p class="eyebrow">What Happens If</p><h1>%s</h1>\n<p class="lede">%s</p>%s\n'
            '<div class="btns">%s<a class="btn ghost" href="%s">Do I have a case?</a></div>\n</div></section>\n'
            '<section class="sec"><div class="wrap layout"><article class="prose">\n%s\n%s\n'
            '<p class="sm">Sources: %s Reviewed %s. This page is general information, not legal advice for your situation; how the law applies depends on the facts, and the law changes.</p>\n'
            '</article>\n{{side:practice}}\n</div></section>\n'
            '<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>More questions people ask</h2></div><div class="grid g3">%s</div></div></section>\n{{band}}\n') % (
            title, g['lede'], alert, CHECK_BTN, HUB, ''.join('<h2>%s</h2>%s' % s for s in g['secs']),
            CRIM_CTA if g['cta'] == 'crim' else CIV_CTA, g['sources'], REVIEWED, _cards(g['related']))
    t = title.rstrip('?')
    meta = {'path': BASE + '/' + g['slug'], 'title': '%s? | GFA LAW, PLLC' % t, 'desc': g['desc'], 'short': g['short'], 'ld': _art(title)}
    return meta, body

def index():
    body = ('<section class="phero"><div class="wrap">{{crumbs}}\n<p class="eyebrow">Free Guides</p><h1>What Happens If...</h1>\n'
            '<p class="lede">Straight answers to the questions people ask us most, with the law each answer relies on.</p>\n'
            '<div class="btns">%s<a class="btn ghost" href="%s">Do I have a case?</a></div>\n</div></section>\n'
            '<section class="sec"><div class="wrap"><h2 class="vh">Guides</h2><div class="grid g2">%s</div>'
            '<p class="sm" style="margin-top:30px">General information, not legal advice. Reviewed %s.</p></div></section>\n{{band}}\n') % (CHECK_BTN, HUB, _cards([g['slug'] for g in G]), REVIEWED)
    meta = {'path': BASE, 'title': 'What Happens If... | Free Legal Guides | GFA LAW, PLLC', 'short': 'What Happens If', 'schema': 'CollectionPage',
            'desc': 'Plain answers to common questions: no Miranda warnings, a rude officer, dropped charges, refusing a DWI test, a missed court date, protective orders and guns, deadlines to sue, and warrantless home entry.'}
    return meta, body

def hub():
    body = ('<section class="phero"><div class="wrap">{{crumbs}}\n<p class="eyebrow">Before you pay for a review</p><h1>Do I Have a Case?</h1>\n'
            '<p class="lede">Only a lawyer who reviews your facts can answer that. This page explains, in general terms, what a civil rights lawyer looks at first, and which situations usually are not a lawsuit on their own, so you can decide whether a review is worth it.</p>\n'
            '<div class="btns">%s<a class="btn ghost" href="%s">What happens if...</a></div>\n</div></section>\n'
            '<section class="sec"><div class="wrap layout"><article class="prose">\n'
            '<h2>If you were charged with a crime</h2><p>The State has already brought a case against you, and the question is your defense. Start with our <a href="/criminal">criminal defense consultation</a>, and see the <a href="/resources/texas-criminal-charges">Texas criminal charge guides</a>. If you need a free lawyer in a criminal case, ask the court or the magistrate about a court-appointed attorney; GFA LAW attorneys are private counsel and are not court-appointed.</p>\n'
            '<h2>What a civil rights lawyer looks at first</h2><ol>'
            '<li><b>A government actor.</b> A federal civil rights claim under 42 U.S.C. 1983 is against someone acting under government authority, such as a police officer, deputy, jailer or city official. Private businesses and private people are usually different kinds of cases.</li>'
            '<li><b>A specific right.</b> It is not enough that something was unfair, rude or embarrassing. The question is whether a constitutional right was violated: for example, an arrest without probable cause, excessive force, a search without a warrant or valid exception, or punishment for protected speech.</li>'
            '<li><b>Real harm.</b> Injury, time in jail, a seizure of you or your property, or being stopped from speaking or recording.</li>'
            '<li><b>Timing.</b> Generally two years for federal civil rights claims in Texas and three in Maryland, and much shorter notice deadlines for some state law claims. See <a href="%s/i-waited-too-long-to-sue">deadlines to sue</a>.</li>'
            '<li><b>Your criminal case.</b> If you were convicted, you generally cannot bring a claim that would mean the conviction is invalid unless it is first set aside (<i>Heck v. Humphrey</i>, 1994). Talk to a civil rights lawyer before accepting any plea.</li>'
            '<li><b>Immunity.</b> Individual officers can claim qualified immunity, which protects them unless they violated clearly established law. Cities and counties do not have qualified immunity, but they are liable only when their own policy, custom or training failure caused the violation.</li></ol>\n'
            '<h2>Usually not a lawsuit on its own</h2><p>These situations are real and frustrating, but standing alone they usually do not support a civil rights claim. If something more happened, such as force, an arrest, a search or a seizure, the answer can be different.</p><ul>'
            '<li><a href="%s/police-did-not-read-me-my-rights">No one read me my rights</a>: the remedy is in the criminal case, not a lawsuit.</li>'
            '<li><a href="%s/an-officer-was-rude-or-cursed-at-me">The officer was rude, cursed or threatened me</a>: words alone are usually not enough.</li>'
            '<li><a href="%s/charges-were-dropped-can-i-sue">My charges were dropped</a>: a dismissal alone does not prove the arrest lacked probable cause.</li>'
            '<li>I got a ticket I think is unfair: that is fought in court, as a criminal case.</li></ul>\n'
            '<h2>Often worth a lawyer\'s review</h2><ul>'
            '<li>You were injured by force used by an officer or jailer.</li>'
            '<li>You were arrested, cited or ordered to stop for filming, speaking, protesting or criticizing an official.</li>'
            '<li><a href="%s/police-entered-my-home-without-a-warrant">Police entered your home</a>, or searched your phone or car, without a warrant or valid consent.</li>'
            '<li>Police took your firearm or other property and have not returned it. See <a href="/resources/know-your-rights/getting-a-seized-gun-back-in-texas">getting a seized gun back</a>.</li>'
            '<li>You were jailed with no basis, or held after you should have been released.</li></ul>\n'
            '%s\n'
            '<p class="sm">Sources: 42 U.S.C. 1983; <i>Heck v. Humphrey</i>, 512 U.S. 477 (1994); <i>Monell v. Dep\'t of Soc. Servs.</i>, 436 U.S. 658 (1978); <i>Darden v. City of Fort Worth</i>, 880 F.3d 722 (5th Cir. 2018); and the sources listed on each linked guide. Reviewed %s. This page is general information, not legal advice. It does not evaluate your situation, and nothing here means you do or do not have a claim.</p>\n'
            '</article>\n{{side:practice}}\n</div></section>\n'
            '<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>What happens if...</h2></div><div class="grid g3">%s</div></div></section>\n{{band}}\n') % (
            CHECK_BTN, BASE, BASE, BASE, BASE, BASE, BASE, CIV_CTA.replace('<a class="btn ghost" href="' + HUB + '">Do I have a case?</a>', '<a class="btn ghost" href="/not-a-fit">Matters we refer out</a>'),
            REVIEWED, _cards([g['slug'] for g in G]))
    meta = {'path': HUB, 'title': 'Do I Have a Case? What a Civil Rights Lawyer Looks At | GFA LAW, PLLC', 'short': 'Do I Have a Case?',
            'desc': 'What a civil rights lawyer looks at before taking a case against police or the government in Texas: a government actor, a specific right, harm, deadlines, your criminal case and immunity.',
            'ld': _art('Do I Have a Case?')}
    return meta, body

def pages():
    return [hub(), index()] + [page(g) for g in G]

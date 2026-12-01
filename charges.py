"""Texas criminal charge library: /resources/texas-criminal-charges and one page per charge.

Content is general information, verified against current Texas statutes in Lexis Protege
(December 2026). Each entry lists its sources. Re-verify after each legislative session.
Rules 7.01/7.02: no outcome promises, no comparisons, fees as posted on /criminal.
"""
import json

BASE = '/resources/texas-criminal-charges'
REVIEWED = 'December 2026'
PUBLISHED = '2026-12-01'

# Punishment ranges (Penal Code ch. 12)
RANGES = [
    ('Class C misdemeanor', 'Fine up to $500. No jail.', '12.23'),
    ('Class B misdemeanor', 'Up to 180 days in county jail, a fine up to $2,000, or both.', '12.22'),
    ('Class A misdemeanor', 'Up to 1 year in county jail, a fine up to $4,000, or both.', '12.21'),
    ('State jail felony', '180 days to 2 years in a state jail, and a fine up to $10,000.', '12.35'),
    ('Third-degree felony', '2 to 10 years in prison, and a fine up to $10,000.', '12.34'),
    ('Second-degree felony', '2 to 20 years in prison, and a fine up to $10,000.', '12.33'),
    ('First-degree felony', '5 to 99 years or life in prison, and a fine up to $10,000.', '12.32'),
]
RANGE = {r[0].split(' ')[0] + ('' if 'felony' not in r[0] or r[0].startswith('State') else ''): r for r in RANGES}

def rng(level):
    for r in RANGES:
        if r[0].lower() == level.lower(): return r[1]
    return ''

C = []  # charge entries

C.append(dict(
 slug='evading-arrest', name='Evading Arrest or Detention', cite='Penal Code 38.04', cat='Police encounters',
 desc='Evading arrest or detention in Texas: what the State must prove, when it becomes a felony (vehicles, prior convictions, injuries), the "lawful" detention requirement and what to do now.',
 lede='Running or driving away from an officer is one of the most common charges filed after a police encounter. The penalty depends mostly on whether a vehicle was involved, and the State must prove the officer was lawfully trying to arrest or detain you.',
 elements=['You intentionally fled from a person you knew was a peace officer (or a federal special investigator),',
           'while that officer was attempting to lawfully arrest or detain you.'],
 levels=[('Class A misdemeanor', 'The basic offense, on foot.'),
         ('State jail felony', 'You have a prior conviction for evading.'),
         ('Third-degree felony', 'You used a vehicle while fleeing, or another person suffered serious bodily injury as a direct result of the officer trying to catch you.'),
         ('Second-degree felony', 'Another person died as a direct result of the officer trying to catch you.')],
 levels_note='The statute contains two versions of the vehicle provision from 2011 legislation; evading in a vehicle is generally charged as a third-degree felony. Using a tire deflation device against the officer raises the level further.',
 defenses=['<b>The detention or arrest was not lawful.</b> Lawfulness is an element of evading. If the officer had no reasonable suspicion or probable cause, the State cannot prove the charge. (This is different from resisting arrest, where an unlawful arrest is no defense.)',
           '<b>You did not know it was an officer,</b> or did not know the officer was trying to stop you, such as an unmarked car without lights or siren.',
           '<b>You did not flee.</b> Slowing to find a safe place to pull over, or walking away from a consensual encounter you were free to leave, is not flight.',
           '<b>Vehicle evidence.</b> Dash and body camera video, GPS and dispatch timing often decide what "fleeing" looked like.'],
 beyond=['A felony conviction makes it a crime to possess a firearm away from your home for five years after release from confinement or supervision (Penal Code 46.04), and federal law bars possession by a person convicted of a crime punishable by more than one year (18 U.S.C. 922(g)(1)).',
         'A pending Class A misdemeanor or felony charge makes you ineligible for a License to Carry (Gov\'t Code 411.172).'],
 related=['resisting-arrest', 'failure-to-identify', 'interference-with-public-duties'],
 sources='Tex. Penal Code 38.04, 46.04; Tex. Gov\'t Code 411.172; 18 U.S.C. 922(g)(1).'))

C.append(dict(
 slug='resisting-arrest', name='Resisting Arrest, Search or Transportation', cite='Penal Code 38.03', cat='Police encounters',
 desc='Resisting arrest in Texas: the force requirement, why an unlawful arrest is no defense, the excessive-force exception in Penal Code 9.31, penalties and what to do now.',
 lede='Resisting arrest is often charged alongside the reason for the arrest, and sometimes on its own. The State must prove you used force against the officer. Whether the arrest itself was lawful does not decide this charge, which is why the excessive-force rules matter.',
 elements=['You intentionally prevented or obstructed a person you knew was a peace officer (or someone acting at an officer\'s direction and in the officer\'s presence),',
           'from making an arrest, search or transportation of you or another person,',
           'by using force against the officer or another person.'],
 levels=[('Class A misdemeanor', 'The basic offense.'),
         ('Third-degree felony', 'You used a deadly weapon to resist the arrest or search.')],
 levels_note='',
 defenses=['<b>No force against the officer.</b> The statute requires force used against the officer or another person. Refusing to cooperate is not the same thing, and whether pulling away counts depends on the facts and the court.',
           '<b>An unlawful arrest is not a defense</b> (Penal Code 38.03(b)). Challenge an unlawful arrest in court, never on the scene.',
           '<b>Excessive force.</b> Force to resist an arrest or search is justified if, before you offered any resistance, the officer used or attempted greater force than necessary, and you used only the force you reasonably believed immediately necessary to protect yourself (Penal Code 9.31(c)).',
           '<b>Video.</b> Body camera, dash camera and bystander video usually show who used force first.'],
 beyond=['Resisting arrest is a Class A misdemeanor, so a pending charge or a conviction within five years makes you ineligible for a License to Carry (Gov\'t Code 411.172).',
         'If officers used excessive force, you may have a civil rights claim. See <a href="/resources/know-your-rights/what-to-do-after-an-unlawful-arrest">what to do after an unlawful arrest</a>.'],
 related=['evading-arrest', 'interference-with-public-duties', 'assault-family-violence'],
 sources='Tex. Penal Code 9.31, 38.03; Tex. Gov\'t Code 411.172.'))

C.append(dict(
 slug='failure-to-identify', name='Failure to Identify', cite='Penal Code 38.02', cat='Police encounters',
 desc='When you must give police your name in Texas, the 2023 rule for drivers, giving false information, penalties under Penal Code 38.02 and what to do now.',
 lede='Texas does not require most people to give their name to police just because an officer asks. The rules are different after an arrest, for drivers, and whenever someone gives false information.',
 elements=['<b>Refusing after an arrest:</b> you intentionally refused to give your name, residence address or date of birth to a peace officer who had lawfully arrested you and asked for it.',
           '<b>False information:</b> you intentionally gave a false or fictitious name, address or date of birth to an officer who had lawfully arrested or detained you, or who asked because the officer had good cause to believe you were a witness to a crime.',
           '<b>Drivers (since September 1, 2023):</b> you were driving, were lawfully detained for an alleged violation, did not show your driver\'s license when asked, and intentionally refused to give your name, license number, address or date of birth.'],
 levels=[('Class C misdemeanor', 'Refusing after a lawful arrest, or a driver refusing during a lawful stop.'),
         ('Class B misdemeanor', 'Giving false information; or refusing after arrest while a fugitive from justice; or a driver who gave a false name.'),
         ('Class A misdemeanor', 'Giving false information while a fugitive from justice.')],
 levels_note='Giving an actual residence address that differs from the one on your driver\'s license is not a refusal to give an address.',
 defenses=['<b>No lawful arrest or detention.</b> Each version requires a lawful arrest or detention (or witness status). If the stop was unlawful, the charge fails.',
           '<b>No duty before arrest on foot.</b> A pedestrian or passenger who is only detained, not arrested, commits no offense by declining to give a name, as long as nothing false is said.',
           '<b>Not intentional.</b> A mistaken or misheard answer is not an intentional false statement.'],
 beyond=['Giving false information can turn a minor stop into a jailable offense and hurt your credibility in the main case. If you speak, be truthful; you may also stay silent.'],
 related=['evading-arrest', 'resisting-arrest', 'interference-with-public-duties'],
 sources='Tex. Penal Code 38.02; Tex. Transp. Code 521.025.'))

C.append(dict(
 slug='interference-with-public-duties', name='Interference with Public Duties', cite='Penal Code 38.15', cat='Police encounters',
 desc='Interference with public duties in Texas: criminal negligence, the speech-only defense, filming police, penalties under Penal Code 38.15 and what to do now.',
 lede='This charge often comes from filming, questioning or standing near officers at a scene. Texas law has an important protection: interference that consists of speech only is a defense.',
 elements=['With criminal negligence, you interrupted, disrupted, impeded or otherwise interfered with',
           'a peace officer performing a duty or exercising authority imposed or granted by law (or EMS personnel, a firefighter, a police animal, an animal control officer, a public health or safety inspector, a utility worker, or an emergency radio communication).'],
 levels=[('Class B misdemeanor', 'All forms of the offense.')],
 levels_note='',
 defenses=['<b>Speech only.</b> It is a defense that the interference consisted of speech only (Penal Code 38.15(d)). Questioning, criticizing or recording an officer is speech; physically blocking or refusing a lawful order to step back may not be.',
           '<b>The officer was not performing a lawful duty.</b> The statute protects duties imposed or granted by law.',
           '<b>Warning drivers.</b> It is a defense that the conduct was meant to warn drivers about an officer enforcing traffic laws.',
           '<b>Recording police is protected.</b> Filming officers doing their jobs in public is protected by the First Amendment, within reasonable time, place and manner limits. See <a href="/resources/know-your-rights/filming-police-in-texas">Filming the Police</a>.'],
 beyond=['A Class B conviction within five years, or a pending Class B charge, makes you ineligible for a License to Carry (Gov\'t Code 411.172).',
         'Arrests for speech can support a civil rights claim. See <a href="/resources/know-your-rights/what-to-do-after-an-unlawful-arrest">what to do after an unlawful arrest</a>.'],
 related=['failure-to-identify', 'resisting-arrest', 'disorderly-conduct'],
 sources='Tex. Penal Code 38.15; Tex. Gov\'t Code 411.172.'))

C.append(dict(
 slug='dwi', name='Driving While Intoxicated (DWI)', cite='Penal Code 49.04', cat='Driving',
 desc='Texas DWI: the 0.08 and loss-of-faculties definitions, first offense penalties, the 0.15 and open container enhancements, DWI with a child, felony DWI and what to do now.',
 lede='A first DWI in Texas is a misdemeanor, but the penalties climb quickly with a high alcohol concentration, a child passenger or prior convictions. There are also deadlines that start running at the arrest.',
 elements=['You were intoxicated,',
           'while operating a motor vehicle,',
           'in a public place.',
           '"Intoxicated" means either not having the normal use of your mental or physical faculties because of alcohol, a drug or another substance, or having an alcohol concentration of 0.08 or more.'],
 levels=[('Class B misdemeanor', 'First offense, with a minimum of 72 hours in jail (6 days if you had an open container of alcohol in your immediate possession).'),
         ('Class A misdemeanor', 'An alcohol concentration of 0.15 or more at the time of the test, or one prior intoxication conviction (with a 30-day minimum).'),
         ('State jail felony', 'A passenger younger than 15 (DWI with a child passenger, Penal Code 49.045), or driving in a school crossing zone while the reduced speed limit was in effect.'),
         ('Third-degree felony', 'Two prior intoxication-related driving convictions, or one prior conviction for intoxication manslaughter.')],
 levels_note='Jail minimums can often be satisfied with probation conditions. A second offense within five years requires an ignition interlock device (Penal Code 49.09(h)).',
 defenses=['<b>The stop.</b> Officers need reasonable suspicion to pull you over. If the stop was unlawful, the evidence that followed can be suppressed.',
           '<b>Operating.</b> The State must prove you operated the vehicle. Courts look at all the circumstances, including when someone is found asleep in a parked car.',
           '<b>Intoxication evidence.</b> Field sobriety tests, breath machines and blood tests each have rules for how they are given, kept and analyzed.',
           '<b>Public place.</b> The offense requires a public place, which includes most roads and parking lots open to the public.'],
 beyond=['Your driver\'s license can be suspended administratively after a breath or blood test refusal or failure. The deadline to request a hearing to contest the suspension is short, so act right away.',
         'A DWI conviction (including a Class B) within five years, or a pending charge, makes you ineligible for a License to Carry (Gov\'t Code 411.172).'],
 related=['possession-of-marijuana', 'evading-arrest', 'possession-of-a-controlled-substance'],
 sources='Tex. Penal Code 49.01, 49.04, 49.045, 49.09; Tex. Gov\'t Code 411.172.'))

C.append(dict(
 slug='assault-family-violence', name='Assault Family Violence', cite='Penal Code 22.01', cat='Violence and weapons',
 desc='Assault family violence in Texas: what counts as family, dating or household, Class A to felony levels including impeding breath, the lifetime federal gun ban and what to do now.',
 lede='An assault charge involving a spouse, partner, family or household member carries consequences far beyond the case itself, including the loss of your right to own a firearm. The person who called the police does not control whether the case goes forward; the State does.',
 elements=['You intentionally, knowingly or recklessly caused bodily injury to another person,',
           'who is a family member, a member of your household, or someone you are or were in a dating relationship with.',
           'Assault can also be charged for threatening imminent bodily injury, or for offensive or provocative physical contact. Those versions are usually Class C misdemeanors.'],
 levels=[('Class C misdemeanor', 'A threat of imminent bodily injury, or offensive physical contact, with no injury.'),
         ('Class A misdemeanor', 'Causing bodily injury (a first family violence assault).'),
         ('Third-degree felony', 'Bodily injury to a family, household or dating partner, and either a prior family violence conviction (including deferred adjudication) or the assault impeded breathing or blood circulation by pressure on the throat or neck or blocking the nose or mouth. Assault on a public servant is also a third-degree felony.'),
         ('Second-degree felony', 'A prior family violence conviction and an assault that impeded breathing or circulation. Assault on a peace officer or judge is also a second-degree felony.')],
 levels_note='',
 defenses=['<b>Self-defense</b> or defense of another person (Penal Code 9.31, 9.33).',
           '<b>No bodily injury.</b> Bodily injury means physical pain, illness or impairment. Without it, the charge may be a Class C at most.',
           '<b>The relationship.</b> A dating relationship requires a continuing romantic or intimate relationship; a casual acquaintance does not count.',
           '<b>Evidence and credibility.</b> These cases often turn on 911 calls, body camera video, photos and medical records.'],
 beyond=['<b>Firearms:</b> a conviction for assault causing bodily injury bars carrying a handgun away from your own premises or vehicle for five years after the offense date (Penal Code 46.02(a)). A family violence conviction, even a misdemeanor, also triggers the federal ban on possessing firearms or ammunition (18 U.S.C. 922(g)(9)). Texas also makes it a crime to possess a firearm for five years after release from confinement or supervision for a Class A family violence assault (Penal Code 46.04(b)).',
         '<b>Bond conditions and protective orders</b> often bar contact with the other person and possession of firearms. Violating them is a separate crime.',
         '<b>Deferred adjudication</b> still counts as a prior conviction for the felony enhancement, and a family violence finding blocks most record sealing.'],
 related=['deadly-conduct', 'resisting-arrest', 'disorderly-conduct'],
 sources='Tex. Penal Code 1.07(a)(8), 9.31, 9.33, 22.01, 46.04; Tex. Fam. Code 71.0021, 71.003, 71.005; 18 U.S.C. 922(g)(9).'))

C.append(dict(
 slug='deadly-conduct', name='Deadly Conduct', cite='Penal Code 22.05', cat='Violence and weapons',
 desc='Deadly conduct in Texas: pointing a firearm, discharging at people, homes or vehicles, Class A versus third-degree felony, self-defense and what to do now.',
 lede='Deadly conduct is one of the most common charges after a firearm is pointed or fired. Pointing a gun at someone is presumed reckless under the statute, so self-defense and the exact facts matter.',
 elements=['<b>Reckless deadly conduct:</b> you recklessly engaged in conduct that placed another person in imminent danger of serious bodily injury. Knowingly pointing a firearm at or in the direction of another person is presumed to be reckless and dangerous, whether or not you believed it was loaded.',
           '<b>Discharging a firearm:</b> you knowingly discharged a firearm at or in the direction of one or more people, or at or in the direction of a home, building or vehicle while reckless about whether it was occupied.'],
 levels=[('Class A misdemeanor', 'Reckless conduct, including pointing a firearm.'),
         ('Third-degree felony', 'Discharging a firearm at people, or at a home, building or vehicle.')],
 levels_note='',
 defenses=['<b>Self-defense and defense of others or property.</b> Texas law justifies threatening or using force, and in some cases deadly force, under Penal Code chapter 9. Showing a weapon to create apprehension that you will use deadly force if necessary is treated as force, not deadly force (Penal Code 9.04).',
           '<b>No imminent danger.</b> The reckless version requires imminent danger of serious bodily injury.',
           '<b>Direction and occupancy.</b> For the felony, the State must prove the direction of the shot and recklessness about occupancy.'],
 beyond=['A third-degree felony conviction brings the state and federal firearm bans (Penal Code 46.04; 18 U.S.C. 922(g)(1)).',
         'A deadly conduct conviction bars carrying a handgun away from your own premises or vehicle for five years after the offense date (Penal Code 46.02(a)), and a pending charge makes you ineligible for a License to Carry.',
         'Firearms used in the offense may be seized. See <a href="/resources/know-your-rights/getting-a-seized-gun-back-in-texas">getting a seized gun back</a>.'],
 related=['unlawful-carrying-of-a-weapon', 'disorderly-conduct', 'assault-family-violence'],
 sources='Tex. Penal Code 9.04, 9.31-9.42, 22.05, 46.02, 46.04; 18 U.S.C. 922(g)(1).'))

C.append(dict(
 slug='unlawful-carrying-of-a-weapon', name='Unlawful Carrying of a Weapon (UCW)', cite='Penal Code 46.02', cat='Violence and weapons',
 desc='Unlawful carrying of a handgun in Texas after permitless carry: who still may not carry, displaying in plain view, intoxication, carrying while prohibited, felon in possession and what to do now.',
 lede='Since September 1, 2021, most adults may carry a handgun in Texas without a license. Unlawful carrying charges still happen, usually because of a person\'s age, a recent conviction, intoxication, how the gun was displayed, or because the person is prohibited from having a firearm at all.',
 elements=['<b>Age or a recent conviction:</b> you carried a handgun on or about your person away from your own premises and outside a vehicle or boat you own or control (or are directly en route to), while younger than 21, or after a conviction for assault causing bodily injury, deadly conduct, terroristic threat, or disorderly conduct by discharging or displaying a firearm, for an offense committed in the previous five years.',
           '<b>Display:</b> you carried a handgun and intentionally displayed it in plain view of another person in a public place. A handgun that is partly or wholly visible in a holster is an exception.',
           '<b>Intoxication:</b> you carried a handgun while intoxicated, other than on your own property, on private property with the owner\'s consent, or in or directly en route to your own vehicle or one you are in with the owner\'s consent.',
           '<b>While prohibited:</b> you carried a handgun outside your premises or vehicle while barred from possessing a firearm because of a felony conviction, a family violence conviction or a protective order.'],
 levels=[('Class A misdemeanor', 'Carrying while under 21, after a recent listed conviction, in plain view outside a holster, or while intoxicated.'),
         ('Third-degree felony', 'Carrying while prohibited from possessing a firearm by a family violence conviction or a protective order.'),
         ('Second-degree felony', 'Carrying while prohibited from possessing a firearm by a felony conviction (with a 5-year minimum).')],
 levels_note='Possessing a firearm as a felon is also its own offense under Penal Code 46.04, a third-degree felony. Carrying in a business that earns 51 percent or more of its income from on-premises alcohol sales (marked with a red "51" sign) is a separate offense under Penal Code 46.03.',
 defenses=['<b>Your own property or vehicle.</b> The age and recent-conviction versions do not apply on premises you own or control, which includes a recreational vehicle used as living quarters, or in or directly en route to a vehicle or boat you own or control.',
           '<b>Holstered carry.</b> A visible handgun in a holster is an exception to the plain-view offense.',
           '<b>Ages 18 to 20.</b> A federal court has held the age-21 limits unconstitutional as applied to law-abiding 18- to 20-year-olds. See <a href="/resources/know-your-rights/carrying-a-handgun-in-texas">Carrying a Handgun in Texas</a>.',
           '<b>Statutory exceptions.</b> Penal Code 46.15 lists people and situations the carry laws do not apply to, such as license holders carrying concealed or in a holster and people who are traveling.',
           '<b>The search.</b> Many carry charges begin with a stop or search that can be challenged.',
           '<b>Old charges.</b> Pre-2021 unlawful carry cases can often be cleared. See <a href="/resources/know-your-rights/expunging-an-unlawful-carry-charge-in-texas">expunging an unlawful carry charge</a>.'],
 beyond=['A pending Class A charge or a conviction within five years makes you ineligible for a License to Carry (Gov\'t Code 411.172).',
         'The firearm may be seized. See <a href="/resources/know-your-rights/getting-a-seized-gun-back-in-texas">getting a seized gun back</a>.'],
 related=['deadly-conduct', 'disorderly-conduct', 'criminal-trespass'],
 sources='Tex. Penal Code 46.02, 46.03, 46.04, 46.15; Tex. Gov\'t Code 411.172; H.B. 1927 (87th Leg., 2021); Firearms Policy Coalition v. McCraw, 623 F. Supp. 3d 740 (N.D. Tex. 2022).'))

C.append(dict(
 slug='disorderly-conduct', name='Disorderly Conduct (Including Displaying a Firearm)', cite='Penal Code 42.01', cat='Violence and weapons',
 desc='Disorderly conduct in Texas, including displaying or discharging a firearm in public, why holstered carry alone is not disorderly conduct, Class B and C penalties and what to do now.',
 lede='Disorderly conduct covers a range of public behavior, from fighting words and unreasonable noise to displaying a firearm in a manner calculated to alarm. For the firearm display version, the State must prove the weapon was displayed in a manner calculated to alarm, not simply that someone saw it.',
 elements=['You intentionally or knowingly did one of the acts the statute lists, most of them in a public place, such as: using abusive, indecent, profane or vulgar language that by its very utterance tends to incite an immediate breach of the peace; making an offensive gesture that tends to do the same; abusing or threatening a person in an obviously offensive manner; fighting; or making unreasonable noise.',
           '<b>Firearm versions:</b> discharging a firearm in a public place other than a public road or a sport shooting range; displaying a firearm or other deadly weapon in a public place in a manner calculated to alarm; or discharging a firearm on or across a public road.'],
 levels=[('Class C misdemeanor', 'Most versions of disorderly conduct.'),
         ('Class B misdemeanor', 'Discharging a firearm in a public place, or displaying a firearm or deadly weapon in a manner calculated to alarm.')],
 levels_note='',
 defenses=['<b>"Calculated to alarm."</b> The display version requires that you intentionally or knowingly displayed the weapon in a manner calculated to alarm. Lawfully carrying a firearm that someone happens to notice is not the same thing. Texas law also allows holstered handgun carry (Penal Code 46.02(a-5)).',
           '<b>Dangerous wild animals.</b> It is a defense to the discharge versions that you reasonably feared injury from a dangerous wild animal.',
           '<b>Speech.</b> Profanity or offensive speech is protected unless it is "fighting words" likely to provoke an immediate breach of the peace.'],
 beyond=['A conviction for discharging a firearm in public or displaying one in a manner calculated to alarm bars carrying a handgun away from your own premises or vehicle for five years after the offense date (Penal Code 46.02(a)), and a Class B conviction within five years makes you ineligible for a License to Carry.'],
 related=['unlawful-carrying-of-a-weapon', 'deadly-conduct', 'interference-with-public-duties'],
 sources='Tex. Penal Code 42.01, 46.02; Tex. Gov\'t Code 411.172.'))

C.append(dict(
 slug='possession-of-marijuana', name='Possession of Marijuana', cite='Health and Safety Code 481.121', cat='Drugs',
 desc='Possession of marijuana in Texas: penalties by weight, the hemp and THC distinction, the overdose defense, Class B to felony levels and what to do now.',
 lede='Marijuana remains illegal in Texas outside the limited medical program. Hemp with 0.3 percent or less delta-9 THC is legal, which can make testing and identification an issue in marijuana cases.',
 elements=['You knowingly or intentionally possessed',
           'a usable quantity of marijuana.',
           'Hemp (Cannabis sativa L. with a delta-9 THC concentration of no more than 0.3 percent on a dry-weight basis) is not marijuana.'],
 levels=[('Class B misdemeanor', '2 ounces or less.'),
         ('Class A misdemeanor', 'More than 2 ounces, up to 4 ounces.'),
         ('State jail felony', 'More than 4 ounces, up to 5 pounds.'),
         ('Third-degree felony', 'More than 5 pounds, up to 50 pounds.'),
         ('Second-degree felony', 'More than 50 pounds, up to 2,000 pounds.'),
         ('First-degree felony', 'More than 2,000 pounds (5 to 99 years or life and a fine up to $50,000).')],
 levels_note='THC concentrates, vape cartridges and edibles that are not legal hemp are usually charged under different penalty groups with stricter weight thresholds.',
 defenses=['<b>Hemp, not marijuana.</b> Because hemp is legal, the State may need evidence that the substance is marijuana. Some courts have allowed an experienced officer\'s identification plus other evidence instead of a lab test, so this depends on the case.',
           '<b>Possession.</b> The State must link you to the marijuana, which is often disputed when several people share a car or home.',
           '<b>The search.</b> Odor, consent and probable cause issues are common grounds to suppress evidence.',
           '<b>Overdose emergency.</b> For amounts up to 4 ounces, it is a defense if you were the first to call for emergency help for someone\'s possible overdose and stayed and cooperated, or you were the person overdosing (with exceptions).'],
 beyond=['Many counties offer pretrial diversion or "cite and release" for small amounts, which can lead to dismissal and expunction.',
         'A pending Class A or B charge, or a conviction within five years, makes you ineligible for a License to Carry, and federal law bars firearm possession by an unlawful user of a controlled substance (18 U.S.C. 922(g)(3)).'],
 related=['possession-of-a-controlled-substance', 'dwi', 'unlawful-carrying-of-a-weapon'],
 sources='Tex. Health & Safety Code 443.001, 481.002, 481.121; Tex. Agric. Code 121.001; Tex. Gov\'t Code 411.172; 18 U.S.C. 922(g)(3).'))

C.append(dict(
 slug='possession-of-a-controlled-substance', name='Possession of a Controlled Substance (Penalty Group 1)', cite='Health and Safety Code 481.115', cat='Drugs',
 desc='Possession of a Penalty Group 1 controlled substance in Texas (methamphetamine, cocaine, heroin, fentanyl and others): penalties by weight, the overdose defense and what to do now.',
 lede='Penalty Group 1 includes methamphetamine, cocaine, heroin and most opioids; fentanyl is in its own Penalty Group 1-B with similar penalties. Even a trace amount under one gram is a felony, and the weight includes any cutting agents.',
 elements=['You knowingly or intentionally possessed',
           'a controlled substance listed in Penalty Group 1 or 1-B,',
           'without a valid prescription or practitioner\'s order.'],
 levels=[('State jail felony', 'Less than 1 gram.'),
         ('Third-degree felony', '1 gram to less than 4 grams.'),
         ('Second-degree felony', '4 grams to less than 200 grams.'),
         ('First-degree felony', '200 grams to less than 400 grams; 400 grams or more carries 10 to 99 years or life and a fine up to $100,000.')],
 levels_note='Weight is the aggregate weight, including adulterants and dilutants.',
 defenses=['<b>Knowing possession.</b> The State must show you knew about the substance and exercised control over it, which is often disputed when it is found in a shared space.',
           '<b>The search.</b> Unlawful stops, searches and warrants are the most common grounds to suppress drug evidence.',
           '<b>Lab testing and weight.</b> The identity and weight of the substance must be proven, and the lab\'s procedures can be challenged.',
           '<b>Overdose emergency.</b> For less than 1 gram, it is a defense if you were the first to call for emergency help for someone\'s possible overdose and stayed and cooperated, or you were the person overdosing (with exceptions).'],
 beyond=['A felony conviction brings the state and federal firearm bans (Penal Code 46.04; 18 U.S.C. 922(g)(1)).',
         'Some first-time state jail felony possession cases are eligible for treatment-based probation or specialty courts.'],
 related=['possession-of-marijuana', 'dwi', 'theft'],
 sources='Tex. Health & Safety Code 481.102, 481.1022, 481.115; Tex. Penal Code 46.04; 18 U.S.C. 922(g)(1).'))

C.append(dict(
 slug='theft', name='Theft', cite='Penal Code 31.03', cat='Property',
 desc='Theft in Texas: the value ladder from Class C to first-degree felony, enhancements for prior theft convictions, firearms and other special items, and what to do now.',
 lede='Texas grades theft mostly by the value of the property. Prior theft convictions, and certain kinds of property such as firearms, can raise a small theft to a felony.',
 elements=['You unlawfully appropriated property, meaning without the owner\'s effective consent, or knowing it was stolen by someone else,',
           'with intent to deprive the owner of the property.'],
 levels=[('Class C misdemeanor', 'Less than $100.'),
         ('Class B misdemeanor', '$100 to less than $750, or less than $100 with one prior theft conviction.'),
         ('Class A misdemeanor', '$750 to less than $2,500.'),
         ('State jail felony', '$2,500 to less than $30,000; or less than $2,500 with two or more prior theft convictions; or regardless of value, theft of a firearm or theft from a person.'),
         ('Third-degree felony', '$30,000 to less than $150,000.'),
         ('Second-degree felony', '$150,000 to less than $300,000.'),
         ('First-degree felony', '$300,000 or more.')],
 levels_note='Some circumstances raise the level one category, such as theft by a public servant or from an elderly person or a nonprofit. Amounts taken in one scheme can be added together (Penal Code 31.09).',
 defenses=['<b>No intent to deprive.</b> A misunderstanding, a borrowing or a genuine claim of right is not theft.',
           '<b>Consent.</b> Taking property with the owner\'s effective consent is not theft.',
           '<b>Value.</b> The level depends on fair market value, which is often disputed.',
           '<b>Identity and evidence.</b> Store video, receipts and loss-prevention reports can be challenged.'],
 beyond=['Theft is a crime of "moral turpitude" that can affect professional licenses, immigration status and employment, and it can be used to impeach your testimony in later cases.',
         'Many first-time theft cases are eligible for pretrial diversion, which can lead to dismissal and expunction.'],
 related=['criminal-trespass', 'possession-of-a-controlled-substance', 'evading-arrest'],
 sources='Tex. Penal Code 31.01, 31.03, 31.09.'))

C.append(dict(
 slug='criminal-trespass', name='Criminal Trespass', cite='Penal Code 30.05', cat='Property',
 desc='Criminal trespass in Texas: notice requirements, Class C to Class A levels, trespass while carrying a weapon, the License to Carry defense and what to do now.',
 lede='Criminal trespass requires notice that entry was forbidden, or notice to leave. Texas also has special, lighter rules when the only reason entry was forbidden was a firearm.',
 elements=['You entered or remained on or in someone else\'s property (including land, a building, a recreational vehicle park, or an aircraft or other vehicle) without effective consent,',
           'and you had notice that entry was forbidden, or received notice to leave and did not.'],
 levels=[('Class C misdemeanor', 'Trespass on agricultural land within 100 feet of the boundary; or when entry was forbidden only because you had a firearm or other weapon (fine up to $200).'),
         ('Class B misdemeanor', 'The basic offense.'),
         ('Class A misdemeanor', 'In a habitation or shelter center, on a Superfund site or critical infrastructure facility, or while carrying a deadly weapon; or after personally being told to leave with the weapon and failing to leave.')],
 levels_note='',
 defenses=['<b>No notice.</b> Notice means an oral or written communication from the owner or someone with apparent authority, a fence or enclosure obviously designed to keep people out, signs reasonably likely to be seen, purple paint marks meeting the statute\'s size and spacing rules, or a visible crop under cultivation. Without notice, and without a request to leave, there is no trespass.',
           '<b>License holders.</b> It is a defense if entry was forbidden because of a handgun and you had a License to Carry and carried the handgun concealed or in a holster. Separate 30.06 and 30.07 signs apply to license holders.',
           '<b>Consent or right to be there.</b> Consent from someone with apparent authority, or your own right to the property, defeats the charge.',
           '<b>Protected expression.</b> On a college campus, the repeat-offense increase does not apply to protected speech or expressive conduct.'],
 beyond=['A Class A or B trespass conviction within five years makes you ineligible for a License to Carry (Gov\'t Code 411.172).'],
 related=['theft', 'unlawful-carrying-of-a-weapon', 'disorderly-conduct'],
 sources='Tex. Penal Code 30.05, 30.06, 30.07; Tex. Gov\'t Code 411.172.'))

ORDER = ['Police encounters', 'Driving', 'Violence and weapons', 'Drugs', 'Property']
BY = {c['slug']: c for c in C}

def _lvl(lv):
    return ''.join('<li><b>%s:</b> %s <span class="cl-r">%s</span></li>' % (l, t, rng(l)) for l, t in lv)

def page(c):
    url = BASE + '/' + c['slug']
    title = '%s in Texas (%s) | GFA LAW, PLLC' % (c['name'], c['cite'])
    ld = [{"@type": "Article", "headline": '%s in Texas' % c['name'], "datePublished": PUBLISHED, "dateModified": PUBLISHED,
           "author": {"@id": "https://www.gfalaw.us/#firm"}, "publisher": {"@id": "https://www.gfalaw.us/#firm"}, "inLanguage": "en-US"}]
    rel = ''.join('<a class="card rv" href="%s/%s"><h3>%s</h3><p>%s</p><span class="more">Read</span></a>' % (BASE, s, BY[s]['name'], BY[s]['cite']) for s in c['related'] if s in BY)
    body = ('<section class="phero"><div class="wrap">{{crumbs}}\n<p class="eyebrow">Texas Criminal Charges &middot; %s</p><h1>%s in Texas</h1>\n'
            '<p class="lede">%s</p>\n<div class="btns"><a class="btn" href="/criminal">Criminal Defense Consultation</a><a class="btn ghost" href="%s">All charges</a></div>\n</div></section>\n'
            '<section class="sec"><div class="wrap layout"><article class="prose">\n'
            '<h2>What the State must prove</h2><ul>%s</ul>\n'
            '<h2>How serious is it?</h2><ul class="cl-lv">%s</ul>%s\n'
            '<h2>Common defenses and issues</h2><ul>%s</ul>\n'
            '<h2>What it can cost you beyond the case</h2><ul>%s</ul>\n'
            '<h2>If you were charged</h2><ul><li>Do not talk about the case with police, the other people involved, or on social media or jail phones. Say, "I am going to remain silent. I want a lawyer."</li>'
            '<li>Write down what happened while you remember it, and save texts, photos, video and names of witnesses.</li>'
            '<li>Follow every bond condition exactly, and keep every court date.</li>'
            '<li>See whether your record can be cleared later with our free <a href="/tools/record-clearing-checker">Record Clearing Checker</a>.</li></ul>\n'
            '<div class="cl-cta"><h2>Talk to a criminal defense attorney</h2><p>GFA LAW criminal cases start with a $350 consultation with an attorney, after a detailed intake. Criminal defense starts at $4,000 for misdemeanors and $7,500 for felonies (posted December 1, 2026, honored for engagements signed through February 28, 2027). GFA LAW attorneys are not court-appointed counsel.</p>'
            '<div class="btns"><a class="btn" href="/criminal">See fees and start the intake</a><a class="btn ghost" href="tel:+12544051726">{{icon:phone}} 254-405-1726</a></div></div>\n'
            '<p class="sm">Sources: %s Punishment ranges: Tex. Penal Code 12.21 to 12.35. Reviewed %s. This page is general information, not legal advice for your situation; how the law applies depends on the facts, and the law changes.</p>\n'
            '</article>\n{{side:practice}}\n</div></section>\n'
            '<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>Related charges</h2></div><div class="grid g3">%s</div></div></section>\n{{band}}\n') % (
            c['cat'], c['name'], c['lede'], BASE, ''.join('<li>%s</li>' % e for e in c['elements']), _lvl(c['levels']),
            ('<p>%s</p>' % c['levels_note']) if c['levels_note'] else '', ''.join('<li>%s</li>' % d for d in c['defenses']),
            ''.join('<li>%s</li>' % b for b in c['beyond']), c['sources'], REVIEWED, rel)
    meta = {'path': url, 'title': title, 'desc': c['desc'], 'short': c['name'], 'ld': ld}
    return meta, body

def hub():
    cards = ''
    for cat in ORDER:
        items = [c for c in C if c['cat'] == cat]
        cards += '<h2 class="cl-cat">%s</h2><div class="grid g3">%s</div>' % (cat, ''.join(
            '<a class="card rv" href="%s/%s"><h3>%s</h3><p>%s</p><span class="more">Read the guide</span></a>' % (BASE, c['slug'], c['name'], c['cite']) for c in items))
    table = ''.join('<tr><th scope="row">%s</th><td>%s</td><td>%s</td></tr>' % (n, t, s) for n, t, s in RANGES)
    body = ('<section class="phero"><div class="wrap">{{crumbs}}\n<p class="eyebrow">Free Guides</p><h1>Texas Criminal Charges Explained</h1>\n'
            '<p class="lede">Plain-English guides to the charges Texans face most: what the State has to prove, how serious each charge is, common defenses, and what a conviction can cost you, including your gun rights. Each guide cites the statute it relies on.</p>\n'
            '<div class="btns"><a class="btn" href="/criminal">Criminal Defense Consultation</a><a class="btn ghost" href="#ranges">Texas punishment ranges</a></div>\n</div></section>\n'
            '<section class="sec"><div class="wrap">%s</div></section>\n'
            '<section class="sec alt" id="ranges"><div class="wrap" style="max-width:900px"><div class="sec-head"><p class="eyebrow">Penal Code Chapter 12</p><h2>Texas punishment ranges</h2>'
            '<p>Every Texas offense is assigned a level, and each level has a range of punishment. Prior convictions can raise the level or the range.</p></div>'
            '<div class="tbl-wrap"><table class="cl-tbl"><thead><tr><th scope="col">Level</th><th scope="col">Punishment</th><th scope="col">Penal Code</th></tr></thead><tbody>%s</tbody></table></div>'
            '<p class="sm">A judge may impose Class A misdemeanor confinement for a state jail felony when that best serves justice (Penal Code 12.44(a)); it remains a felony conviction. Prior felonies or a deadly weapon can raise a state jail felony to third-degree punishment (Penal Code 12.35(c)). Community supervision (probation) and deferred adjudication are available for many offenses. Reviewed %s. General information, not legal advice.</p></div></section>\n{{band}}\n') % (cards, table, REVIEWED)
    meta = {'path': BASE, 'title': 'Texas Criminal Charges Explained | Free Guides | GFA LAW, PLLC', 'short': 'Texas Criminal Charges', 'schema': 'CollectionPage',
            'desc': 'Free plain-English guides to common Texas criminal charges: evading, resisting, DWI, assault family violence, deadly conduct, unlawful carry, drugs, theft and trespass, with penalties and defenses.'}
    return meta, body

def pages():
    out = [hub()]
    out += [page(c) for c in C]
    return out

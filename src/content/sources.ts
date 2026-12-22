import type { Source } from '@/components/Page';

// Sources checked for the Full Pack, 22 December 2026. Each was opened or
// found in its index on that day. Shared, so a citation is written once.
export const S = {
  stages: { cite: 'Physiology, Sleep Stages. StatPearls, on the NCBI Bookshelf (National Library of Medicine).', href: 'https://www.ncbi.nlm.nih.gov/books/NBK526132/' },
  cbti: { cite: 'Edinger JD, Arnedt JT, Bertisch SM, et al. Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline. Journal of Clinical Sleep Medicine 2021;17(2):255–262.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7853203/' },
  alcohol: { cite: 'Ebrahim IO, Shapiro CM, Williams AJ, Fenwick PB. Alcohol and sleep I: effects on normal sleep. Alcoholism: Clinical and Experimental Research 2013.', href: 'https://pubmed.ncbi.nlm.nih.gov/23347102/' },
  caffeine: { cite: 'Drake C, Roehrs T, Shambroom J, Roth T. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. Journal of Clinical Sleep Medicine 2013;9(11):1195–1200.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807' },
  glucose: { cite: 'Tesfaye N, Seaquist ER. Neuroendocrine responses to hypoglycemia. Annals of the New York Academy of Sciences 2010;1212:12–28.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2991551' },
  glycogen: { cite: 'Iwayama K, Tanabe Y, Tanji F, Ohnishi T, Takahashi H. Diurnal variations in muscle and liver glycogen differ depending on the timing of exercise. Journal of Physiological Sciences 2021;71:35.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10717652' },
  honeyTrial: { cite: 'University of Saskatchewan. Honey to Improve Sleep Quality. Trial registration NCT04207281. No published result found, 22 December 2026.', href: 'https://clinicaltrials.gov/study/NCT04207281' },
  above: { cite: 'Glickman G, Hanifin JP, Rollag MD, et al. Inferior retinal light exposure is more effective than superior retinal exposure in suppressing melatonin in humans. Journal of Biological Rhythms 2003;18(1):71–79.', href: 'https://journals.sagepub.com/doi/abs/10.1177/0748730402239678' },
  melanopsin: { cite: 'Lucas RJ, Peirson SN, Berson DM, et al. Measuring and using light in the melanopsin age. Trends in Neurosciences 2014;37(1):1–9.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4699304/' },
  berson: { cite: 'Berson DM, Dunn FA, Takao M. Phototransduction by retinal ganglion cells that set the circadian clock. Science 2002;295(5557):1070–1073.', href: 'https://ui.adsabs.harvard.edu/abs/2002Sci...295.1070B/abstract' },
  ereaders: { cite: 'Chang AM, Aeschbach D, Duffy JF, Czeisler CA. Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness. Proceedings of the National Academy of Sciences 2015;112(4):1232–1237.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4313820' },
  temperature: { cite: 'Okamoto-Mizuno K, Mizuno K. Effects of thermal environment on sleep and circadian rhythm. Journal of Physiological Anthropology 2012;31:14.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3427038/' },
  bath: { cite: 'Haghayegh S, et al. Before-bedtime passive body heating by warm shower or bath to improve sleep: a systematic review and meta-analysis. Sleep Medicine Reviews 2019.', href: 'https://pubmed.ncbi.nlm.nih.gov/31102877/' },
  writing: { cite: 'Scullin MK, Krueger ML, Ballard HK, Pruett N, Bliwise DL. The effects of bedtime writing on difficulty falling asleep: a polysomnographic study comparing to-do lists and completed activity lists. Journal of Experimental Psychology: General 2018;147(1):139–146.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5758411' },
  segmented: { cite: 'Boyce N. Have we lost sleep? A reconsideration of segmented sleep in early modern England. Medical History 2023;67(2):91–108.', href: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10404514/' },
  hun: { cite: 'Fruehauf H. Insomnia and vivid dreaming in Chinese medical thinking. Classical Chinese Medicine.', href: 'https://classicalchinesemedicine.org/insomnia-vivid-dreaming-chinese-medical-thinking/' },
  thisWayUp: { cite: 'THIS WAY UP (St Vincent’s Hospital Sydney). Insomnia Program: four online lessons, free. Checked 22 December 2026.', href: 'https://thiswayup.org.au/programs/insomnia-program/' },
  mindspot: { cite: 'MindSpot. The Sleep Course: eight weeks, free for Australian adults, as listed by Healthdirect. Checked 22 December 2026.', href: 'https://www.healthdirect.gov.au/health-and-wellbeing-apps/sleep-course-online-program' },
  sleepStudy: { cite: 'Allen RKA. Home sleep studies. Australian Prescriber (NPS MedicineWise).', href: 'https://www.nps.org.au/australian-prescriber/articles/home-sleep-studies' },
  snoring: { cite: 'Healthdirect Australia. Snoring. Checked 22 December 2026.', href: 'https://www.healthdirect.gov.au/how-to-stop-snoring' },
  shift: { cite: 'Sleep Health Foundation. Healthy sleep practices for shift workers. Checked 22 December 2026.', href: 'https://www.sleephealthfoundation.org.au/sleep-topics/healthy-sleep-practices-for-shift-workers' },
  menopause: { cite: 'Sleep Health Foundation. Menopause and sleep. Checked 22 December 2026.', href: 'https://sleephealthfoundation.org.au/sleep-topics/menopause-and-sleep' },
  children: { cite: 'Australian Government Department of Health. 24-hour movement guidelines for children and young people (5 to 17 years). Checked 22 December 2026.', href: 'https://www.health.gov.au/topics/physical-activity-and-exercise/physical-activity-and-exercise-guidelines-for-all-australians/for-children-and-young-people-5-to-17-years' },
} satisfies Record<string, Omit<Source, 'for'>>;

export const src = (k: keyof typeof S, forWhat: string): Source => ({ ...S[k], for: forWhat });

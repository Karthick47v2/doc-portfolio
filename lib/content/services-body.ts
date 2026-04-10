export type ContentBlock =
  | { type: "heading"; level: 3 | 4; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "hr" };

export type ServiceBody = {
  /** Route slug (kept stable for internal links/SEO). */
  id: string;
  /** Display title (matches CoNTENT.md headings). */
  title: string;
  /** Short summary used on index cards. */
  excerpt: string;
  /** Path to a hero photo inside /public (e.g. "/images/conditions/pcos.jpg"). */
  image?: string;
  /** Verbatim-ish blocks copied from CoNTENT.md (structured, not markdown). */
  body: ContentBlock[];
};

export const servicesBody: ServiceBody[] = [
  {
    id: "adolescent",
    title: "Adolescent Gynaecology",
    excerpt:
      "Gynaecological symptoms are relatively common in children and adolescents, and it is important that a correct assessment is made and appropriate management is planned.",
    image: "/images/conditions/ad-gyn.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Adolescent Gynaecology?" },
      {
        type: "paragraph",
        text: "Serious gynaecological pathology in children and adolescents is rare. However, gynaecological symptoms are relatively common and it is important that a correct assessment is made and appropriate management is planned. Looking after children and their families requires specific and sensitive skills, and this is even more so when dealing with adolescent patients.",
      },
      {
        type: "paragraph",
        text: "Menstrual disorders in adolescent girls are common, although exact figures are not available as teenagers are often reluctant to present due to embarrassment as well as lack of knowledge about what is normal.",
      },
      { type: "heading", level: 3, text: "Common Concerns" },
      { type: "paragraph", text: "Early or Delayed Puberty" },
      {
        type: "list",
        items: [
          "Puberty usually occurs between the ages of 7 and 13 in girls",
          "More than 50% of the timing of puberty can be attributed to genetics",
          "Premature puberty is defined as the presence of breast or pubic hair development before 6 years of age",
          "Delayed puberty is defined as the absence of menarche by 15 or 16 years",
          "It is important to note that large variations can still be considered normal",
        ],
      },
      { type: "paragraph", text: "Painful Periods (Dysmenorrhoea) in Adolescents" },
      {
        type: "paragraph",
        text: "Pain during menstruation may have a significant impact on schooling and examination performance. Earlier periods may be pain free, and painful menstruation usually occurs once regular ovulatory cycles are established. Pain is attributed to higher levels of prostaglandins, and so anti-prostaglandin drugs such as mefenamic acid can be very helpful. Suppression of ovulation with the combined oral contraceptive pill is very effective in making periods less painful and lighter. Whilst most girls respond to these treatments, those who fail to do so need further evaluation.",
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "list",
        items: [
          "A detailed history is the first step in diagnosing normal variant or abnormal puberty",
          "Laboratory testing and imaging studies can be used to further evaluate the condition",
        ],
      },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "list",
        items: [
          "Treatment includes management of both short-term and long-term consequences of early, delayed or absent pubertal development",
          "For painful periods: anti-prostaglandin medications (e.g. mefenamic acid), combined oral contraceptive pill",
          "Further evaluation for those who do not respond to initial treatments",
        ],
      },
    ],
  },
  {
    id: "menstrual",
    title: "Menstrual Disorders",
    excerpt:
      "Heavy, painful, irregular, or unpredictable periods can have a significant impact on quality of life. Understanding the cause is the first step to finding relief.",
    image: "/images/conditions/men-dis.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Normal?" },
      {
        type: "paragraph",
        text: "Menstruation is a woman's monthly bleeding from her reproductive tract, induced by hormonal changes of the menstrual cycle. The length of a menstrual cycle is the time from the start of a period to the start of the next.",
      },
      {
        type: "list",
        items: [
          "Normal frequency: between 24–38 days",
          "Normal duration: 4.5–8 days",
          "Normal volume: between 5–80 ml",
          "Regular cycle-to-cycle variation: between 2–20 days",
        ],
      },
      { type: "heading", level: 3, text: "Types of Menstrual Disorders" },
      { type: "heading", level: 4, text: "Amenorrhoea (Absent Periods)" },
      {
        type: "paragraph",
        text: "Amenorrhoea is the absence of menstrual periods and is classified into primary and secondary amenorrhoea. Primary amenorrhoea is when menstrual bleeding has never occurred. Secondary amenorrhoea is when menstrual periods are absent for 3 to 6 months.",
      },
      {
        type: "paragraph",
        text: "Less than 1% of women experience primary amenorrhoea. However, 3–5% of women experience at least 3 months of amenorrhoea in any given year. Pregnancy is the most common cause and should be excluded early in any evaluation.",
      },
      { type: "paragraph", text: "Causes include:" },
      {
        type: "list",
        items: [
          "Pregnancy and breastfeeding",
          "Menopause",
          "Oral contraceptive pills",
          "Certain medications (antipsychotics, chemotherapy, antidepressants)",
          "Low body weight or excessive exercise",
          "Stress",
          "Hormonal imbalance (e.g. overactive or underactive thyroid, PCOS)",
          "Structural problems (e.g. uterine scarring, structural abnormality of the vagina)",
        ],
      },
      { type: "heading", level: 4, text: "Oligomenorrhoea (Infrequent Periods)" },
      {
        type: "paragraph",
        text: "Oligomenorrhoea is infrequent menstruation — the time between each menstrual period is 35 days or longer, with fewer than ten periods a year. It is common for women to have irregular periods, especially at the beginning (up to 2 years after menarche) and near the end (1–2 years before menopause) of their reproductive lives.",
      },
      { type: "paragraph", text: "Common causes include:" },
      {
        type: "list",
        items: [
          "Structural problems (e.g. uterine scarring)",
          "Pregnancy",
          "Intensive exercise or extreme weight loss",
          "Physical illness or stress",
          "Polycystic ovarian syndrome (PCOS)",
          "Hormone disorders",
        ],
      },
      { type: "heading", level: 4, text: "Dysmenorrhoea (Painful Periods)" },
      {
        type: "paragraph",
        text: "Dysmenorrhoea refers to lower abdominal discomfort, pain and cramping associated with the onset of menstrual periods. Other symptoms include back pain, nausea, diarrhoea, fatigue and headaches.",
      },
      {
        type: "paragraph",
        text: "Painful periods can occur without an underlying problem, especially in young women (primary dysmenorrhoea). Most adolescents experience painful periods, and this usually decreases after pregnancy and with the use of oral contraceptive pills.",
      },
      {
        type: "paragraph",
        text: "In older women, painful periods are more often caused by underlying issues (secondary dysmenorrhoea). Secondary dysmenorrhoea often begins in the 20s or 30s after previously relatively painless cycles. Endometriosis is the most common cause of secondary dysmenorrhoea. Another common cause is fibroids.",
      },
      { type: "paragraph", text: "Diagnosis:" },
      {
        type: "list",
        items: [
          "No tests are specific to the diagnosis of primary dysmenorrhoea; however, certain laboratory studies can be performed to identify or exclude secondary dysmenorrhoea",
          "Imaging studies such as ultrasonography, CT scans or MRIs can be used if a pelvic abnormality is suspected",
          "Laparoscopy, hysteroscopy and dilation and curettage can also be performed",
        ],
      },
      { type: "paragraph", text: "Treatment:" },
      {
        type: "paragraph",
        text: "Treatment is based on the symptomatic relief of pain (e.g. local application of heat, NSAIDs, exercise) and correction of any secondary causes.",
      },
      { type: "heading", level: 4, text: "Menorrhagia (Heavy Menstrual Bleeding)" },
      {
        type: "paragraph",
        text: "Menorrhagia is defined as abnormally heavy or prolonged menstrual bleeding and can have a significant impact on day-to-day life. Many women with heavy menstrual bleeding do not have an underlying abnormality.",
      },
      {
        type: "paragraph",
        text: "Between 40–60% of women with heavy menstrual bleeding have no uterine, endocrine, haematological or infective pathology on investigation.",
      },
      { type: "paragraph", text: "Possible causes include:" },
      {
        type: "list",
        items: [
          "Uterine fibroids (20–30%)",
          "Uterine polyps (5–10%)",
          "Adenomyosis (5%)",
          "Pregnancy complications",
          "Bleeding disorders",
          "Medications",
          "Pelvic inflammatory disease",
          "Endometriosis",
        ],
      },
      { type: "paragraph", text: "Diagnosis:" },
      {
        type: "list",
        items: [
          "Complete medical history, physical examination and ultrasound",
          "Blood tests to check general blood levels and iron studies",
        ],
      },
      { type: "paragraph", text: "Treatment:" },
      {
        type: "paragraph",
        text: "Treatment is individualised, based on age, medical conditions and family history. Potential medical therapies include the use of NSAIDs, oral contraceptive pills (OCPs) and progestin. Surgical intervention options are also available, depending on the cause.",
      },
    ],
  },
  {
    id: "endo",
    title: "Endometriosis & Pelvic Pain",
    excerpt:
      "Endometriosis is the presence of normal uterine (endometrial) cells in abnormal locations other than the uterus and can cause significant pain and fertility problems.",
    image: "/images/conditions/end-pelv-pain.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Endometriosis?" },
      {
        type: "paragraph",
        text: "Endometriosis is the presence of normal uterine (endometrial) cells in abnormal locations other than the uterus. One third of women with endometriosis do not experience any symptoms, and symptoms vary widely between women. The most common symptoms include painful menstrual periods and pelvic pain. This pain can be significant enough to restrict daily activities. Moreover, one third of women diagnosed with endometriosis have trouble with fertility.",
      },
      {
        type: "paragraph",
        text: "Endometriosis is not restricted to adult women — up to 38% of adolescents presenting with chronic pelvic pain have endometriosis.",
      },
      { type: "heading", level: 3, text: "Symptoms" },
      {
        type: "list",
        items: [
          "Painful menstrual periods",
          "Heavy or irregular bleeding",
          "Pelvic pain",
          "Ovulation pain",
          "Painful sex",
          "Fertility problems",
          "Lower abdominal or back pain",
          "Bloating",
          "Bowel disturbances (diarrhoea, constipation, bleeding from bowel)",
          "Painful urination",
          "Nausea and vomiting",
          "Nausea and lethargy",
          "Premenstrual syndrome (PMS)",
        ],
      },
      {
        type: "paragraph",
        text: "Painful periods can be a normal occurrence; however, if you experience an abnormal amount of pain, it is important to consult your doctor.",
      },
      { type: "heading", level: 3, text: "Pelvic Pain" },
      {
        type: "paragraph",
        text: "There are many causes of chronic pelvic pain, and it is important to have a thorough review, as different causes may require different treatments. When the pelvic muscles become over-contracted, they may cause intermittent sharp pain and also give pain with intercourse, or when using your bowels or bladder.",
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "paragraph",
        text: "Diagnosis is based on taking a complete history, physical examination and laparoscopy. Certain laboratory studies and imaging studies including ultrasonography and MRI can also be used to assist in the diagnosis.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "paragraph",
        text: "While there is no cure for endometriosis, treatment revolves around pain relief and treating endometriosis-associated infertility. Treatment is tailored based on the severity of symptoms, age, the extent of the endometriosis and outcome requirements (i.e. improved fertility, reduced pain).",
      },
      {
        type: "list",
        items: [
          "Surgery — can be performed to remove the cell growth in abnormal locations. Surgery is generally more effective in the treatment of infertility.",
          "Hormone therapy — can be used to prevent the endometrial cells from growing. Options include progestins, GnRH agonists, and the combined oral contraceptive pill.",
          "Pain relief — medications such as NSAIDs can be used.",
          "Observation — in mild cases, monitoring with regular visits may be appropriate. Anti-prostaglandin drugs (NSAIDs such as ibuprofen and mefenamic acid) can help control associated pain.",
        ],
      },
      { type: "heading", level: 3, text: "Reducing Recurrence" },
      {
        type: "list",
        items: [
          "Aerobic exercise for five hours per week — studies show a 50% reduction in the risk of recurrence",
          "Childbearing — for some women, this reduces the risk of recurrence",
          "The contraceptive pill — prevents ovulation and suppresses endometriosis",
        ],
      },
    ],
  },
  {
    id: "fibroids",
    title: "Uterine Fibroids",
    excerpt:
      "Fibroids are abnormal growths in the uterus. Most women with uterine fibroids experience no symptoms, but they can cause heavy or painful periods, pressure symptoms, and fertility problems.",
    image: "/images/conditions/ut-fib.jpg",
    body: [
      { type: "heading", level: 3, text: "What are Fibroids?" },
      {
        type: "paragraph",
        text: "Fibroids are abnormal growths in the uterus. Most women with uterine fibroids experience no symptoms — only one third of women have symptoms. Symptoms can vary depending on where the fibroids are located, their size, and whether they are pressing against any organs, such as the bladder. Occasionally, fibroids can be associated with infertility, miscarriage and premature labour. However, in most cases, uterine fibroids do not cause a problem and can be left untreated.",
      },
      { type: "heading", level: 3, text: "Symptoms" },
      {
        type: "list",
        items: [
          "Lower back pain",
          "Heavy or painful periods",
          "Lengthy periods",
          "Spotting between periods",
          "Painful sex",
          "Feeling of heaviness or pressure in the back, bowel and bladder",
          "Swelling or lump in the lower abdomen",
          "Frequent urination",
        ],
      },
      { type: "heading", level: 3, text: "Causes & Risk Factors" },
      {
        type: "paragraph",
        text: "The exact cause of fibroids remains unclear; however, it is likely to be a combination of genetic changes and hormones. Risk factors include higher red meat intake, consumption of alcohol, and obesity.",
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "paragraph",
        text: "Diagnosis is based on pelvic exam and imaging tests including ultrasonography and pelvic MRI.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "paragraph",
        text: "Both medications and surgery can be used to treat uterine fibroids.",
      },
      {
        type: "list",
        items: [
          "Hormone therapy can be used to shrink fibroids",
          "Surgery — fibroids can be removed by hysteroscopy, laparoscopy or open surgery",
          "Hysterectomy — in some cases, surgery can be performed to remove the uterus either partially or completely",
        ],
      },
      { type: "heading", level: 3, text: "When Treatment is Needed" },
      {
        type: "paragraph",
        text: "In most cases, fibroids do not cause a problem and can be left untreated. Treatment is considered when fibroids cause symptoms that affect quality of life, or when they are associated with fertility problems.",
      },
    ],
  },
  {
    id: "prolapse",
    title: "Pelvic Organ Prolapse",
    excerpt:
      "Pelvic organ prolapse occurs when a tear in the tissues or a weakness of the pelvic floor causes pelvic organs to bulge into the vagina.",
    image: "/images/conditions/pel-pro.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Pelvic Organ Prolapse?" },
      {
        type: "paragraph",
        text: "Pelvic organs include the bladder, small intestine, rectum and uterus. Tissues called fascia and ligaments help to anchor these organs to the sidewalls of the pelvis. The pelvic floor muscles support these pelvic organs like a hammock. A tear in the tissues or a weakness of the pelvic floor can cause these organs to bulge into the vagina. This is called pelvic organ prolapse.",
      },
      {
        type: "paragraph",
        text: "Pelvic organ prolapse is common, with up to 40% of women experiencing a degree of prolapse in their lifetime. Although not life-threatening, it has a significant impact on quality of life, can affect perception of body image, and can cause depressive symptoms. It is associated with significant functional disturbances including anorectal, urinary and sexual function.",
      },
      { type: "heading", level: 3, text: "Types" },
      {
        type: "list",
        items: [
          "Cystocele — the bladder prolapses into the front wall of the vagina. This is the most common type.",
          "Uterine prolapse — the uterus and cervix prolapse into the vagina",
          "Urethrocele — the urethra prolapses into the vaginal wall",
          "Rectocele — the rectum descends and presses against the back wall of the vagina",
          "Enterocele — the area between the uterus and rectum presses into the vaginal wall",
        ],
      },
      { type: "heading", level: 3, text: "Symptoms" },
      {
        type: "list",
        items: [
          "Heavy sensation in the vagina",
          "Lump in the vagina, which you can see or feel",
          "Ache or discomfort in the pelvis",
          "Backache",
          "Painful sex",
          "Reduced urine flow or difficulty emptying bowel",
          "Leaking small amounts of urine when coughing, sneezing, laughing or running",
          "Recurring urinary tract infections",
        ],
      },
      { type: "heading", level: 3, text: "Risk Factors" },
      {
        type: "list",
        items: [
          "Vaginal birth — can lead to stretch or tear of the pelvic floor muscles and supporting tissues",
          "Menopause and ageing",
          "Pressure in the abdomen (e.g. obesity, chronic coughing, lifting heavy objects, constipation)",
          "Genetics",
          "Pelvic surgery",
        ],
      },
      { type: "heading", level: 3, text: "The Role of the Pelvic Floor" },
      {
        type: "paragraph",
        text: "The pelvic floor muscles are tightly slung between the tailbone (coccyx) and the pubic bone, and support the bowel, bladder, uterus and vagina. When the pelvic floor muscles are contracted, the internal organs are lifted and the sphincters tighten. If the muscles are weakened, the internal organs are no longer fully supported.",
      },
      {
        type: "paragraph",
        text: "The pelvic floor can be weakened by the weight of the uterus during pregnancy, vaginal childbirth, the pressure of obesity, chronic constipation, constant coughing, some forms of surgery, and lower levels of oestrogen after menopause.",
      },
      {
        type: "paragraph",
        text: "Pelvic floor exercises are designed to strengthen the muscles. Exercises include slow squeezes held for 5–10 seconds (repeat 10 times) and quick, short, strong squeezes (repeat 10 times). It is recommended to consult with a doctor, physiotherapist or continence advisor to ensure proper performance.",
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "paragraph",
        text: "Diagnosis is based on complete medical history and vaginal examination to identify prolapse.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "paragraph",
        text: "A variety of treatment options are available, based on the type of prolapse, severity, age and health status.",
      },
      {
        type: "list",
        items: [
          "Lifestyle modifications — weight loss (if overweight), avoiding heavy lifting, treating conditions like chronic coughing",
          "Pelvic floor exercises — strengthen the pelvic floor muscles",
          "Pessaries — a device inserted into the vagina to support the pelvic structures, requiring changing every 3–4 months",
          "Surgery — recommended if conservative treatment options do not provide relief. The type of surgery is based on age, history of previous pelvic surgery and future plans for pregnancy.",
        ],
      },
    ],
  },
  {
    id: "pcos",
    title: "Polycystic Ovarian Syndrome (PCOS)",
    excerpt:
      "PCOS is a hormonal disorder that affects women of reproductive age and can cause irregular periods, symptoms of high androgens, and fertility problems.",
    image: "/images/conditions/pcos.jpg",
    body: [
      { type: "heading", level: 3, text: "What is PCOS?" },
      {
        type: "paragraph",
        text: "PCOS is a hormonal disorder that affects women of reproductive age. It is a 'syndrome' — a group of symptoms that affects the ovaries and ovulation. The major features of PCOS are cysts in the ovaries, high levels of male hormones and irregular or skipped periods.",
      },
      {
        type: "paragraph",
        text: "In PCOS, multiple cysts are found in the ovaries. Each one of these cysts contains an immature egg that will not mature. Hormone levels are altered because the immature eggs don't ovulate and cannot stimulate the increased release of female hormones, such as oestrogen. The altered hormones disrupt the menstrual cycle. Because of this, most women with PCOS have fertility problems.",
      },
      {
        type: "paragraph",
        text: "The prevalence of PCOS is estimated conservatively at 6–7% of the population (approximately 400,000 Australian women). Obesity aggravates insulin resistance, and as obesity in the community increases, the prevalence of and complications from PCOS are expected to rise.",
      },
      { type: "heading", level: 3, text: "Symptoms" },
      {
        type: "list",
        items: [
          "Fertility problems",
          "Irregular periods",
          "Heavy bleeding",
          "Excess hair on face and body",
          "Male-pattern baldness",
          "Weight gain",
          "Acne",
        ],
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "paragraph",
        text: "The Rotterdam criteria require two of the following three for the diagnosis of PCOS:",
      },
      {
        type: "list",
        items: [
          "Polycystic ovaries (either 12 or more peripheral antral follicles or increased ovarian volume)",
          "Oligomenorrhoea or anovulation",
          "Clinical and/or biochemical signs of hyperandrogenism",
        ],
      },
      {
        type: "paragraph",
        text: "Diagnosis is based on a complete medical history and physical examination. The diagnosis can be confirmed through ultrasound and blood tests that detect certain hormone levels.",
      },
      { type: "heading", level: 3, text: "Long-term Health Risks" },
      {
        type: "paragraph",
        text: "Insulin resistance is central to this syndrome, driving increased androgen levels and resulting in impaired glucose tolerance and, potentially, an increase in cardiovascular disease. Women with PCOS should be fully informed about the long-term health consequences and advised about how they may reduce their risk.",
      },
      { type: "heading", level: 3, text: "Treatment & Lifestyle Management" },
      {
        type: "paragraph",
        text: "Treatment is based on signs and symptoms and tailored to individual needs.",
      },
      {
        type: "list",
        items: [
          "Weight loss — can have a very beneficial effect on balancing hormones and restoring regular periods in women who are overweight. Exercise and a change of diet can have a significant impact.",
          "Insulin sensitisers — such as Metformin, reduce the impact of insulin resistance and can also assist in weight loss",
          "Oral contraceptive pills — to help regulate menstrual cycles",
          "Ovulation-inducing drugs — such as Clomiphene (Serophene or Clomid) can stimulate the ovaries",
          "Injectable drugs (FSH) — if there is no response to Clomiphene; these require specialist facilities and close monitoring",
          "IVF treatment — may be necessary in very difficult situations",
        ],
      },
    ],
  },
  {
    id: "cervical-screening",
    title: "Cervical Screening & Abnormal Results",
    excerpt:
      "Cervical cancer screening tests the cells in the cervix to detect abnormal changes, including testing for HPV, which causes almost all cases of cervical cancer.",
    image: "/images/conditions/cy.jpg",
    body: [
      { type: "heading", level: 3, text: "Cervical Screening Explained" },
      {
        type: "paragraph",
        text: "Cervical cancer screening tests the cells in the cervix to detect any abnormal changes. This includes testing for the presence of Human Papillomavirus (HPV). HPV causes almost all cases of cervical cancer. It is a sexually transmitted infection, and when the infection is persistent, it can cause abnormal cells to develop on the cervix, which can become cancerous over time.",
      },
      {
        type: "paragraph",
        text: "A cervical screening test is performed every 5 years in women between 25 and 74 years old.",
      },
      { type: "heading", level: 3, text: "HPV & Cervical Cancer Link" },
      {
        type: "list",
        items: [
          "99.7% of all cervical cancers have HPV present",
          "There are many different types of HPV — around 50 types infect genital skin",
          "Some types (6 and 11) cause genital warts, which are harmless though unpleasant",
          "High-risk types (most commonly types 16 and 18) can cause cervical cancer",
          "HPV is spread through genital-skin to genital-skin contact during sexual activity",
        ],
      },
      { type: "heading", level: 3, text: "Abnormal Results — What They Mean" },
      {
        type: "paragraph",
        text: "A positive test indicates the presence of HPV. However, it is important to remember that the infection does not always lead to cervical cancer and most of the time, it clears by itself within 1 to 2 years.",
      },
      {
        type: "paragraph",
        text: "Low-grade abnormalities — most are caused by transient HPV infection. These minor cell changes usually clear up by themselves or require simple medical treatment. Most women with low-grade changes will be asked to have another test in 12 months, rather than the usual interval.",
      },
      {
        type: "paragraph",
        text: "High-grade abnormalities — the cell changes look more serious. These include moderate dysplasia (CIN 2) and severe dysplasia (CIN 3). Further tests and treatment are usually recommended.",
      },
      { type: "heading", level: 3, text: "Colposcopy" },
      {
        type: "paragraph",
        text: "A colposcope (an instrument that magnifies the cells of the cervix) gives the doctor a closer view of the extent and nature of the problem. A small tissue sample (biopsy) may be taken from the cervix during the colposcopy and examined in a laboratory.",
      },
      { type: "heading", level: 3, text: "Treatment of Abnormalities" },
      {
        type: "paragraph",
        text: "If a high-grade abnormality is confirmed with colposcopy and biopsy, treatment to remove the abnormal cells is usually recommended. Techniques include:",
      },
      {
        type: "list",
        items: [
          "Diathermy — a special heat-generating instrument is used to remove the abnormal cells. Can be done under general or local anaesthetic.",
          "Wire-loop excision (LLETZ) — the cells are gently removed from the surface of the cervix using a loop of wire. Often performed under local anaesthetic.",
        ],
      },
      { type: "heading", level: 3, text: "Follow-up" },
      {
        type: "paragraph",
        text: "Women who have had treatment for high-grade abnormal cell changes need more regular screening for the first two years following treatment. A test for high-risk HPV types is also used to monitor whether the HPV infection has cleared. Once results return to normal for two years in a row, routine screening intervals can resume.",
      },
      { type: "heading", level: 3, text: "Who Still Needs Screening" },
      {
        type: "list",
        items: [
          "Menopause does not protect women from cervical cancer — most cases occur in women older than 50 years",
          "Women who have had a hysterectomy may still need screening if the cervix was retained, if the hysterectomy was for gynaecological cancer, or if there was a history of significant abnormalities",
          "Screening is important for all women who have ever been sexually active, regardless of number of partners, sexual orientation, or how long since last sexual activity",
        ],
      },
      { type: "heading", level: 3, text: "Prevention" },
      {
        type: "list",
        items: [
          "Gardasil vaccines are available against the common types of HPV that cause cervical cancer and are usually provided to 11–12-year-old girls as part of their recommended vaccine schedule",
        ],
      },
    ],
  },
  {
    id: "cancer",
    title: "Gynaecological Cancers",
    excerpt:
      "Gynaecological cancers include ovarian, uterine, and cervical cancer. Early detection and diagnosis is key to a good prognosis.",
    image: "/images/conditions/ov-can.jpg",
    body: [
      { type: "heading", level: 3, text: "Ovarian Cancer" },
      {
        type: "paragraph",
        text: "Ovarian cancer is the abnormal growth of cells in the ovaries. Every day, 4 Australian women are diagnosed with ovarian cancer.",
      },
      { type: "paragraph", text: "Types:" },
      {
        type: "list",
        items: [
          "Epithelial — cancer that arises from cells that cover the ovary (90% of ovarian cancers)",
          "Germ cell — begins in cells that mature into eggs (5%)",
          "Stromal — begins in cells that release female hormones (5%)",
        ],
      },
      { type: "paragraph", text: "Risk factors:" },
      {
        type: "list",
        items: [
          "Age — most ovarian cancers develop after menopause",
          "Family history",
          "Obesity",
          "Women who have never been pregnant have a higher risk",
          "Infertility",
          "Oestrogen therapy and hormone therapy",
          "Note: oral contraceptive pills lower the risk",
        ],
      },
      { type: "paragraph", text: "Signs and symptoms:" },
      {
        type: "list",
        items: [
          "Bloating",
          "Abdominal pain or pelvic pain",
          "Difficulty eating",
          "Indigestion",
          "Frequent or urgent urination",
          "Menstrual irregularities",
        ],
      },
      {
        type: "paragraph",
        text: "It is important to see your doctor if you have experienced the above symptoms, they are unusual for you, and they have been persistent over a 4-week period.",
      },
      { type: "paragraph", text: "Diagnosis:" },
      {
        type: "list",
        items: [
          "Physical examination",
          "Blood tests — particularly the CA125 blood test (CA125 is a protein whose levels are often higher than normal in women with ovarian cancer)",
          "Imaging tests — transvaginal ultrasound, abdominal ultrasound, CT scans, MRI, PET scans",
        ],
      },
      { type: "paragraph", text: "Treatment:" },
      {
        type: "paragraph",
        text: "Treatment depends on the extent of cancer spread. A specialised treatment team will provide individualised care. Options may include surgery, chemotherapy, hormone therapy, and radiation therapy.",
      },
      { type: "paragraph", text: "Prognosis:" },
      {
        type: "paragraph",
        text: "Varies depending on when the cancer is diagnosed, the extent of spread and individual circumstances. Early detection and diagnosis is key to a good prognosis.",
      },
      { type: "hr" },
      { type: "heading", level: 3, text: "Uterine Cancer" },
      {
        type: "paragraph",
        text: "Uterine cancer is the abnormal growth of cells lining the uterus, the muscle tissue or the connective tissue. This is the most commonly diagnosed gynaecological cancer in Australia.",
      },
      { type: "paragraph", text: "Types:" },
      {
        type: "list",
        items: [
          "Endometrial cancers — begin in the cells that line the uterus (75% of uterine cancers)",
          "Uterine sarcomas — develop from the uterine muscles",
        ],
      },
      { type: "paragraph", text: "Symptoms:" },
      {
        type: "list",
        items: [
          "Unusual vaginal bleeding (the most common symptom)",
          "Watery vaginal discharge",
          "Pain with urination",
          "Pain with sex",
          "Pelvic pain",
        ],
      },
      { type: "paragraph", text: "Risk factors:" },
      {
        type: "list",
        items: [
          "Age — after menopause",
          "Infertility",
          "Obesity",
          "High blood pressure",
          "Diabetes",
          "Family history of ovarian, uterine, breast or bowel cancer",
          "Oestrogen/hormone replacement therapy",
        ],
      },
      { type: "paragraph", text: "Diagnosis:" },
      {
        type: "list",
        items: [
          "Physical examination",
          "Ultrasound",
          "Hysteroscopy",
          "Biopsy",
          "Blood and urine tests",
        ],
      },
      { type: "paragraph", text: "Treatment:" },
      {
        type: "paragraph",
        text: "Depends on the extent of cancer spread. For most women, particularly if diagnosed early, surgery will be the only treatment required. The most common form involves removal of the uterus and cervix (total hysterectomy). Other options include radiotherapy, hormone treatment, and chemotherapy.",
      },
      { type: "paragraph", text: "Prognosis:" },
      {
        type: "paragraph",
        text: "Early detection and diagnosis is key. Uterine cancer can be treated effectively when found early.",
      },
      { type: "hr" },
      { type: "heading", level: 3, text: "Cervical Cancer" },
      {
        type: "paragraph",
        text: "Cervical cancer is the abnormal growth of cells lining the cervix. The most common type is squamous cell carcinoma, accounting for 80% of cases. Adenocarcinoma is less common and more difficult to diagnose.",
      },
      { type: "paragraph", text: "Signs and symptoms:" },
      {
        type: "list",
        items: [
          "Vaginal bleeding between periods",
          "Heavier or longer than usual menstrual bleeding",
          "Bleeding after intercourse",
          "Pain during intercourse",
          "Unusual vaginal discharge",
          "Vaginal bleeding after menopause",
          "Excessive tiredness",
          "Leg pain or swelling",
          "Low back pain",
        ],
      },
      { type: "paragraph", text: "Causes:" },
      {
        type: "list",
        items: ["99.7% of all cervical cancers have HPV present", "Smoking is also a major risk factor"],
      },
      { type: "paragraph", text: "Diagnosis:" },
      {
        type: "list",
        items: [
          "Colposcopy — identifies any abnormal cells in the cervix",
          "Biopsy — sample tissue is removed from the cervix to be examined in the lab",
        ],
      },
      { type: "paragraph", text: "Treatment:" },
      {
        type: "paragraph",
        text: "Treatment depends on the spread of cancer. Options include surgery, radiotherapy, and chemotherapy.",
      },
      { type: "paragraph", text: "Prognosis:" },
      { type: "paragraph", text: "Early detection and diagnosis is key. Most women with early cervical cancer will be cured." },
      { type: "paragraph", text: "Prevention:" },
      { type: "paragraph", text: "Gardasil vaccines are available against the common types of HPV that cause cervical cancer." },
    ],
  },
  {
    id: "menopause",
    title: "Menopause & HRT",
    excerpt:
      "Menopause is the final menstrual period and occurs because the ovaries stop ovulating and no longer produce oestrogen. Symptoms can significantly impact quality of life.",
    image: "/images/conditions/meno.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Menopause?" },
      {
        type: "paragraph",
        text: "Menopause is the final menstrual period. It marks the end of menstruation in a woman's life. It occurs because the ovaries stop ovulating (releasing a mature egg monthly) and no longer produce oestrogen. Menopause can occur naturally at the expected age, prematurely or early. It can also occur as a result of surgery or cancer treatment.",
      },
      {
        type: "paragraph",
        text: "The average age of natural menopause in Australia is around 51 years. The period leading up to menopause is called perimenopause, during which hormone levels fluctuate and symptoms may begin.",
      },
      { type: "heading", level: 3, text: "Symptoms" },
      {
        type: "list",
        items: [
          "Hot flushes",
          "Night sweats",
          "Aches and pains",
          "Headaches",
          "Irritability",
          "Reduced sex drive",
          "Vaginal dryness",
          "Discomfort with sexual intercourse",
          "Tiredness",
          "Difficulty sleeping",
        ],
      },
      { type: "heading", level: 3, text: "Long-term Health Risks" },
      {
        type: "paragraph",
        text: "There are long-term health risks associated with menopause, including the risk of osteoporosis (and therefore increased risk of fractures) and an increased risk of heart disease.",
      },
      { type: "heading", level: 3, text: "Management Options" },
      {
        type: "list",
        items: [
          "Healthy diet — includes a wide variety of food with vegetables, fruits, whole grains and small portions of lean meat, fish or chicken, and low-fat dairy foods with high calcium content",
          "Regular exercise — about 45 minutes of moderate exercise most days a week",
          "Reducing stress",
          "Quitting smoking",
          "Hormone Replacement Therapy (HRT)",
        ],
      },
      { type: "heading", level: 3, text: "Hormone Replacement Therapy (HRT)" },
      {
        type: "paragraph",
        text: "HRT is medication that contains hormones that the body stops producing after menopause. It is an effective way of reducing the symptoms of menopause and reduces the risks of osteoporosis. HRT replaces hormones that are at a lower level as menopause approaches.",
      },
      {
        type: "paragraph",
        text: "HRT can be taken as tablets, patches, gels, or implants. The type of HRT recommended will depend on individual symptoms, medical history and preferences. The benefits and risks of HRT should be discussed with your doctor.",
      },
    ],
  },
  {
    id: "osteoporosis",
    title: "Osteoporosis",
    excerpt:
      "Osteoporosis is a condition characterised by fragile bones and increased risk of fractures. Menopause and reduced oestrogen are major drivers of bone loss.",
    image: "/images/conditions/ostro.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Osteoporosis?" },
      {
        type: "paragraph",
        text: "Bone is made of calcium and other minerals and is constantly being broken down and renewed. With age, the amount of bone broken down exceeds the amount being replaced. Hormones such as oestrogen are vital in maintaining bone strength, and menopause leads to a significant decline in oestrogen levels. This leads to rapid bone loss in the years following menopause.",
      },
      {
        type: "paragraph",
        text: "Osteoporosis is a condition characterised by fragile bones and therefore increased risk of fractures. One in two Australian women after the age of 60 will have a fracture related to osteoporosis.",
      },
      { type: "heading", level: 3, text: "Link to Menopause & Oestrogen Decline" },
      {
        type: "paragraph",
        text: "The significant decline in oestrogen levels at menopause is a major driver of bone loss. This is why osteoporosis risk increases markedly in the years following menopause.",
      },
      { type: "heading", level: 3, text: "Prevention & Lifestyle" },
      {
        type: "list",
        items: [
          "Adequate intake of dietary calcium",
          "Maintaining adequate vitamin D levels",
          "Exercising regularly: 30–40 minutes most days of the week; weight-bearing exercises are especially recommended (e.g. running, tennis, walking, aerobic activity)",
          "Quit smoking",
        ],
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "paragraph",
        text: "Diagnosis of osteoporosis is commonly made with a bone mineral density scan. These scans may be advised around the time of menopause.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      { type: "paragraph", text: "Treatment is based on preventing further bone loss and strengthening the existing bone:" },
      {
        type: "list",
        items: ["Vitamin D and calcium supplements", "Hormone replacement therapy (HRT)", "Bisphosphonates", "Denosumab", "Teriparatide"],
      },
      {
        type: "paragraph",
        text: "Further management includes fall prevention, exercise and balance training, review of medications that may increase the risk of falling, and adequate vitamin D intake.",
      },
    ],
  },
  {
    id: "incontinence",
    title: "Incontinence",
    excerpt:
      "Urinary incontinence is the loss of bladder control. It is common and treatable, but many people do not seek help due to embarrassment.",
    image: "/images/conditions/incont.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Urinary Incontinence?" },
      {
        type: "paragraph",
        text: "Urinary incontinence is the loss of bladder control. It is a common condition that can be distressing and can have an impact on quality of life. Almost 40% of Australian women are affected by urinary incontinence, and a majority do not seek treatment due to embarrassment.",
      },
      { type: "heading", level: 3, text: "Types" },
      {
        type: "list",
        items: [
          "Urge incontinence — frequent, sudden and intense need to pass urine followed by a loss of bladder control",
          "Stress incontinence — loss of bladder control with physical activities such as running, walking, exercising, laughing or sneezing",
          "Overflow incontinence — caused by an inability of the bladder to empty fully; the bladder overfills and leakage occurs",
          "Functional incontinence — occurs when a person is aware of the need to urinate but is unable to get to the bathroom due to a physical or mental reason (e.g. impaired mobility, dementia)",
        ],
      },
      { type: "heading", level: 3, text: "Risk Factors" },
      {
        type: "list",
        items: [
          "Pregnancy and childbirth",
          "Pelvic surgery",
          "Menopause",
          "Obesity",
          "Urinary tract infections",
          "Constipation",
          "Certain health conditions (e.g. diabetes, stroke, heart conditions, respiratory conditions)",
          "Certain medications",
        ],
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "paragraph",
        text: "Diagnosis is based on a full medical history and tests that assess how the bladder functions and whether it empties well.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "paragraph",
        text: "Treatment varies with the type of incontinence and usually involves a combination of lifestyle changes and medication.",
      },
      {
        type: "list",
        items: [
          "Lifestyle changes — adequate consumption of fluids, weight loss, quitting smoking, reduced caffeine intake",
          "Behavioural modification (bladder training) — developing a routine of regular urination",
          "Pelvic floor exercises — can be used to treat some forms of incontinence",
          "Medications — can be used to treat some forms of incontinence",
          "Surgery — the choice depends on the underlying cause",
          "Incontinence aids — pads or catheters",
        ],
      },
      { type: "heading", level: 3, text: "Prevention" },
      {
        type: "list",
        items: [
          "Regular exercise",
          "Maintaining body weight",
          "Pelvic floor exercises",
          "Practising good toileting habits",
          "Avoid or quit smoking",
        ],
      },
      { type: "heading", level: 3, text: "Where to Get Help" },
      {
        type: "list",
        items: [
          "Your doctor",
          "Local continence clinic or service",
          "A continence or pelvic floor physiotherapist",
          "National Continence Helpline: 1800 33 00 66",
        ],
      },
    ],
  },
  {
    id: "pid",
    title: "Pelvic Inflammatory Disease (PID)",
    excerpt:
      "PID refers to infection or inflammation of pelvic organs and tissues, usually caused by bacterial spread from the vagina into the uterus, fallopian tubes or ovaries.",
    image: "/images/conditions/pid.jpg",
    body: [
      { type: "heading", level: 3, text: "What is PID?" },
      {
        type: "paragraph",
        text: "PID refers to infection or inflammation of pelvic organs and tissues. It is usually caused by bacterial spread from the vagina into the uterus, fallopian tubes or ovaries. The infection is usually sexually transmitted; however, it can occur after a ruptured appendix or a bowel infection. Scarring and blocking of fallopian tubes can occur as a long-term complication of PID, and this can lead to infertility or ectopic pregnancy.",
      },
      { type: "heading", level: 3, text: "Causes & Risk Factors" },
      {
        type: "paragraph",
        text: "Many types of bacteria can cause PID; however, the most common infections are gonorrhoea or chlamydia. These bacteria are usually sexually transmitted.",
      },
      { type: "paragraph", text: "Risk factors include:" },
      {
        type: "list",
        items: [
          "Having multiple sexual partners",
          "Being sexually active under the age of 25",
          "Having sex without a condom",
          "Douching",
          "Previous history of PID",
          "History of STI",
        ],
      },
      { type: "heading", level: 3, text: "Signs & Symptoms" },
      {
        type: "paragraph",
        text: "It is important to note that often, women don't experience any symptoms with PID. However, some women do experience symptoms including:",
      },
      {
        type: "list",
        items: [
          "Lower abdominal and pelvic pain",
          "Heavy vaginal discharge",
          "Abnormal vaginal bleeding (between menstrual periods, during or after intercourse)",
          "Difficulty in urination",
          "Painful urination",
          "Fever",
        ],
      },
      { type: "heading", level: 3, text: "Diagnosis" },
      {
        type: "paragraph",
        text: "PID can be difficult to diagnose because the symptoms are often mild and nonspecific. However, a swab is usually taken from the vagina and cervix to test for the presence of bacteria. Additional tests include blood and urine tests. Urine is tested for the presence of particular bacteria associated with gonorrhoea and chlamydia. Pelvic examination can be performed if there are symptoms of lower abdominal pain. Pelvic ultrasound can be used to look for enlarged fallopian tubes or scar tissue. Laparoscopy can also be performed to diagnose PID.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "paragraph",
        text: "Early treatment is key to reduce the likelihood of long-term complications such as infertility and ectopic pregnancies. PID is generally treated with a combination of antibiotics. It is important to continue taking the antibiotics as prescribed for the full duration, even if symptoms resolve. It is best to avoid sex during this time. It is also recommended to contact any sexual partners within the past six months to advise testing. If PID is severe, hospital admission for treatment may be needed.",
      },
      { type: "heading", level: 3, text: "Long-term Complications" },
      {
        type: "list",
        items: ["Infertility — due to scarring and blocking of fallopian tubes", "Ectopic pregnancy", "Chronic pelvic pain"],
      },
    ],
  },
  {
    id: "recurrent-uti",
    title: "Recurrent UTI",
    excerpt:
      "Recurrent urinary tract infections (UTIs) are infections of the urinary tract that either don't respond to treatment or keep recurring.",
    image: "/images/conditions/uti.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Recurrent UTI?" },
      {
        type: "paragraph",
        text: "Recurrent urinary tract infections (UTIs) are infections of the urinary tract that either don't respond to treatment or keep recurring. They are more common in females than males.",
      },
      { type: "heading", level: 3, text: "Symptoms" },
      {
        type: "list",
        items: [
          "Lower abdominal discomfort",
          "Having to pass urine very often",
          "Rushing to pass urine",
          "Burning or stinging when you pass urine",
          "High temperature",
          "Foul-smelling urine",
        ],
      },
      { type: "heading", level: 3, text: "Causes" },
      {
        type: "paragraph",
        text: "In the majority of cases, there are no particular underlying causes for having UTIs. Sometimes, sexual intercourse can trigger an infection for women. Occasionally, recurrent UTI can be associated with other issues. Scans such as cystoscopy or ultrasound may be needed to identify the cause.",
      },
      { type: "paragraph", text: "Possible underlying causes include:" },
      {
        type: "list",
        items: [
          "Oestrogen deficiency (in women who have been through menopause)",
          "Poor bladder emptying",
          "Narrowing of the urethra",
          "Kidney or bladder stones",
          "Diabetes",
        ],
      },
      { type: "paragraph", text: "Risk factors include:" },
      {
        type: "list",
        items: [
          "Female anatomy — females have a shorter urethra, which shortens the distance bacteria must travel to reach the bladder",
          "Sexual activity — sexually active females are more prone to UTIs; new sexual partners also increase the risk",
          "Menopause — a decline in oestrogen causes changes in the urinary tract, making females more vulnerable to infection",
          "Kidney stones — blockages in the urinary tract can trap urine in the bladder",
          "A suppressed immune system — diabetes and other diseases that impair the immune system",
        ],
      },
      { type: "heading", level: 3, text: "Complications" },
      {
        type: "paragraph",
        text: "When treated promptly and properly, UTIs rarely lead to complications, but untreated UTIs can have serious consequences including recurrent infections, permanent kidney damage, and sepsis.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      { type: "paragraph", text: "For simple infection: Antibiotics such as trimethoprim/sulfamethoxazole, fosfomycin, nitrofurantoin, cephalexin, or ceftriaxone." },
      { type: "paragraph", text: "For complicated infection: Fluoroquinolones (e.g. ciprofloxacin, levofloxacin)." },
      { type: "paragraph", text: "For frequent infection:" },
      {
        type: "list",
        items: [
          "Low-dose antibiotics, initially for six months but sometimes longer",
          "Self-diagnosis and treatment, if you stay in touch with your doctor",
          "A single dose of antibiotic after sexual intercourse if infections are related to sexual activity",
          "Vaginal oestrogen therapy if postmenopausal",
        ],
      },
      { type: "heading", level: 3, text: "Lifestyle & Home Remedies" },
      {
        type: "list",
        items: [
          "Drink lots of water to dilute urine and flush out bacteria",
          "Avoid drinks that may irritate the bladder (coffee, alcohol, soft drinks containing citrus juices or caffeine)",
          "Use heating pads to the abdomen to minimise bladder pressure or discomfort",
          "Cranberry products (juice or tablet form) may have infection-fighting properties",
        ],
      },
    ],
  },
  {
    id: "contraception",
    title: "Contraception",
    excerpt:
      "Contraception reduces the likelihood of pregnancy, but condom use is still necessary to prevent sexually transmitted infections.",
    image: "/images/conditions/contr.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Contraception?" },
      {
        type: "paragraph",
        text: "Contraception reduces the likelihood of pregnancy. However, condom use is still necessary to prevent sexually transmitted infections. In Australia, there are more than 20,000 new sexually transmitted infections every year. One of the most common is chlamydia, which can lead to infertility if left untreated.",
      },
      { type: "heading", level: 3, text: "Methods Overview" },
      { type: "paragraph", text: "Barrier Methods" },
      { type: "list", items: ["Condoms and diaphragms — act as barriers to prevent the sperm entering the uterus"] },
      { type: "paragraph", text: "Hormonal Methods" },
      {
        type: "list",
        items: [
          "Contraceptive pills — there are two main types: the combined pill and the progestogen-only pill (mini pill)",
          "The vaginal ring — contains the same two hormones as some types of the Pill; works in the same way to prevent an egg being released each month",
        ],
      },
      { type: "paragraph", text: "Long-Acting Reversible Contraceptives (LARCs)" },
      {
        type: "list",
        items: [
          "Intrauterine Device (IUD) — a small contraceptive device placed inside the uterus. There are two kinds: the copper IUD and the progestogen IUD.",
          "Contraceptive implants — a small, thin, flexible rod that contains a hormone to help prevent pregnancy",
        ],
      },
      { type: "paragraph", text: "Injectable Contraception" },
      { type: "list", items: ["Depo Provera — a hormone used for contraception, given by injection; its effects last for three months at a time"] },
      { type: "paragraph", text: "Emergency Contraception" },
      {
        type: "list",
        items: [
          "The morning after pill — if you have had unprotected sex or a broken condom, the emergency pill can prevent a pregnancy from starting if taken within a few days",
        ],
      },
      { type: "paragraph", text: "Permanent Contraception" },
      {
        type: "list",
        items: ["Tubal ligation (sterilisation) can be performed laparoscopically as a permanent method of contraception"],
      },
      { type: "heading", level: 3, text: "Choosing the Right Option" },
      {
        type: "paragraph",
        text: "The best contraception method depends on individual circumstances, health history and preferences. A discussion with your doctor can help determine the most suitable option.",
      },
    ],
  },
  {
    id: "fertility",
    title: "Fertility Assessment",
    excerpt:
      "If you’ve been trying to conceive without success, investigations can identify treatable causes and guide next steps.",
    image: "/images/conditions/fert-assess.jpg",
    body: [
      { type: "heading", level: 3, text: "When to Seek Help" },
      {
        type: "paragraph",
        text: "The odds of a young fertile couple conceiving by having sexual intercourse around the time of ovulation are approximately one in five every month. A couple isn't considered to have fertility problems until they have tried and failed to conceive for one year.",
      },
      {
        type: "paragraph",
        text: "Approximately 20% of couples experience fertility difficulties. Around 30% of fertility problems originate in the woman, another 30% originate in the man, 30% are found in both partners, and no cause is found in around 1 in 10 couples (unexplained or idiopathic infertility).",
      },
      { type: "heading", level: 3, text: "Common Causes of Female Infertility" },
      {
        type: "list",
        items: [
          "Ovulation problems",
          "Polycystic ovary syndrome (PCOS)",
          "Problems with the fallopian tubes",
          "Problems with the uterus (e.g. fibroids, endometriosis)",
          "Age — fertility declines after age 35",
          "Smoking",
          "Sexually transmitted infections",
          "Being overweight or underweight",
        ],
      },
      { type: "heading", level: 3, text: "Investigations" },
      {
        type: "paragraph",
        text: "Investigating suspected infertility requires tests for both the woman and her partner. Tests for the woman may include:",
      },
      {
        type: "list",
        items: [
          "Physical examination, including medical history",
          "Blood tests — to check for the presence of ovulation hormones",
          "Laparoscopy — a keyhole surgical procedure in which an instrument is inserted through a small incision in the abdomen so that the reproductive organs can be examined",
          "Ultrasound scans — to check for the presence of fibroids or other abnormalities",
        ],
      },
      { type: "paragraph", text: "The male partner's semen may also be analysed to make sure that he is fertile." },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "paragraph",
        text: "Treatment options for female infertility depend on the cause, but may include:",
      },
      {
        type: "list",
        items: ["Surgery", "Ovulation induction (using hormone therapy)", "Assisted reproductive technologies (ART), including in vitro fertilisation (IVF)"],
      },
    ],
  },
  {
    id: "miscarriage",
    title: "Recurrent Miscarriage",
    excerpt:
      "If you have three or more consecutive early pregnancy losses, this is called recurrent miscarriage. A structured evaluation can identify contributing factors and guide treatment.",
    image: "/images/conditions/mis-car.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Recurrent Miscarriage?" },
      {
        type: "paragraph",
        text: "Miscarriages are a common occurrence, with one in six pregnancies ending before week 20. If you have three or more consecutive early pregnancy losses, this is called recurrent miscarriage, and it affects about 2% of women trying to have a baby.",
      },
      {
        type: "paragraph",
        text: "The vast majority of patients who have experienced a miscarriage will go on to achieve a healthy family, so it is important to stay positive.",
      },
      { type: "heading", level: 3, text: "Causes" },
      { type: "paragraph", text: "Some of the causes of miscarriage include:" },
      {
        type: "list",
        items: [
          "Random chromosome abnormalities",
          "Genetic abnormalities",
          "Parental chromosome abnormalities",
          "Uterine abnormalities",
          "Immune causes",
          "Blood clotting disorders",
          "Other medical conditions",
          "Hormone imbalances",
        ],
      },
      { type: "paragraph", text: "Age is also an important factor. After a woman has turned 43, there is a 50% chance a pregnancy will spontaneously miscarry." },
      { type: "heading", level: 3, text: "Investigations" },
      {
        type: "paragraph",
        text: "Chromosome Testing — the most valuable study to evaluate the reason why a miscarriage has occurred is chromosome analysis of the tissue which is miscarried. This can only be performed at the time of the miscarriage. If the miscarriage resulted from a chromosome mishap, extensive blood studies and tests may be avoided. Chromosome testing of the parents can also be performed.",
      },
      {
        type: "paragraph",
        text: "Structural Problems — minor abnormalities in the way the uterus formed during development may predispose a woman to miscarry. Fibroid tumours and scar tissue within the uterus may also cause pregnancy loss. The uterus is evaluated by means of ultrasound or MRI, direct visualisation with a telescope (hysteroscopy), and/or a specialised x-ray known as hysterosalpinogram (HSG).",
      },
      {
        type: "paragraph",
        text: "Immunologic Problems — the woman's immune system may inappropriately attack pregnancy tissue. Blood tests may reveal immune molecules such as anti-cardiolipin antibody or the lupus anticoagulant.",
      },
      {
        type: "paragraph",
        text: "Hormone Disorders — a deficiency of the hormone progesterone will sometimes prevent successful implantation of a pregnancy. Disorders of thyroid, prolactin and insulin may also be investigated with blood tests.",
      },
      {
        type: "paragraph",
        text: "Infection — sometimes women who have suffered several early losses will be checked for vaginal bacterial imbalance (BV) or ureaplasma infection.",
      },
      {
        type: "paragraph",
        text: "Coagulation Disorders — some women have inherited a genetic trait allowing their blood to clot too easily. The high oestrogen levels of pregnancy may accentuate this tendency to clot, resulting in loss of blood flow to the pregnancy and resultant miscarriage. These traits are able to be identified through blood tests.",
      },
      { type: "heading", level: 3, text: "Treatment" },
      {
        type: "paragraph",
        text: "Treatment depends on the identified cause. Where a cause is found, targeted treatment can be offered. In 50–75% of recurrent miscarriages, the cause is unknown.",
      },
      { type: "heading", level: 3, text: "Emotional Support" },
      {
        type: "paragraph",
        text: "Pathology tests are sometimes performed after a miscarriage, but usually, no cause can be identified. This can add to feelings of distress and may lead to feelings of guilt. However, a miscarriage is rarely caused by anything the mother did or didn't do. In the majority of cases, the next pregnancy proceeds to full term.",
      },
      { type: "paragraph", text: "Don't blame yourself for a miscarriage." },
    ],
  },
];

export function getServiceBody(id: string): ServiceBody | null {
  return servicesBody.find((x) => x.id === id) ?? null;
}


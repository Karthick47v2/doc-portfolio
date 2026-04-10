import type { ContentBlock } from "@/lib/content/services-body";

export type ProcedureBody = {
  /** Route slug (kept stable for internal links/SEO). */
  id: string;
  /** Display title (matches CoNTENT.md headings). */
  title: string;
  /** Short summary used on index cards. */
  excerpt: string;
  /** Path to a hero photo inside /public (e.g. "/images/procedures/lapara.jpg"). */
  image?: string;
  /** Verbatim-ish blocks copied from CoNTENT.md (structured, not markdown). */
  body: ContentBlock[];
};

export const proceduresBody: ProcedureBody[] = [
  {
    id: "laparoscopic-surgery",
    title: "Laparoscopic Surgery",
    excerpt:
      "Laparoscopic (keyhole) surgery is performed through small incisions, often with less pain, smaller scars and faster recovery than open surgery.",
    image: "/images/procedures/lapara.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Laparoscopic Surgery?" },
      {
        type: "paragraph",
        text: "Laparoscopic surgery — also known as 'keyhole surgery' or 'minimally invasive surgery' — describes surgical operations which are performed through small incisions in the skin as opposed to the conventional approach that requires a much larger incision.",
      },
      {
        type: "paragraph",
        text: "Laparoscopic surgery generally requires less than a 1 cm incision through which the laparoscope is inserted into the body cavity. CO2 gas is also introduced into the cavity to move the abdominal wall away from the organs and allow the surgeon to perform the surgery. Other small (0.5 cm) incisions may also be needed to insert other instruments.",
      },
      { type: "heading", level: 3, text: "Conditions Treated" },
      { type: "paragraph", text: "Laparoscopic surgery may be used for:" },
      {
        type: "list",
        items: [
          "Total Laparoscopic Hysterectomy",
          "Ovarian cystectomy",
          "Risk-reducing surgery (oophorectomy)",
          "Permanent contraception (tubal ligation)",
          "Resection of endometriosis",
          "Diagnostic laparoscopy for pelvic pain",
        ],
      },
      { type: "heading", level: 3, text: "Benefits Over Open Surgery" },
      {
        type: "list",
        items: [
          "Substantial reduction in pain and discomfort post-surgery",
          "Patients can often go home the same day or the following day",
          "Smaller post-operative scars",
          "Lower chance of internal scarring (adhesions) compared to conventional surgery",
          "Magnification of the operative area on a large screen, aiding precision",
        ],
      },
      { type: "heading", level: 3, text: "Recovery" },
      {
        type: "list",
        items: [
          "You will need someone to drive you home as the anaesthesia may cause grogginess and tiredness",
          "Do not remove the dressing over the incision for the first two days; keep the area clean and dry",
          "The incision usually heals in about 5 days",
          "Activity restrictions such as no heavy lifting — follow your surgeon's instructions",
          "You may feel soreness around the incision area; pain medicine or NSAIDs may be recommended",
          "If the abdomen was distended with gas, you may experience discomfort in the abdomen, chest, or shoulder area for a couple of days while the excess gas is being absorbed",
        ],
      },
      { type: "heading", level: 3, text: "Risks" },
      { type: "paragraph", text: "All surgeries carry some degree of risk. For laparoscopic surgery, possible complications include:" },
      {
        type: "list",
        items: [
          "Fever or chills",
          "Abdominal pain that becomes more intense over time",
          "Redness, swelling, bleeding, or drainage at the incision sites",
          "Nausea or vomiting",
          "Shortness of breath",
          "Light-headedness",
          "Cardiac arrhythmias (rare)",
          "Puncture of internal organs (rare)",
          "Bleeding into the abdominal cavity",
          "Allergic reactions to the anaesthetic",
          "Blood clots in veins of the legs",
        ],
      },
      { type: "heading", level: 3, text: "When to Contact Your Doctor" },
      {
        type: "paragraph",
        text: "Contact your doctor immediately if you have a fever, chills, increased pain, bleeding or fluid leakage from the incisions, chest pain, shortness of breath, leg pain, or dizziness.",
      },
    ],
  },
  {
    id: "hysteroscopic-surgery",
    title: "Hysteroscopic Surgery",
    excerpt:
      "Hysteroscopy inspects the uterine cavity via the cervix and can be diagnostic or operative, without abdominal incisions.",
    image: "/images/procedures/hyst-sur.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Hysteroscopic Surgery?" },
      {
        type: "paragraph",
        text: "Hysteroscopy is the inspection of the uterine cavity by endoscopy with access through the cervix. It allows for the diagnosis of intrauterine pathology and serves as a method for surgical intervention (operative hysteroscopy). A thin telescope is inserted through the cervix without the need for any surgical cuts.",
      },
      {
        type: "paragraph",
        text: "Operative hysteroscopy is a minimally invasive gynaecological procedure in which an endoscopic optical lens is inserted through the cervix into the endometrial cavity to direct treatment of various types of intrauterine pathology.",
      },
      { type: "heading", level: 3, text: "Conditions Treated" },
      { type: "paragraph", text: "Abnormal uterine or heavy menstrual bleeding — hysteroscopy is frequently used in the evaluation of abnormal uterine bleeding (AUB) or heavy menstrual bleeding (HMB)." },
      { type: "paragraph", text: "Submucosal fibroids — hysteroscopic removal is indicated if they are thought to be the cause of AUB or infertility. A hysteroscopic myomectomy can be offered for some uterine fibroids." },
      { type: "paragraph", text: "Uterine polyps — endometrial polyps can cause AUB and may also be implicated in cases of infertility. Studies indicate that hysteroscopic polypectomy improves fertility outcomes. Polyps in patients with risk factors for endometrial carcinoma have shown a propensity for malignant transformation, so removal is indicated." },
      { type: "paragraph", text: "Uterine septum — a uterine septum may be incidentally noted during the work-up of infertility or recurrent pregnancy loss. Hysteroscopic resection is the standard approach." },
      { type: "paragraph", text: "Lysis of adhesions — intrauterine adhesions (Asherman syndrome) can result from instrumentation of the uterus or infection. They can lead to AUB, infertility, or recurrent pregnancy loss. Hysteroscopic resection is the standard treatment." },
      { type: "paragraph", text: "Removal of a foreign body — a retained intrauterine contraceptive device (IUD) is the most common uterine cavity foreign body encountered." },
      { type: "paragraph", text: "Difficulty getting pregnant — hysteroscopy can be used diagnostically to investigate causes of infertility." },
      { type: "heading", level: 3, text: "How It's Performed" },
      { type: "paragraph", text: "The procedure involves inserting a thin telescope through the cervix into the uterus, without the need for surgical cuts. It is usually performed as a day procedure." },
      { type: "heading", level: 3, text: "Surgery Preparation" },
      { type: "list", items: ["Fast for at least 6 hours before the procedure", "Check with your doctor whether you can take your regular medications on the day"] },
      { type: "heading", level: 3, text: "Recovery" },
      {
        type: "list",
        items: [
          "Take adequate rest — you can usually go home shortly after the procedure",
          "Mild cramping or a little bloody discharge is normal",
          "Do not drive or operate heavy machinery",
          "Do not do any heavy work or exercise",
        ],
      },
      { type: "heading", level: 3, text: "Risks" },
      { type: "paragraph", text: "This procedure is generally safe; however, there is a small risk of complications:" },
      {
        type: "list",
        items: [
          "Accidental damage to the uterus (perforation)",
          "Accidental damage to the cervix",
          "Infection — may cause vaginal discharge, fever and heavy bleeding",
          "Excessive bleeding during or after surgery",
        ],
      },
    ],
  },
  {
    id: "hysterectomy",
    title: "Hysterectomy",
    excerpt:
      "A hysterectomy is the surgical removal of the uterus. After a hysterectomy, you will no longer menstruate or be able to conceive.",
    image: "/images/procedures/hyst.jpg",
    body: [
      { type: "heading", level: 3, text: "What is a Hysterectomy?" },
      {
        type: "paragraph",
        text: "Hysterectomy is the surgical removal of the uterus (womb). After a hysterectomy, you will no longer menstruate or be able to conceive. You will not need to use contraception.",
      },
      { type: "heading", level: 3, text: "Types of Hysterectomy" },
      { type: "paragraph", text: "By extent of removal:" },
      {
        type: "list",
        items: [
          "Sub-total or partial hysterectomy — removal of the fallopian tubes and upper two-thirds of the uterus; the cervix is preserved",
          "Hysterectomy with ovarian conservation (total hysterectomy) — removal of the fallopian tubes, uterus and cervix; the ovaries are preserved",
          "Hysterectomy with oophorectomy — removal of the fallopian tubes, uterus, cervix and one or both ovaries",
          "Radical or Wertheim's hysterectomy — removal of the fallopian tubes, uterus, cervix, ovaries, nearby lymph nodes and upper portion of the vagina (used in the treatment of some gynaecological cancers)",
        ],
      },
      { type: "paragraph", text: "By surgical approach:" },
      {
        type: "list",
        items: [
          "Laparoscopic hysterectomy — performed through small keyhole incisions",
          "Vaginal hysterectomy — performed through the vagina without abdominal incisions",
          "Abdominal hysterectomy — performed through a larger abdominal incision when necessary",
        ],
      },
      {
        type: "paragraph",
        text: "The method chosen will depend on the surgeon's skills, expertise and preference, the reason for the hysterectomy, and the patient's characteristics.",
      },
      { type: "heading", level: 3, text: "Conditions Treated" },
      {
        type: "list",
        items: [
          "Fibroids",
          "Heavy or irregular menstrual periods",
          "Severe period pain (due to adenomyosis or severe recurrent endometriosis)",
          "Cancer of the cervix, uterus, ovaries or fallopian tubes",
          "Endometriosis",
          "Adenomyosis",
          "Prolapse",
          "Pelvic inflammatory disease (acute or chronic)",
        ],
      },
      { type: "heading", level: 3, text: "What to Expect" },
      { type: "paragraph", text: "You will no longer have menstrual periods or be able to have a child, and will not need to use contraception." },
      { type: "heading", level: 3, text: "Risks" },
      {
        type: "paragraph",
        text: "Some risks include the side effects of ovary removal (if applicable). Ovaries produce hormones necessary for the maintenance of strong muscles and bones, a positive protein balance and overall wellbeing. When the ovaries are removed, there is approximately a 35% decrease in hormones such as testosterone. This reduction brings on an instant menopause ('surgical menopause'), causing menopausal-related symptoms.",
      },
      { type: "heading", level: 3, text: "Surgery Preparation" },
      {
        type: "list",
        items: [
          "Learn as much as you can about the procedure and recovery process",
          "Eat a well-balanced diet, get plenty of rest, stop smoking, and lose weight if overweight",
          "Make sure other medical conditions are well-controlled (e.g. diabetes, high blood pressure)",
        ],
      },
      { type: "heading", level: 3, text: "Recovery" },
      {
        type: "paragraph",
        text: "Recovery depends on the type of hysterectomy. Laparoscopic and vaginal approaches generally have shorter recovery times (2–4 weeks) compared to abdominal hysterectomy (4–6 weeks). Follow your surgeon's specific instructions regarding activity restrictions and follow-up appointments.",
      },
      { type: "heading", level: 3, text: "Life After Hysterectomy" },
      {
        type: "paragraph",
        text: "After a hysterectomy, most women find that the symptoms that led to surgery (heavy bleeding, pain, pressure) are relieved. If the ovaries were removed, menopausal symptoms may occur and hormone replacement therapy may be discussed. Regular follow-up with your doctor is important.",
      },
    ],
  },
  {
    id: "endometrial-ablation",
    title: "Endometrial Ablation",
    excerpt:
      "Endometrial ablation is a procedure to treat abnormal or heavy uterine bleeding by removing or destroying the lining of the uterus.",
    image: "/images/procedures/endo.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Endometrial Ablation?" },
      {
        type: "paragraph",
        text: "Endometrial ablation is a procedure undertaken to treat abnormal bleeding of the uterus, such as bleeding between menstrual periods, having a heavy flow, or having periods that last a long time. The operation involves removing or destroying the lining of the uterus (womb).",
      },
      { type: "heading", level: 3, text: "Who It's For" },
      { type: "paragraph", text: "Women who experience heavy menstrual bleeding and who do not wish to have future pregnancies. This procedure is not recommended for women who still want children." },
      { type: "heading", level: 3, text: "How It's Performed" },
      {
        type: "paragraph",
        text: "The operation is usually performed under a general anaesthetic and usually takes about 30 minutes. The gynaecologist passes a hysteroscope (telescope) through the vagina, across the cervix into the womb and uses electricity or laser energy to remove the lining of the womb.",
      },
      { type: "heading", level: 3, text: "Expected Outcomes" },
      { type: "paragraph", text: "Most women have a noticeable reduction in their periods, and for some women, periods stop altogether. An endometrial ablation has fewer complications and a quicker recovery time than a hysterectomy." },
      { type: "heading", level: 3, text: "Recovery" },
      {
        type: "paragraph",
        text: "Recovery time is usually short. Most women are back to a regular routine after about a week. You should be able to go home the same day and return to normal activities after two to four days. You should expect some bleeding or discharge for up to four weeks. Regular exercise should help you return to normal activities as soon as possible.",
      },
      { type: "heading", level: 3, text: "Risks" },
      { type: "paragraph", text: "Complications are not common but may include:" },
      {
        type: "list",
        items: [
          "Accidental perforation of the uterus",
          "Tears or damage to the cervical opening",
          "Infection, bleeding, and burn injuries to the uterus or intestines",
          "Continued bleeding or pain",
          "Blood and fluid collecting in fallopian tubes (haematometra)",
          "Failed procedure",
        ],
      },
      { type: "heading", level: 3, text: "Important Note" },
      {
        type: "paragraph",
        text: "Even if your periods stop, there is still a risk of becoming pregnant after endometrial ablation. However, pregnancy after ablation carries significant risks. This procedure is not suitable if future pregnancy is desired.",
      },
    ],
  },
  {
    id: "colposcopy",
    title: "Colposcopy",
    excerpt:
      "Colposcopy closely examines the cervix, vagina and vulva using a magnifying colposcope to investigate abnormal screening results or symptoms.",
    image: "/images/procedures/col.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Colposcopy?" },
      {
        type: "paragraph",
        text: "Colposcopy is a procedure done to closely examine the cervix, vagina and vulva for signs of disease or abnormality, using a tool called a colposcope that magnifies the area.",
      },
      { type: "heading", level: 3, text: "Why It's Done" },
      { type: "paragraph", text: "Colposcopy can be used to diagnose:" },
      {
        type: "list",
        items: [
          "Genital warts",
          "Inflammation of the cervix (cervicitis)",
          "Precancerous changes in tissue of the cervix or vagina",
          "Precancerous changes of the vulva",
          "Follow-up after an abnormal cervical screening test",
        ],
      },
      { type: "heading", level: 3, text: "What to Expect" },
      {
        type: "paragraph",
        text: "During the procedure, you lie on an examination table similar to having a cervical screening test. A speculum is inserted to open the vagina, and the colposcope is positioned outside the body to provide a magnified view of the cervix. A mild solution may be applied to the cervix to help highlight any abnormal areas. If abnormal areas are seen, a small tissue sample (biopsy) may be taken.",
      },
      { type: "heading", level: 3, text: "Preparation" },
      {
        type: "list",
        items: [
          "Avoid scheduling during your period",
          "Don't have intercourse the day or two before",
          "Don't use tampons the day or two before",
          "Don't use vaginal medications for the two days before",
          "Take a pain reliever such as ibuprofen or paracetamol before your appointment",
        ],
      },
      { type: "heading", level: 3, text: "Risks" },
      {
        type: "paragraph",
        text: "Colposcopy is a safe procedure that carries very few risks. Rarely, complications can occur:",
      },
      { type: "list", items: ["Heavy bleeding", "Infection", "Pelvic pain"] },
      { type: "heading", level: 3, text: "Follow-up" },
      {
        type: "paragraph",
        text: "If a biopsy is taken, the results will be discussed at a follow-up appointment. Based on the results, further treatment may or may not be needed.",
      },
    ],
  },
  {
    id: "cystoscopy",
    title: "Cystoscopy",
    excerpt:
      "Cystoscopy uses a small camera to look inside the bladder to diagnose urinary conditions such as recurrent UTIs, blood in urine, or pelvic pain.",
    image: "/images/procedures/cyst.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Cystoscopy?" },
      {
        type: "paragraph",
        text: "A cystoscopy is a procedure which involves using a small camera to look inside the bladder to diagnose conditions that affect the bladder and the urinary system.",
      },
      { type: "heading", level: 3, text: "Why It's Done" },
      { type: "paragraph", text: "Reasons to have this procedure include:" },
      { type: "list", items: ["Blood in the urine", "Frequent urinary tract infections", "Overactive bladder", "Pelvic pain"] },
      { type: "heading", level: 3, text: "How It's Performed" },
      {
        type: "paragraph",
        text: "A thin tube with a camera and light (cystoscope) is inserted through the urethra into the bladder. This allows the doctor to view the inside of the bladder and urethra on a screen. The procedure may be performed under local or general anaesthesia.",
      },
      { type: "heading", level: 3, text: "Preparation" },
      {
        type: "list",
        items: [
          "Antibiotics may be used before and after the procedure if you have a UTI or a weak immune system",
          "General anaesthesia may be used",
          "Eat well and rest before the procedure, and ensure you have plenty of time to recover afterwards",
        ],
      },
      { type: "heading", level: 3, text: "Risks" },
      { type: "list", items: ["Swollen urethra", "Infections", "Bleeding", "Fever", "Bright red blood or clots of tissue in urine", "Persistent stomach pains"] },
    ],
  },
  {
    id: "pelvic-floor-surgery",
    title: "Pelvic Floor Surgery",
    excerpt:
      "Pelvic floor surgery repairs weakened pelvic floor muscles and tissues, usually considered when conservative treatments haven’t provided adequate relief.",
    image: "/images/procedures/pelv-floor-sur.jpg",
    body: [
      { type: "heading", level: 3, text: "What is Pelvic Floor Surgery?" },
      {
        type: "paragraph",
        text: "Pelvic floor surgery refers to surgical procedures performed to repair weakened or damaged pelvic floor muscles and tissues. It is typically considered when conservative treatments (such as pelvic floor exercises and pessaries) have not provided adequate relief from pelvic organ prolapse or related symptoms.",
      },
      { type: "heading", level: 3, text: "Symptoms That May Indicate Surgery" },
      {
        type: "list",
        items: [
          "Sensation of a lump or bulge in the vagina",
          "Heaviness or dragging sensation in the pelvis",
          "Urinary incontinence or difficulty emptying the bladder",
          "Bowel problems (difficulty emptying, faecal incontinence)",
          "Discomfort or pain during intercourse",
          "Symptoms that significantly affect quality of life despite conservative treatment",
        ],
      },
      { type: "heading", level: 3, text: "Causes" },
      {
        type: "list",
        items: [
          "Vaginal childbirth — stretching or tearing of pelvic floor muscles",
          "Menopause — decline in oestrogen weakens pelvic tissues",
          "Chronic straining (constipation, chronic cough)",
          "Obesity",
          "Heavy lifting",
          "Previous pelvic surgery",
          "Genetics",
        ],
      },
      { type: "heading", level: 3, text: "Types of Repair" },
      {
        type: "paragraph",
        text: "The specific surgical approach depends on which pelvic organs are prolapsed and the severity. Options may include anterior repair (for bladder prolapse), posterior repair (for rectal prolapse), vaginal vault suspension, and sacrocolpopexy. The choice of procedure is tailored to the individual.",
      },
      { type: "heading", level: 3, text: "Risks & Complications" },
      {
        type: "paragraph",
        text: "As with all surgical procedures, risks may include infection, bleeding, damage to surrounding organs, pain, blood clots, and recurrence of prolapse. Specific risks vary with the type of repair performed.",
      },
      { type: "heading", level: 3, text: "Surgery Preparation" },
      {
        type: "paragraph",
        text: "Preparation typically includes a thorough assessment, discussion of the procedure and expected outcomes, optimising general health (e.g. weight management, treating chronic cough), and pre-operative instructions regarding fasting and medications.",
      },
      { type: "heading", level: 3, text: "Recovery" },
      {
        type: "paragraph",
        text: "Recovery varies depending on the type of surgery. Generally, patients are advised to avoid heavy lifting for several weeks, gradually increase activity, and attend follow-up appointments. Pelvic floor exercises are usually recommended as part of the recovery process.",
      },
    ],
  },
  {
    id: "dilation-curettage",
    title: "Dilation & Curettage (D&C)",
    excerpt:
      "A D&C dilates the cervix so the uterine lining can be removed by scraping or suction. It is a safe and minor surgical procedure.",
    image: "/images/procedures/dnc.jpg",
    body: [
      { type: "heading", level: 3, text: "What is a D&C?" },
      {
        type: "paragraph",
        text: "This procedure involves dilating the uterine cervix so that the lining tissue of the uterus can be removed by scraping or suction. This is a safe and minor surgical procedure.",
      },
      { type: "heading", level: 3, text: "Why It's Done" },
      { type: "paragraph", text: "This procedure is often used for the following conditions:" },
      { type: "list", items: ["Irregular or excessive bleeding", "Therapeutic reasons", "Investigation of abnormal uterine bleeding, removal of tissue after a miscarriage, or to obtain a sample of the uterine lining for testing"] },
      { type: "heading", level: 3, text: "How It's Performed" },
      {
        type: "paragraph",
        text: "The procedure is usually performed under general or local anaesthesia. The cervix is gradually dilated (widened), and a curette (a spoon-shaped instrument) or suction device is used to remove tissue from the lining of the uterus.",
      },
      { type: "heading", level: 3, text: "Risks" },
      { type: "paragraph", text: "Some risks include:" },
      { type: "list", items: ["Haemorrhage", "Infection", "Perforated uterus (rare)", "Asherman syndrome — intrauterine adhesions (rare)", "Missed disease"] },
      { type: "heading", level: 3, text: "Preparation" },
      { type: "list", items: ["Avoid unnecessary drugs", "Inform the doctor regarding other medical problems", "Do not eat or drink for 12 hours before the procedure", "Routine blood, urine and other tests may be obtained before the procedure"] },
      { type: "heading", level: 3, text: "Recovery" },
      {
        type: "list",
        items: [
          "Recovery is generally short",
          "Cramps similar to menstrual cramps are common immediately after the procedure",
          "Light bleeding for several days is expected",
          "You will likely be placed in a recovery room immediately after",
          "Do not drive for at least 24 hours after anaesthesia",
          "Avoid intercourse for 2 weeks",
          "Use sanitary pads for bleeding",
          "Return for the follow-up visit with the doctor",
        ],
      },
    ],
  },
];

export function getProcedureBody(id: string): ProcedureBody | null {
  return proceduresBody.find((x) => x.id === id) ?? null;
}


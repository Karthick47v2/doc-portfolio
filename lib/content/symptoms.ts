export type Symptom = {
  label: string;
  title: string;
  body: string;
  tag: string;
};

export const symptoms: Symptom[] = [
  {
    label: "Heavy or painful periods",
    title:
      "This is one of the most common reasons women see a gynaecologist",
    body:
      "Heavy or painful periods are never something you should just push through. They may be a sign of endometriosis, uterine fibroids, adenomyosis, or hormonal imbalance — all highly treatable conditions. Dr Ganesh will take a detailed history and recommend the right investigations.",
    tag: "Menstrual Health",
  },
  {
    label: "Irregular periods",
    title: "Your cycle is trying to tell you something",
    body:
      'Irregular periods can be caused by PCOS, thyroid issues, hormonal imbalances, or significant life changes. They\'re rarely "just normal" and often respond well to treatment once the cause is found. Dr Ganesh specialises in investigating exactly this.',
    tag: "Cycle Irregularities",
  },
  {
    label: "Pelvic pain",
    title: "Pelvic pain is never something to dismiss",
    body:
      "Chronic or recurring pelvic pain may be linked to endometriosis, ovarian cysts, pelvic inflammatory disease, or fibroids. Early assessment is key to preventing complications and improving your quality of life.",
    tag: "Pelvic Pain",
  },
  {
    label: "Bladder leakage",
    title:
      "Nearly 40% of Australian women experience this — it's very treatable",
    body:
      "Urinary incontinence — whether when you sneeze, laugh, or feel a sudden urge — is extremely common but rarely talked about. Please don't be embarrassed. Dr Ganesh offers a full range of management options from pelvic floor therapy to surgical repair.",
    tag: "Bladder & Pelvic Floor",
  },
  {
    label: "Hot flushes / menopause",
    title: "You don't have to just put up with it",
    body:
      "Hot flushes, sleep disruption, mood changes, and vaginal dryness are classic menopausal symptoms that significantly affect quality of life. Hormone Replacement Therapy (HRT) and other modern approaches can make a real difference. Dr Ganesh will guide you through the options.",
    tag: "Menopause",
  },
  {
    label: "Abnormal smear / cervical result",
    title: "An abnormal result is not a cancer diagnosis",
    body:
      "Most abnormal cervical screening results are caused by HPV — a common virus that often clears on its own. Colposcopy, a procedure Dr Ganesh performs, can assess any abnormal cells in detail and treat them if necessary. Early detection is highly effective.",
    tag: "Cervical Health",
  },
  {
    label: "Pelvic heaviness or bulging",
    title: "This may be pelvic organ prolapse — and it's very manageable",
    body:
      'A feeling of heaviness, pressure, or "something coming down" in the pelvis is a sign of pelvic organ prolapse. It\'s common after childbirth or menopause. Treatment ranges from pelvic floor exercises to surgical repair, depending on severity.',
    tag: "Pelvic Floor",
  },
  {
    label: "Fertility concerns",
    title:
      "Gynaecological causes of fertility problems are often very treatable",
    body:
      "Conditions such as endometriosis, PCOS, uterine fibroids, and structural abnormalities can all impact fertility. Dr Ganesh can investigate and treat these gynaecological factors to improve your chances.",
    tag: "Fertility",
  },
] satisfies Symptom[];

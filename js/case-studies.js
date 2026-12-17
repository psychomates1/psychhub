/* PSYCHHUB Case Study Library — sourced from the 50-case DOCX collection */
(() => {
  'use strict';
  const cases = [
  {
    "id": "docx-01",
    "title": "The Revision Loop",
    "category": "Learning & Memory",
    "level": "Beginner",
    "tags": [
      "Encoding",
      "Retrieval practice",
      "Spacing effect",
      "Metacognition"
    ],
    "summary": "A first-year student spends hours highlighting and rereading chapters. The material feels familiar while the book is open, but the student…",
    "scenario": "A first-year student spends hours highlighting and rereading chapters. The material feels familiar while the book is open, but the student struggles to explain it in a closed-book test. After trying short self-quizzes and spaced review, the student begins identifying what is and is not understood.",
    "objectives": [
      "Distinguish familiarity from successful retrieval.",
      "Explain retrieval practice and spaced learning.",
      "Connect study strategies with memory performance."
    ],
    "questions": [
      "What is the difference between recognition and recall here?",
      "Why can rereading create an illusion of mastery?",
      "Design a one-week study plan using retrieval practice."
    ],
    "concepts": [
      "Encoding",
      "Retrieval practice",
      "Spacing effect",
      "Metacognition"
    ]
  },
  {
    "id": "docx-02",
    "title": "Two Memories of One Event",
    "category": "Cognitive Psychology",
    "level": "Intermediate",
    "tags": [
      "Reconstructive memory",
      "Suggestibility",
      "Eyewitness memory",
      "Source monitoring"
    ],
    "summary": "Two friends witness a brief disagreement at a crowded college event. Later, one remembers a shove while the other recalls only hurried movement.…",
    "scenario": "Two friends witness a brief disagreement at a crowded college event. Later, one remembers a shove while the other recalls only hurried movement. Their accounts become more confident after discussing the event and reading online comments, although neither has checked independent evidence.",
    "objectives": [
      "Describe memory as reconstructive.",
      "Identify possible effects of suggestion and post-event information.",
      "Separate confidence from accuracy."
    ],
    "questions": [
      "What could explain the different accounts?",
      "How might leading questions alter later reports?",
      "How could an interviewer reduce memory contamination?"
    ],
    "concepts": [
      "Reconstructive memory",
      "Suggestibility",
      "Eyewitness memory",
      "Source monitoring"
    ]
  },
  {
    "id": "docx-03",
    "title": "The Silent Seminar",
    "category": "Social Psychology",
    "level": "Beginner",
    "tags": [
      "Conformity",
      "Normative influence",
      "Informational influence",
      "Group norms"
    ],
    "summary": "In a seminar, most students support one interpretation of a topic. A student who initially disagrees remains quiet, partly to avoid standing out…",
    "scenario": "In a seminar, most students support one interpretation of a topic. A student who initially disagrees remains quiet, partly to avoid standing out and partly because the majority sounds certain. After class, the student shares the alternative view privately.",
    "objectives": [
      "Differentiate normative and informational social influence.",
      "Explain how group norms shape public responses.",
      "Identify ways to encourage independent expression."
    ],
    "questions": [
      "What suggests normative influence?",
      "Could informational influence also be present?",
      "How could a teacher invite disagreement safely?"
    ],
    "concepts": [
      "Conformity",
      "Normative influence",
      "Informational influence",
      "Group norms"
    ]
  },
  {
    "id": "docx-04",
    "title": "Learning With a Little Help",
    "category": "Developmental Psychology",
    "level": "Beginner",
    "tags": [
      "Scaffolding",
      "Zone of Proximal Development",
      "Guided participation",
      "Cognitive development"
    ],
    "summary": "A learner cannot complete a multi-step puzzle independently. An older sibling demonstrates the first step, offers hints when needed, and…",
    "scenario": "A learner cannot complete a multi-step puzzle independently. An older sibling demonstrates the first step, offers hints when needed, and gradually withdraws support. The learner eventually completes a similar puzzle alone and explains the process.",
    "objectives": [
      "Explain scaffolding and guided learning.",
      "Describe the Zone of Proximal Development.",
      "Distinguish supported from independent performance."
    ],
    "questions": [
      "How did the support change over time?",
      "What would excessive help look like?",
      "How could a teacher assess independent mastery?"
    ],
    "concepts": [
      "Scaffolding",
      "Zone of Proximal Development",
      "Guided participation",
      "Cognitive development"
    ]
  },
  {
    "id": "docx-05",
    "title": "The First Impression Trap",
    "category": "Cognitive & Social Psychology",
    "level": "Intermediate",
    "tags": [
      "First impressions",
      "Confirmation bias",
      "Attribution",
      "Person perception"
    ],
    "summary": "A project group meets a new member who speaks little in the first meeting. Several members label the person uninterested. Later, the member…",
    "scenario": "A project group meets a new member who speaks little in the first meeting. Several members label the person uninterested. Later, the member submits careful research and offers useful ideas, but some teammates continue interpreting quiet behaviour as disengagement.",
    "objectives": [
      "Explain how first impressions influence later judgments.",
      "Identify confirmation bias and attribution processes.",
      "Consider ways to revise an initial judgment."
    ],
    "questions": [
      "Which observations support or contradict the first impression?",
      "How might confirmation bias operate?",
      "What additional information would be fair to gather?"
    ],
    "concepts": [
      "First impressions",
      "Confirmation bias",
      "Attribution",
      "Person perception"
    ]
  },
  {
    "id": "docx-06",
    "title": "The Deadline Spiral",
    "category": "Stress & Health Psychology",
    "level": "Beginner",
    "tags": [
      "Stress",
      "Avoidance",
      "Coping",
      "Sleep"
    ],
    "summary": "A student delays starting an assignment because it feels overwhelming. As the deadline approaches, worry increases, sleep decreases, and the…",
    "scenario": "A student delays starting an assignment because it feels overwhelming. As the deadline approaches, worry increases, sleep decreases, and the student avoids checking course messages. A small task list and a conversation with a tutor help the student begin.",
    "objectives": [
      "Identify a possible avoidance cycle.",
      "Describe links between stress, sleep and concentration.",
      "Suggest practical, proportionate coping strategies."
    ],
    "questions": [
      "How does avoidance maintain the problem?",
      "Which part of the cycle could be interrupted first?",
      "What support could make the plan manageable?"
    ],
    "concepts": [
      "Stress",
      "Avoidance",
      "Coping",
      "Sleep"
    ]
  },
  {
    "id": "docx-07",
    "title": "The Helpful Group That Becomes an Echo",
    "category": "Social Psychology",
    "level": "Intermediate",
    "tags": [
      "Groupthink",
      "Group decision-making",
      "Leadership",
      "Dissent"
    ],
    "summary": "A student club initially welcomes debate. Over time, members begin agreeing quickly with the most influential member. Concerns are discussed…",
    "scenario": "A student club initially welcomes debate. Over time, members begin agreeing quickly with the most influential member. Concerns are discussed privately rather than in meetings, and the group makes a poorly examined decision.",
    "objectives": [
      "Describe groupthink and its warning signs.",
      "Explain how leadership can affect dissent.",
      "Recommend decision-making safeguards."
    ],
    "questions": [
      "Which warning signs appear in the scenario?",
      "How could a leader invite dissent?",
      "What structured process could improve the decision?"
    ],
    "concepts": [
      "Groupthink",
      "Group decision-making",
      "Leadership",
      "Dissent"
    ]
  },
  {
    "id": "docx-08",
    "title": "Remembering the Wrong Room",
    "category": "Cognitive Psychology",
    "level": "Intermediate",
    "tags": [
      "Source monitoring",
      "Context memory",
      "Prospective memory",
      "Encoding"
    ],
    "summary": "A student remembers placing a notebook in the library, but later finds it in a classroom. The student had visited both places while preparing…",
    "scenario": "A student remembers placing a notebook in the library, but later finds it in a classroom. The student had visited both places while preparing for exams and remembers the action but confuses its context.",
    "objectives": [
      "Explain source-monitoring errors.",
      "Distinguish memory for content from memory for context.",
      "Identify everyday strategies that support prospective memory."
    ],
    "questions": [
      "What might have been remembered accurately?",
      "Why could the location be confused?",
      "What routine could reduce similar errors?"
    ],
    "concepts": [
      "Source monitoring",
      "Context memory",
      "Prospective memory",
      "Encoding"
    ]
  },
  {
    "id": "docx-09",
    "title": "The Bystander Pause",
    "category": "Social Psychology",
    "level": "Beginner",
    "tags": [
      "Bystander effect",
      "Diffusion of responsibility",
      "Prosocial behaviour",
      "Pluralistic ignorance"
    ],
    "summary": "In a busy corridor, a student drops several books and appears distressed. Many people notice, but each assumes someone else will help. One…",
    "scenario": "In a busy corridor, a student drops several books and appears distressed. Many people notice, but each assumes someone else will help. One passer-by finally asks whether assistance is needed.",
    "objectives": [
      "Explain diffusion of responsibility.",
      "Describe factors that influence helping behaviour.",
      "Identify practical ways to make help more likely."
    ],
    "questions": [
      "Why might people hesitate when others are present?",
      "How could a specific request change the situation?",
      "What could a witness safely do first?"
    ],
    "concepts": [
      "Bystander effect",
      "Diffusion of responsibility",
      "Prosocial behaviour",
      "Pluralistic ignorance"
    ]
  },
  {
    "id": "docx-10",
    "title": "The Two-Task Problem",
    "category": "Cognitive Psychology",
    "level": "Beginner",
    "tags": [
      "Attention",
      "Working memory",
      "Task switching",
      "Cognitive load"
    ],
    "summary": "A student tries to listen to an online lecture while replying to messages. The student later realises that both activities were completed poorly…",
    "scenario": "A student tries to listen to an online lecture while replying to messages. The student later realises that both activities were completed poorly and that important lecture details were missed.",
    "objectives": [
      "Explain limits of attention and task switching.",
      "Distinguish divided attention from rapid switching.",
      "Suggest ways to reduce avoidable distraction."
    ],
    "questions": [
      "Was the student truly processing both tasks equally?",
      "What costs can task switching create?",
      "Design a focused study environment."
    ],
    "concepts": [
      "Attention",
      "Working memory",
      "Task switching",
      "Cognitive load"
    ]
  },
  {
    "id": "docx-11",
    "title": "A Label That Sticks",
    "category": "Educational Psychology",
    "level": "Intermediate",
    "tags": [
      "Self-efficacy",
      "Expectancy effects",
      "Growth mindset",
      "Feedback"
    ],
    "summary": "After being described as weak in mathematics, a learner stops volunteering answers. The learner receives less practice and begins interpreting…",
    "scenario": "After being described as weak in mathematics, a learner stops volunteering answers. The learner receives less practice and begins interpreting ordinary mistakes as proof of inability. A teacher later provides specific feedback and achievable challenges.",
    "objectives": [
      "Explain how expectations can affect performance.",
      "Discuss self-efficacy and feedback.",
      "Identify risks of fixed ability labels."
    ],
    "questions": [
      "How could the label affect participation?",
      "What makes feedback useful rather than vague?",
      "How could progress be measured fairly?"
    ],
    "concepts": [
      "Self-efficacy",
      "Expectancy effects",
      "Growth mindset",
      "Feedback"
    ]
  },
  {
    "id": "docx-12",
    "title": "The Helpful Reminder",
    "category": "Cognitive Psychology",
    "level": "Beginner",
    "tags": [
      "Prospective memory",
      "Executive function",
      "Habit",
      "External memory aids"
    ],
    "summary": "A student repeatedly forgets to submit small online tasks despite understanding the material. The student begins using calendar alerts and a…",
    "scenario": "A student repeatedly forgets to submit small online tasks despite understanding the material. The student begins using calendar alerts and a consistent end-of-day checklist.",
    "objectives": [
      "Explain prospective memory.",
      "Distinguish remembering information from remembering to act.",
      "Evaluate external memory aids."
    ],
    "questions": [
      "What kind of memory demand is involved?",
      "Why might a stable routine help?",
      "What are the limits of reminders?"
    ],
    "concepts": [
      "Prospective memory",
      "Executive function",
      "Habit",
      "External memory aids"
    ]
  },
  {
    "id": "docx-13",
    "title": "The Interview That Felt Unfair",
    "category": "Industrial & Organisational Psychology",
    "level": "Intermediate",
    "tags": [
      "Implicit bias",
      "Structured interview",
      "Personnel selection",
      "Reliability"
    ],
    "summary": "Two applicants have similar qualifications. An interviewer rates one more favourably because they attended the same college, while giving little…",
    "scenario": "Two applicants have similar qualifications. An interviewer rates one more favourably because they attended the same college, while giving little attention to the structured scoring criteria.",
    "objectives": [
      "Identify potential interviewer bias.",
      "Explain the value of structured interviews.",
      "Recommend fairer selection procedures."
    ],
    "questions": [
      "What bias may be operating?",
      "How could standardised questions help?",
      "Which safeguards should be documented?"
    ],
    "concepts": [
      "Implicit bias",
      "Structured interview",
      "Personnel selection",
      "Reliability"
    ]
  },
  {
    "id": "docx-14",
    "title": "The Changing Friendship",
    "category": "Interpersonal Relationships",
    "level": "Beginner",
    "tags": [
      "Communication",
      "Attribution",
      "Relationship maintenance",
      "Social support"
    ],
    "summary": "Two close friends begin spending less time together after joining different activities. One interprets the reduced contact as rejection, while…",
    "scenario": "Two close friends begin spending less time together after joining different activities. One interprets the reduced contact as rejection, while the other assumes the friendship is secure and does not need frequent messages.",
    "objectives": [
      "Explain how expectations shape relationship interpretations.",
      "Describe communication and relationship maintenance.",
      "Generate non-accusatory ways to clarify expectations."
    ],
    "questions": [
      "What assumptions are each friend making?",
      "How could they discuss the change?",
      "What does relationship maintenance look like here?"
    ],
    "concepts": [
      "Communication",
      "Attribution",
      "Relationship maintenance",
      "Social support"
    ]
  },
  {
    "id": "docx-15",
    "title": "The Rumour Chain",
    "category": "Social Psychology",
    "level": "Beginner",
    "tags": [
      "Rumour",
      "Social influence",
      "Source credibility",
      "Information verification"
    ],
    "summary": "A message about a campus rule is forwarded through several student groups. Each retelling changes a detail, and students begin acting on an…",
    "scenario": "A message about a campus rule is forwarded through several student groups. Each retelling changes a detail, and students begin acting on an unverified version before an official notice appears.",
    "objectives": [
      "Explain social transmission of information.",
      "Identify how uncertainty and repetition can affect belief.",
      "Recommend verification practices."
    ],
    "questions": [
      "Why might the message change as it spreads?",
      "Does repetition establish accuracy?",
      "How should students verify the claim?"
    ],
    "concepts": [
      "Rumour",
      "Social influence",
      "Source credibility",
      "Information verification"
    ]
  },
  {
    "id": "docx-16",
    "title": "The Overloaded Caregiver",
    "category": "Health Psychology",
    "level": "Intermediate",
    "tags": [
      "Caregiver burden",
      "Stress",
      "Social support",
      "Coping"
    ],
    "summary": "A young adult helps care for a family member while attending classes and working part-time. The student reports fatigue and guilt about taking…",
    "scenario": "A young adult helps care for a family member while attending classes and working part-time. The student reports fatigue and guilt about taking breaks. A relative helps organise tasks and the student explores available support services.",
    "objectives": [
      "Identify possible caregiver stressors.",
      "Explain the role of social support.",
      "Consider boundaries and sustainable coping."
    ],
    "questions": [
      "Which demands appear to be competing?",
      "How might practical support differ from emotional support?",
      "What would a realistic support plan include?"
    ],
    "concepts": [
      "Caregiver burden",
      "Stress",
      "Social support",
      "Coping"
    ]
  },
  {
    "id": "docx-17",
    "title": "The Unseen Audience",
    "category": "Social Psychology",
    "level": "Beginner",
    "tags": [
      "Spotlight effect",
      "Social anxiety",
      "Self-consciousness",
      "Classroom climate"
    ],
    "summary": "A student avoids asking a question in class because they assume everyone will judge it as foolish. After class, several peers reveal that they…",
    "scenario": "A student avoids asking a question in class because they assume everyone will judge it as foolish. After class, several peers reveal that they had the same question.",
    "objectives": [
      "Explain the spotlight effect.",
      "Discuss social-evaluative concerns.",
      "Suggest ways to create a supportive classroom climate."
    ],
    "questions": [
      "What did the student overestimate?",
      "Why might peers share the same concern?",
      "What could make questions easier to ask?"
    ],
    "concepts": [
      "Spotlight effect",
      "Social anxiety",
      "Self-consciousness",
      "Classroom climate"
    ]
  },
  {
    "id": "docx-18",
    "title": "The Habit Cue",
    "category": "Behavioural Psychology",
    "level": "Beginner",
    "tags": [
      "Habit",
      "Reinforcement",
      "Stimulus control",
      "Behaviour change"
    ],
    "summary": "A person automatically checks a social-media app whenever a phone notification appears. They decide to silence non-essential alerts and keep the…",
    "scenario": "A person automatically checks a social-media app whenever a phone notification appears. They decide to silence non-essential alerts and keep the phone away during study periods.",
    "objectives": [
      "Describe cue-routine patterns in habits.",
      "Explain reinforcement and environmental cues.",
      "Evaluate a simple behaviour-change plan."
    ],
    "questions": [
      "What is the cue in the scenario?",
      "How could the environment support change?",
      "What measure would show whether the plan helps?"
    ],
    "concepts": [
      "Habit",
      "Reinforcement",
      "Stimulus control",
      "Behaviour change"
    ]
  },
  {
    "id": "docx-19",
    "title": "The Missed Signal",
    "category": "Interpersonal Communication",
    "level": "Intermediate",
    "tags": [
      "Non-verbal communication",
      "Active listening",
      "Feedback",
      "Interpersonal perception"
    ],
    "summary": "During a group project, one member says, 'It's fine,' but uses a tense tone and stops contributing. Teammates interpret the message differently…",
    "scenario": "During a group project, one member says, 'It's fine,' but uses a tense tone and stops contributing. Teammates interpret the message differently and continue without checking what the member needs.",
    "objectives": [
      "Explain verbal and non-verbal communication.",
      "Discuss ambiguity and feedback.",
      "Practise clarification rather than assumption."
    ],
    "questions": [
      "Which signals appear inconsistent?",
      "What open question could clarify the situation?",
      "How could the group respond respectfully?"
    ],
    "concepts": [
      "Non-verbal communication",
      "Active listening",
      "Feedback",
      "Interpersonal perception"
    ]
  },
  {
    "id": "docx-20",
    "title": "The Exam Hall Blank",
    "category": "Learning & Memory",
    "level": "Intermediate",
    "tags": [
      "Test anxiety",
      "Working memory",
      "Arousal",
      "Coping"
    ],
    "summary": "A well-prepared student experiences intense worry during an exam and struggles to retrieve familiar information. After pausing, breathing slowly…",
    "scenario": "A well-prepared student experiences intense worry during an exam and struggles to retrieve familiar information. After pausing, breathing slowly and answering an easier question, recall gradually improves.",
    "objectives": [
      "Discuss how arousal and worry may affect performance.",
      "Distinguish knowledge from access to knowledge under pressure.",
      "Identify appropriate exam coping strategies."
    ],
    "questions": [
      "How might worry occupy working-memory resources?",
      "Why might beginning with an easier item help?",
      "What preparation could support the student?"
    ],
    "concepts": [
      "Test anxiety",
      "Working memory",
      "Arousal",
      "Coping"
    ]
  },
  {
    "id": "docx-21",
    "title": "The Child Who Asks Why",
    "category": "Developmental Psychology",
    "level": "Beginner",
    "tags": [
      "Cognitive development",
      "Categorisation",
      "Language",
      "Guided learning"
    ],
    "summary": "A child repeatedly asks why everyday events happen and enjoys sorting objects into categories. Adults provide explanations and encourage the…",
    "scenario": "A child repeatedly asks why everyday events happen and enjoys sorting objects into categories. Adults provide explanations and encourage the child to describe how items are alike or different.",
    "objectives": [
      "Describe development of categorisation and reasoning.",
      "Explain how adult interaction can support learning.",
      "Avoid assuming all children develop at the same pace."
    ],
    "questions": [
      "What cognitive skills are being practised?",
      "How can questions support learning?",
      "Why should developmental variation be respected?"
    ],
    "concepts": [
      "Cognitive development",
      "Categorisation",
      "Language",
      "Guided learning"
    ]
  },
  {
    "id": "docx-22",
    "title": "The Unfair Group Grade",
    "category": "Educational Psychology",
    "level": "Intermediate",
    "tags": [
      "Social loafing",
      "Equity",
      "Group dynamics",
      "Assessment"
    ],
    "summary": "Students receive one shared grade for a group assignment. Some members feel their contributions were not recognised, while others believe the…",
    "scenario": "Students receive one shared grade for a group assignment. Some members feel their contributions were not recognised, while others believe the workload was distributed fairly.",
    "objectives": [
      "Explain social loafing and coordination challenges.",
      "Discuss fairness and contribution measurement.",
      "Suggest transparent group-work practices."
    ],
    "questions": [
      "What information is needed before judging contribution?",
      "How could roles be clarified?",
      "What assessment method balances group and individual work?"
    ],
    "concepts": [
      "Social loafing",
      "Equity",
      "Group dynamics",
      "Assessment"
    ]
  },
  {
    "id": "docx-23",
    "title": "The Shopping Shortcut",
    "category": "Cognitive Psychology",
    "level": "Beginner",
    "tags": [
      "Availability heuristic",
      "Familiarity",
      "Decision-making",
      "Consumer psychology"
    ],
    "summary": "A shopper chooses a familiar brand because it comes to mind quickly after seeing its advertisement repeatedly. The shopper does not compare…",
    "scenario": "A shopper chooses a familiar brand because it comes to mind quickly after seeing its advertisement repeatedly. The shopper does not compare price, ingredients or alternatives.",
    "objectives": [
      "Explain availability and familiarity effects.",
      "Distinguish ease of recall from evidence of quality.",
      "Identify a more deliberate decision strategy."
    ],
    "questions": [
      "Why does the brand come to mind quickly?",
      "Does familiarity prove quality?",
      "What comparison checklist could help?"
    ],
    "concepts": [
      "Availability heuristic",
      "Familiarity",
      "Decision-making",
      "Consumer psychology"
    ]
  },
  {
    "id": "docx-24",
    "title": "The Helpful Mentor",
    "category": "Positive & Educational Psychology",
    "level": "Beginner",
    "tags": [
      "Mentoring",
      "Social support",
      "Autonomy",
      "Boundaries"
    ],
    "summary": "A senior student meets a junior weekly to discuss study routines, campus resources and adjustment. The mentor listens without taking over…",
    "scenario": "A senior student meets a junior weekly to discuss study routines, campus resources and adjustment. The mentor listens without taking over decisions and helps the junior identify their own next steps.",
    "objectives": [
      "Explain mentoring and social support.",
      "Distinguish guidance from controlling advice.",
      "Identify boundaries in peer support."
    ],
    "questions": [
      "What makes the support collaborative?",
      "When should a mentor refer someone to a professional or university service?",
      "How can confidentiality be respected?"
    ],
    "concepts": [
      "Mentoring",
      "Social support",
      "Autonomy",
      "Boundaries"
    ]
  },
  {
    "id": "docx-25",
    "title": "The Conflict Text",
    "category": "Interpersonal Relationships",
    "level": "Intermediate",
    "tags": [
      "Attribution",
      "Conflict",
      "Computer-mediated communication",
      "Repair"
    ],
    "summary": "Two friends exchange short messages during a disagreement. Each reads the other's brief replies as hostile. The conflict grows until they speak…",
    "scenario": "Two friends exchange short messages during a disagreement. Each reads the other's brief replies as hostile. The conflict grows until they speak directly and discover that both had been rushing between commitments.",
    "objectives": [
      "Explain how communication channels affect interpretation.",
      "Identify attribution errors and escalation.",
      "Suggest constructive conflict-resolution steps."
    ],
    "questions": [
      "What information was missing from the messages?",
      "How did assumptions escalate the conflict?",
      "What would a repair conversation include?"
    ],
    "concepts": [
      "Attribution",
      "Conflict",
      "Computer-mediated communication",
      "Repair"
    ]
  },
  {
    "id": "docx-26",
    "title": "The Memory Palace Attempt",
    "category": "Learning & Memory",
    "level": "Intermediate",
    "tags": [
      "Mnemonic",
      "Visual imagery",
      "Encoding",
      "Elaboration"
    ],
    "summary": "A student uses vivid mental images and familiar locations to remember a sequence of concepts. The technique helps with ordered recall, but the…",
    "scenario": "A student uses vivid mental images and familiar locations to remember a sequence of concepts. The technique helps with ordered recall, but the student still needs to understand the concepts rather than memorise labels alone.",
    "objectives": [
      "Explain mnemonic strategies.",
      "Distinguish recall support from conceptual understanding.",
      "Evaluate when a mnemonic is useful."
    ],
    "questions": [
      "How does a location-based mnemonic work?",
      "What can it not replace?",
      "How could understanding be tested separately?"
    ],
    "concepts": [
      "Mnemonic",
      "Visual imagery",
      "Encoding",
      "Elaboration"
    ]
  },
  {
    "id": "docx-27",
    "title": "The Quiet New Student",
    "category": "Developmental & Social Psychology",
    "level": "Beginner",
    "tags": [
      "Social adjustment",
      "Belonging",
      "Person perception",
      "Acculturation"
    ],
    "summary": "A student who recently moved to a new city rarely speaks during the first weeks of college. Classmates interpret the quietness as dislike, but…",
    "scenario": "A student who recently moved to a new city rarely speaks during the first weeks of college. Classmates interpret the quietness as dislike, but the student is still learning names, routines and social expectations.",
    "objectives": [
      "Consider contextual explanations for behaviour.",
      "Discuss adjustment and belonging.",
      "Avoid inferring personality from limited observations."
    ],
    "questions": [
      "What alternative explanations are possible?",
      "How could peers make inclusion easier?",
      "What additional context would be relevant?"
    ],
    "concepts": [
      "Social adjustment",
      "Belonging",
      "Person perception",
      "Acculturation"
    ]
  },
  {
    "id": "docx-28",
    "title": "The Feedback That Backfired",
    "category": "Organisational Psychology",
    "level": "Intermediate",
    "tags": [
      "Feedback",
      "Psychological safety",
      "Motivation",
      "Performance"
    ],
    "summary": "A supervisor tells an intern, 'You are careless,' after an error. The intern becomes defensive and is unsure what to change. Later, the…",
    "scenario": "A supervisor tells an intern, 'You are careless,' after an error. The intern becomes defensive and is unsure what to change. Later, the supervisor describes the specific error, its impact and a practical checking method.",
    "objectives": [
      "Distinguish person-focused criticism from behaviour-specific feedback.",
      "Explain feedback clarity and psychological safety.",
      "Develop a constructive feedback statement."
    ],
    "questions": [
      "Why was the first comment difficult to use?",
      "What changed in the second feedback approach?",
      "Write a specific and respectful feedback example."
    ],
    "concepts": [
      "Feedback",
      "Psychological safety",
      "Motivation",
      "Performance"
    ]
  },
  {
    "id": "docx-29",
    "title": "The Late-Night Scroll",
    "category": "Health Psychology",
    "level": "Beginner",
    "tags": [
      "Sleep hygiene",
      "Self-regulation",
      "Habit",
      "Attention"
    ],
    "summary": "A student intends to sleep early but continues scrolling through short videos. The next morning, the student feels tired and has difficulty…",
    "scenario": "A student intends to sleep early but continues scrolling through short videos. The next morning, the student feels tired and has difficulty concentrating. The student experiments with a consistent wind-down routine.",
    "objectives": [
      "Discuss sleep habits and self-regulation.",
      "Identify environmental cues that maintain a routine.",
      "Suggest realistic sleep-hygiene practices without medical claims."
    ],
    "questions": [
      "What keeps the scrolling routine going?",
      "Which environmental change may help?",
      "How could the student evaluate the routine?"
    ],
    "concepts": [
      "Sleep hygiene",
      "Self-regulation",
      "Habit",
      "Attention"
    ]
  },
  {
    "id": "docx-30",
    "title": "The Team Captain",
    "category": "Leadership & Social Psychology",
    "level": "Intermediate",
    "tags": [
      "Leadership",
      "Participation",
      "Group climate",
      "Motivation"
    ],
    "summary": "A team captain makes every decision quickly. The team initially appreciates the clarity but gradually stops offering ideas. When the captain…",
    "scenario": "A team captain makes every decision quickly. The team initially appreciates the clarity but gradually stops offering ideas. When the captain begins asking for input and explaining decisions, participation improves.",
    "objectives": [
      "Compare directive and participative leadership.",
      "Explain voice and group participation.",
      "Consider when different leadership approaches may be appropriate."
    ],
    "questions": [
      "What were the benefits and costs of the captain's style?",
      "How did participation change?",
      "What factors should guide leadership choices?"
    ],
    "concepts": [
      "Leadership",
      "Participation",
      "Group climate",
      "Motivation"
    ]
  },
  {
    "id": "docx-31",
    "title": "The Unfinished Plan",
    "category": "Motivation & Emotion",
    "level": "Beginner",
    "tags": [
      "Motivation",
      "Goal setting",
      "Self-efficacy",
      "Self-regulation"
    ],
    "summary": "A person sets an ambitious exercise goal but misses several sessions and concludes the plan has failed. A friend helps break the goal into…",
    "scenario": "A person sets an ambitious exercise goal but misses several sessions and concludes the plan has failed. A friend helps break the goal into smaller actions and track consistency rather than perfection.",
    "objectives": [
      "Explain goal setting and self-efficacy.",
      "Discuss all-or-nothing thinking in goal pursuit.",
      "Create a measurable and flexible plan."
    ],
    "questions": [
      "Why might the original goal be difficult to sustain?",
      "How do smaller goals change the task?",
      "What is a useful way to respond to a missed session?"
    ],
    "concepts": [
      "Motivation",
      "Goal setting",
      "Self-efficacy",
      "Self-regulation"
    ]
  },
  {
    "id": "docx-32",
    "title": "The Different Perspectives",
    "category": "Personality Psychology",
    "level": "Intermediate",
    "tags": [
      "Personality traits",
      "Person-situation interaction",
      "Behavioural observation",
      "State and trait"
    ],
    "summary": "Three classmates describe the same student differently: one sees them as confident, another as reserved, and another as dependable. Each has…",
    "scenario": "Three classmates describe the same student differently: one sees them as confident, another as reserved, and another as dependable. Each has interacted with the student in a different setting.",
    "objectives": [
      "Explain how situations shape observed behaviour.",
      "Distinguish traits from momentary states.",
      "Consider limits of judging personality from brief observations."
    ],
    "questions": [
      "Could all three descriptions be accurate?",
      "What additional observations would help?",
      "Why is one behaviour insufficient for a personality conclusion?"
    ],
    "concepts": [
      "Personality traits",
      "Person-situation interaction",
      "Behavioural observation",
      "State and trait"
    ]
  },
  {
    "id": "docx-33",
    "title": "The Helpful Reminder From a Friend",
    "category": "Interpersonal Relationships",
    "level": "Beginner",
    "tags": [
      "Social support",
      "Empathy",
      "Active listening",
      "Autonomy"
    ],
    "summary": "A student feels overwhelmed before a presentation. A friend listens, helps rehearse and asks what kind of support would be useful rather than…",
    "scenario": "A student feels overwhelmed before a presentation. A friend listens, helps rehearse and asks what kind of support would be useful rather than immediately taking control.",
    "objectives": [
      "Identify emotional and practical support.",
      "Explain responsive listening.",
      "Discuss autonomy in supportive relationships."
    ],
    "questions": [
      "Which forms of support are offered?",
      "Why is asking what help is wanted useful?",
      "How can support become over-involvement?"
    ],
    "concepts": [
      "Social support",
      "Empathy",
      "Active listening",
      "Autonomy"
    ]
  },
  {
    "id": "docx-34",
    "title": "The Biased Survey",
    "category": "Research Methods",
    "level": "Intermediate",
    "tags": [
      "Sampling bias",
      "Representativeness",
      "External validity",
      "Research design"
    ],
    "summary": "A student researcher surveys only friends from one class and concludes that all university students prefer online learning. The sample is small…",
    "scenario": "A student researcher surveys only friends from one class and concludes that all university students prefer online learning. The sample is small and does not represent the wider student population.",
    "objectives": [
      "Identify sampling bias and limits to generalisation.",
      "Distinguish a sample from a population.",
      "Suggest improvements to the research design."
    ],
    "questions": [
      "Why is the sample unrepresentative?",
      "What population does the conclusion claim to describe?",
      "How could sampling be improved?"
    ],
    "concepts": [
      "Sampling bias",
      "Representativeness",
      "External validity",
      "Research design"
    ]
  },
  {
    "id": "docx-35",
    "title": "The Correlation Mistake",
    "category": "Research Methods",
    "level": "Beginner",
    "tags": [
      "Correlation",
      "Causation",
      "Confounding variable",
      "Research methods"
    ],
    "summary": "A class survey finds that students who drink more coffee also report more stress. A presenter concludes that coffee causes stress, although the…",
    "scenario": "A class survey finds that students who drink more coffee also report more stress. A presenter concludes that coffee causes stress, although the data are correlational and other explanations are possible.",
    "objectives": [
      "Distinguish correlation from causation.",
      "Identify possible third variables and reverse direction.",
      "Use cautious language when reporting findings."
    ],
    "questions": [
      "What does the correlation establish?",
      "What alternative explanations exist?",
      "What design could better test causality?"
    ],
    "concepts": [
      "Correlation",
      "Causation",
      "Confounding variable",
      "Research methods"
    ]
  },
  {
    "id": "docx-36",
    "title": "The Observer Effect",
    "category": "Research Methods",
    "level": "Intermediate",
    "tags": [
      "Reactivity",
      "Observation",
      "Ecological validity",
      "Research ethics"
    ],
    "summary": "A researcher observes classroom participation while sitting at the front and taking visible notes. Some students become unusually quiet, while…",
    "scenario": "A researcher observes classroom participation while sitting at the front and taking visible notes. Some students become unusually quiet, while others perform for the observer.",
    "objectives": [
      "Explain participant reactivity.",
      "Discuss observer effects and ecological validity.",
      "Suggest ways to reduce influence while respecting ethics."
    ],
    "questions": [
      "How might observation change behaviour?",
      "What ethical issues should be considered?",
      "How could the method be improved?"
    ],
    "concepts": [
      "Reactivity",
      "Observation",
      "Ecological validity",
      "Research ethics"
    ]
  },
  {
    "id": "docx-37",
    "title": "The Questionnaire With Leading Words",
    "category": "Research Methods",
    "level": "Beginner",
    "tags": [
      "Questionnaire design",
      "Response bias",
      "Measurement",
      "Validity"
    ],
    "summary": "A questionnaire asks, 'How helpful was the excellent new teaching method?' Students may feel pushed toward a positive answer because the…",
    "scenario": "A questionnaire asks, 'How helpful was the excellent new teaching method?' Students may feel pushed toward a positive answer because the question already describes the method favourably.",
    "objectives": [
      "Identify leading and loaded wording.",
      "Explain how question wording affects responses.",
      "Rewrite the item neutrally."
    ],
    "questions": [
      "Which words make the question leading?",
      "What neutral wording could replace it?",
      "What pilot test might reveal other problems?"
    ],
    "concepts": [
      "Questionnaire design",
      "Response bias",
      "Measurement",
      "Validity"
    ]
  },
  {
    "id": "docx-38",
    "title": "The Helpful Routine at Home",
    "category": "Developmental Psychology",
    "level": "Beginner",
    "tags": [
      "Routine",
      "Conditioning",
      "Self-regulation",
      "Development"
    ],
    "summary": "A family uses a predictable bedtime routine with a story, quiet activity and consistent lights-out time. A child begins anticipating the…",
    "scenario": "A family uses a predictable bedtime routine with a story, quiet activity and consistent lights-out time. A child begins anticipating the sequence and transitions more easily.",
    "objectives": [
      "Explain how routines can support predictability.",
      "Discuss learning through repetition and cues.",
      "Recognise that routines may need individual adjustment."
    ],
    "questions": [
      "Which cues signal the next activity?",
      "How might predictability help transitions?",
      "How could a routine be adapted to the child?"
    ],
    "concepts": [
      "Routine",
      "Conditioning",
      "Self-regulation",
      "Development"
    ]
  },
  {
    "id": "docx-39",
    "title": "The Uncertain Career Choice",
    "category": "Career Psychology",
    "level": "Intermediate",
    "tags": [
      "Career development",
      "Values",
      "Decision-making",
      "Self-concept"
    ],
    "summary": "A student feels pressure to choose a career quickly. They compare family expectations, personal interests, skills and practical opportunities,…",
    "scenario": "A student feels pressure to choose a career quickly. They compare family expectations, personal interests, skills and practical opportunities, but become stuck trying to find a perfect option.",
    "objectives": [
      "Explore decision-making under uncertainty.",
      "Distinguish values, interests and perceived expectations.",
      "Develop a staged career exploration plan."
    ],
    "questions": [
      "Which factors are influencing the decision?",
      "What does the search for a perfect choice risk?",
      "What low-risk exploration could happen next?"
    ],
    "concepts": [
      "Career development",
      "Values",
      "Decision-making",
      "Self-concept"
    ]
  },
  {
    "id": "docx-40",
    "title": "The Misread Expression",
    "category": "Social Cognition",
    "level": "Beginner",
    "tags": [
      "Social cognition",
      "Attribution",
      "Emotion perception",
      "Context"
    ],
    "summary": "A student sees a classmate with a neutral expression and assumes the classmate is angry. The classmate later explains that they were…",
    "scenario": "A student sees a classmate with a neutral expression and assumes the classmate is angry. The classmate later explains that they were concentrating on a difficult task.",
    "objectives": [
      "Explain ambiguity in interpreting facial expressions.",
      "Discuss attribution and context.",
      "Practise checking interpretations."
    ],
    "questions": [
      "What assumption was made?",
      "What contextual information was missing?",
      "How could the student check their interpretation respectfully?"
    ],
    "concepts": [
      "Social cognition",
      "Attribution",
      "Emotion perception",
      "Context"
    ]
  },
  {
    "id": "docx-41",
    "title": "The Reward That Reduced Interest",
    "category": "Motivation Psychology",
    "level": "Intermediate",
    "tags": [
      "Intrinsic motivation",
      "Extrinsic motivation",
      "Self-determination",
      "Reinforcement"
    ],
    "summary": "A child enjoys drawing freely. An adult begins offering a prize for every drawing, and the child starts asking about the prize before choosing…",
    "scenario": "A child enjoys drawing freely. An adult begins offering a prize for every drawing, and the child starts asking about the prize before choosing what to draw. The adult wonders whether the reward has changed the activity.",
    "objectives": [
      "Discuss intrinsic and extrinsic motivation.",
      "Explain that reward effects depend on context and design.",
      "Consider ways to support autonomy and interest."
    ],
    "questions": [
      "How might the reward have changed the child's focus?",
      "Are all rewards harmful? Explain the nuance.",
      "What feedback could support interest?"
    ],
    "concepts": [
      "Intrinsic motivation",
      "Extrinsic motivation",
      "Self-determination",
      "Reinforcement"
    ]
  },
  {
    "id": "docx-42",
    "title": "The Shared Responsibility Plan",
    "category": "Community Psychology",
    "level": "Beginner",
    "tags": [
      "Community psychology",
      "Empowerment",
      "Participation",
      "Collective efficacy"
    ],
    "summary": "Residents notice that a shared public space is poorly maintained. A small group maps the concerns, consults neighbours and works with local…",
    "scenario": "Residents notice that a shared public space is poorly maintained. A small group maps the concerns, consults neighbours and works with local organisers to plan a clean-up and maintenance schedule.",
    "objectives": [
      "Explain community participation and empowerment.",
      "Identify individual and structural influences on wellbeing.",
      "Consider inclusive planning."
    ],
    "questions": [
      "Who should be involved in planning?",
      "How can less-heard residents be included?",
      "What would count as a sustainable outcome?"
    ],
    "concepts": [
      "Community psychology",
      "Empowerment",
      "Participation",
      "Collective efficacy"
    ]
  },
  {
    "id": "docx-43",
    "title": "The Rumination Loop",
    "category": "Emotion & Health Psychology",
    "level": "Intermediate",
    "tags": [
      "Rumination",
      "Emotion regulation",
      "Coping",
      "Attention"
    ],
    "summary": "After a minor disagreement, a student repeatedly replays the conversation and imagines negative outcomes. The student finds it difficult to…",
    "scenario": "After a minor disagreement, a student repeatedly replays the conversation and imagines negative outcomes. The student finds it difficult to focus on current tasks. Writing down what is known and choosing one constructive next step helps shift attention.",
    "objectives": [
      "Describe rumination as repetitive negative thinking.",
      "Distinguish reflection from unproductive repetition.",
      "Identify non-clinical coping options and support pathways."
    ],
    "questions": [
      "What makes the thinking repetitive rather than problem-solving?",
      "How could the student separate facts from predictions?",
      "When might additional support be appropriate?"
    ],
    "concepts": [
      "Rumination",
      "Emotion regulation",
      "Coping",
      "Attention"
    ]
  },
  {
    "id": "docx-44",
    "title": "The Unclear Boundary",
    "category": "Interpersonal Relationships",
    "level": "Intermediate",
    "tags": [
      "Boundaries",
      "Assertiveness",
      "Conflict resolution",
      "Reciprocity"
    ],
    "summary": "A friend regularly asks another student to complete their share of group work at short notice. The student wants to help but feels resentful and…",
    "scenario": "A friend regularly asks another student to complete their share of group work at short notice. The student wants to help but feels resentful and exhausted. They practise stating what they can and cannot do.",
    "objectives": [
      "Explain interpersonal boundaries.",
      "Discuss assertive communication.",
      "Distinguish support from taking responsibility for another person."
    ],
    "questions": [
      "What boundary is being crossed?",
      "How could the student communicate limits respectfully?",
      "How might the friends negotiate a fair arrangement?"
    ],
    "concepts": [
      "Boundaries",
      "Assertiveness",
      "Conflict resolution",
      "Reciprocity"
    ]
  },
  {
    "id": "docx-45",
    "title": "The First Week at University",
    "category": "Developmental & Educational Psychology",
    "level": "Beginner",
    "tags": [
      "Transition",
      "Adjustment",
      "Belonging",
      "Social support"
    ],
    "summary": "A new university student struggles to navigate the campus, make friends and understand academic expectations. Orientation sessions, peer support…",
    "scenario": "A new university student struggles to navigate the campus, make friends and understand academic expectations. Orientation sessions, peer support and a weekly schedule gradually make the environment more manageable.",
    "objectives": [
      "Describe transition and adjustment.",
      "Explain the role of belonging and practical support.",
      "Identify protective factors during transitions."
    ],
    "questions": [
      "Which demands are new for the student?",
      "How could peer support help?",
      "What campus resources might be useful?"
    ],
    "concepts": [
      "Transition",
      "Adjustment",
      "Belonging",
      "Social support"
    ]
  },
  {
    "id": "docx-46",
    "title": "The Stereotype Shortcut",
    "category": "Social Psychology",
    "level": "Intermediate",
    "tags": [
      "Stereotype",
      "Prejudice",
      "Social categorisation",
      "Inclusion"
    ],
    "summary": "During a group task, a student assumes another member will be good at technology because of their age and gender. The assumption proves…",
    "scenario": "During a group task, a student assumes another member will be good at technology because of their age and gender. The assumption proves inaccurate and makes the member feel overlooked.",
    "objectives": [
      "Identify stereotyping and its consequences.",
      "Distinguish individual evidence from group-based assumptions.",
      "Suggest inclusive task allocation."
    ],
    "questions": [
      "What stereotype influenced the decision?",
      "How could the group assess skills fairly?",
      "What could the group do to repair the interaction?"
    ],
    "concepts": [
      "Stereotype",
      "Prejudice",
      "Social categorisation",
      "Inclusion"
    ]
  },
  {
    "id": "docx-47",
    "title": "The Helpful Study Group",
    "category": "Learning & Social Psychology",
    "level": "Beginner",
    "tags": [
      "Peer learning",
      "Elaboration",
      "Cooperative learning",
      "Group norms"
    ],
    "summary": "A study group meets weekly. Members explain concepts in their own words, quiz one another and compare different solution methods. They also…",
    "scenario": "A study group meets weekly. Members explain concepts in their own words, quiz one another and compare different solution methods. They also notice that one person tends to dominate the discussion.",
    "objectives": [
      "Explain peer learning and elaboration.",
      "Discuss participation balance.",
      "Identify ways to make collaborative study effective."
    ],
    "questions": [
      "Why can explaining ideas help learning?",
      "How could quieter members participate?",
      "What norms would improve the group?"
    ],
    "concepts": [
      "Peer learning",
      "Elaboration",
      "Cooperative learning",
      "Group norms"
    ]
  },
  {
    "id": "docx-48",
    "title": "The Decision Under Pressure",
    "category": "Cognitive Psychology",
    "level": "Intermediate",
    "tags": [
      "Heuristics",
      "Bounded rationality",
      "Decision-making",
      "Cognitive bias"
    ],
    "summary": "A student must choose between two internship offers by the end of the day. Under time pressure, they focus on the most recent message and…",
    "scenario": "A student must choose between two internship offers by the end of the day. Under time pressure, they focus on the most recent message and overlook differences in workload and learning opportunities.",
    "objectives": [
      "Explain bounded rationality and decision shortcuts.",
      "Identify relevant versus salient information.",
      "Use a structured comparison method."
    ],
    "questions": [
      "Which information is salient but may not be most important?",
      "What criteria should be compared?",
      "How could a decision matrix help?"
    ],
    "concepts": [
      "Heuristics",
      "Bounded rationality",
      "Decision-making",
      "Cognitive bias"
    ]
  },
  {
    "id": "docx-49",
    "title": "The Unnoticed Progress",
    "category": "Positive Psychology",
    "level": "Beginner",
    "tags": [
      "Self-efficacy",
      "Strengths",
      "Progress monitoring",
      "Feedback"
    ],
    "summary": "A learner focuses only on mistakes and overlooks gradual improvement. A tutor helps the learner compare early and recent work, identify…",
    "scenario": "A learner focuses only on mistakes and overlooks gradual improvement. A tutor helps the learner compare early and recent work, identify effective strategies and set a realistic next goal.",
    "objectives": [
      "Explain self-evaluation and progress monitoring.",
      "Discuss strengths-based feedback without ignoring difficulties.",
      "Identify specific indicators of improvement."
    ],
    "questions": [
      "Why might the learner overlook progress?",
      "Which evidence would show change?",
      "How can the next goal remain challenging but achievable?"
    ],
    "concepts": [
      "Self-efficacy",
      "Strengths",
      "Progress monitoring",
      "Feedback"
    ]
  },
  {
    "id": "docx-50",
    "title": "The Misleading Headline",
    "category": "Media Psychology",
    "level": "Intermediate",
    "tags": [
      "Framing",
      "Media literacy",
      "Source evaluation",
      "Confirmation bias"
    ],
    "summary": "A student reads a dramatic headline and shares it without opening the article. Later, the full report reveals that the headline left out…",
    "scenario": "A student reads a dramatic headline and shares it without opening the article. Later, the full report reveals that the headline left out important qualifications and context.",
    "objectives": [
      "Explain framing and headline effects.",
      "Discuss source evaluation and media literacy.",
      "Develop a verification routine."
    ],
    "questions": [
      "What did the headline emphasise or omit?",
      "Which source details should be checked?",
      "What should happen before sharing a claim?"
    ],
    "concepts": [
      "Framing",
      "Media literacy",
      "Source evaluation",
      "Confirmation bias"
    ]
  }
];
  const root = document.getElementById('case-library');
  if (!root) return;
  const search = document.getElementById('case-search');
  const filter = document.getElementById('case-category');
  const list = document.getElementById('case-list');
  const count = document.getElementById('case-count');
  const detail = document.getElementById('case-detail');
  if (!search || !filter || !list || !count || !detail) return;
  const categories = [...new Set(cases.map(c => c.category))];
  categories.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; filter.append(o); });
  let selected = cases[0].id;
  function esc(s) {
    return String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function showCase(item) {
    selected = item.id;
    detail.innerHTML = `<div class="case-detail-top"><span class="micro-label">FICTIONAL TEACHING SCENARIO · ${esc(item.level.toUpperCase())}</span><span class="case-category-pill">${esc(item.category)}</span></div><h2>${esc(item.title)}</h2><p class="case-summary">${esc(item.summary)}</p><h3>Case narrative</h3><p>${esc(item.scenario)}</p><h3>Learning objectives</h3><ul>${item.objectives.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Guided analysis</h3><ol>${item.questions.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Related concepts</h3><div class="case-tags">${item.concepts.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="case-reflection"><strong>Reflect:</strong> Which details are facts in the scenario, and which conclusions would require more evidence?</div>`;
    list.querySelectorAll('[data-case]').forEach(b=>b.classList.toggle('active',b.dataset.case===selected));
  }
  function render() {
    const q = search.value.trim().toLowerCase(), cat = filter.value;
    const matches = cases.filter(c => (cat==='all'||c.category===cat) && (!q || [c.title,c.summary,c.scenario,c.category,...c.tags,...c.concepts].join(' ').toLowerCase().includes(q)));
    count.textContent = `${matches.length} OF ${cases.length} CASES`;
    list.innerHTML = matches.length ? matches.map(c=>`<button class="case-card ${c.id===selected?'active':''}" type="button" data-case="${esc(c.id)}"><span class="case-card-meta">${esc(c.category)} · ${esc(c.level)}</span><strong>${esc(c.title)}</strong><span>${esc(c.summary)}</span><small>OPEN CASE ↗</small></button>`).join('') : '<p class="case-empty">No cases match your search. Try another term or category.</p>';
    list.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>{const item=cases.find(c=>c.id===b.dataset.case);if(item) showCase(item);if(matchMedia('(max-width:800px)').matches)detail.scrollIntoView({behavior:'smooth',block:'start'});}));
    if (matches.length && !matches.some(c=>c.id===selected)) showCase(matches[0]);
    if (!matches.length) detail.innerHTML='<div class="micro-label">NO CASE SELECTED</div><h2>Try another search.</h2><p>Clear the search or choose another category to browse the case library.</p>';
  }
  search.addEventListener('input',render);
  filter.addEventListener('change',render);
  render();
})();

import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dataDir = path.join(root, "data");

const topics = [
  {
    id: "CRD",
    label: "Creative Development",
    examWeight: "10-13%",
    color: "sky",
    description:
      "Program purpose, input and output, iterative design, debugging, APIs, documentation, and event-driven thinking.",
  },
  {
    id: "DAT",
    label: "Data",
    examWeight: "17-22%",
    color: "emerald",
    description:
      "Binary representation, compression, data cleaning, visualization, and how data can mislead or reinforce bias.",
  },
  {
    id: "AAP",
    label: "Algorithms and Programming",
    examWeight: "30-35%",
    color: "amber",
    description:
      "Variables, conditionals, functions, lists, loops, code tracing, and algorithm efficiency.",
  },
  {
    id: "CSN",
    label: "Computing Systems and Networks",
    examWeight: "11-15%",
    color: "rose",
    description:
      "The Internet, protocols, packets, redundancy, fault tolerance, and communication tradeoffs.",
  },
  {
    id: "IOC",
    label: "Impact of Computing",
    examWeight: "21-26%",
    color: "violet",
    description:
      "Privacy, cybersecurity, encryption, bias, digital ownership, and the social impacts of innovation.",
  },
];

const categoryLabels = Object.fromEntries(topics.map((topic) => [topic.id, topic.label]));

const studyGuide = [
  {
    category: "CRD",
    categoryLabel: categoryLabels.CRD,
    examWeight: "10-13%",
    overview:
      "CRD is about how a program is designed, tested, improved, and communicated. AP questions often hide the simple idea under design language.",
    sections: [
      {
        title: "Program Purpose, Inputs, and Outputs",
        concepts: [
          {
            term: "Program purpose",
            definition: "The job the program is trying to do for a user or system.",
            apTrap: "Students often describe how the program works instead of what it accomplishes.",
            example: "A calorie tracker helps a user log meals and see daily totals.",
            commonMistake: "Calling a variable or loop the purpose of the program.",
            selfCheck: "Can you explain what the program does in one sentence without naming code lines?",
          },
          {
            term: "Input",
            definition: "Data sent into a program, such as clicks, typed values, sensor readings, or imported files.",
            apTrap: "A formula is not an input unless the user or another system provides it.",
            example: "A typed Fahrenheit value is input to a temperature converter.",
            commonMistake: "Confusing the output screen with the input.",
            selfCheck: "Who or what provides the data before the program uses it?",
          },
          {
            term: "Output",
            definition: "Information a program sends out, such as text, sound, images, or actions.",
            apTrap: "Output is what leaves the program, not the code that computes it.",
            example: "A Celsius value displayed on screen is an output.",
            commonMistake: "Saying the user's keyboard is an output.",
            selfCheck: "What does the program communicate back after processing the input?",
          },
        ],
      },
      {
        title: "Development Process",
        concepts: [
          {
            term: "Iterative development",
            definition: "Building a program in repeated cycles of design, test, feedback, and revision.",
            apTrap: "Iteration in development is not the same as a programming loop.",
            example: "Students test a prototype app, collect feedback, and redesign the layout.",
            commonMistake: "Using the word iterative only to describe repeated code execution.",
            selfCheck: "Is the repetition happening in the product design process or in the code?",
          },
          {
            term: "Testing",
            definition: "Running cases to see whether a program behaves as expected.",
            apTrap: "One successful test does not prove the program is correct for all inputs.",
            example: "A form is tested with normal, empty, and invalid entries.",
            commonMistake: "Only testing the easiest case.",
            selfCheck: "Did you include edge cases and unexpected input?",
          },
          {
            term: "Debugging",
            definition: "Finding and fixing problems in a program.",
            apTrap: "AP questions may separate syntax, runtime, and logic errors.",
            example: "Changing Name to name fixes a case-sensitive variable error.",
            commonMistake: "Calling every wrong answer a syntax error.",
            selfCheck: "Did the program fail to run, crash while running, or run but produce the wrong answer?",
          },
        ],
      },
      {
        title: "Documentation, Libraries, and APIs",
        concepts: [
          {
            term: "Documentation",
            definition: "Written explanation that helps people understand or use code.",
            apTrap: "Comments help humans, not the computer.",
            example: "A procedure comment explains what parameters mean and what is returned.",
            commonMistake: "Thinking comments change program behavior.",
            selfCheck: "Would another programmer know how to use this function?",
          },
          {
            term: "Library",
            definition: "A collection of prewritten code that can be reused in a program.",
            apTrap: "Using a library does not mean you understand every line inside it.",
            example: "A chart library draws graphs from a dataset.",
            commonMistake: "Assuming libraries remove the need for testing.",
            selfCheck: "What work is the library doing so the programmer does not have to rewrite it?",
          },
          {
            term: "API",
            definition: "Rules for how software components communicate, often through callable functions or web requests.",
            apTrap: "An API is not the same thing as the data it returns.",
            example: "A weather API returns forecast data when an app sends a city name.",
            commonMistake: "Calling any website an API.",
            selfCheck: "What request do you send, and what response do you get back?",
          },
          {
            term: "Event-driven programming",
            definition: "Code runs when a specific event happens, such as a button click or timer.",
            apTrap: "It is different from sequential code that simply runs top to bottom once.",
            example: "A quiz app waits for the user to tap Submit before checking the answer.",
            commonMistake: "Assuming all lines run immediately when the app opens.",
            selfCheck: "What event causes this code block to run?",
          },
        ],
      },
      {
        title: "Quick Self-Check",
        concepts: [
          {
            term: "Exam wording trap",
            definition: "When AP wording sounds technical but still asks a basic idea about purpose or data flow.",
            apTrap: "If the answer choices mix code pieces with user actions, look for the actual input and output.",
            example: "The program code is not input; the typed value is.",
            commonMistake: "Picking the choice with the most computer vocabulary.",
            selfCheck: "Can you restate the question in plain English first?",
          },
        ],
      },
    ],
  },
  {
    category: "DAT",
    categoryLabel: categoryLabels.DAT,
    examWeight: "17-22%",
    overview:
      "DAT focuses on how information is represented, compressed, cleaned, visualized, and interpreted. AP CSP likes to test whether students overclaim from data.",
    sections: [
      {
        title: "Binary, Bits, Bytes, and Limits",
        concepts: [
          {
            term: "Bit and byte",
            definition: "A bit is a 0 or 1. A byte is 8 bits.",
            apTrap: "More bits means more possible values, not always more useful information.",
            example: "8 bits can represent 256 unique values.",
            commonMistake: "Thinking 8 bits represent only values 0 through 8.",
            selfCheck: "Can you compute 2^n for a given number of bits?",
          },
          {
            term: "Overflow",
            definition: "When a value is too large to fit in the number of bits available.",
            apTrap: "AP CSP does not require a specific hardware behavior, only that the limit exists.",
            example: "A 4-bit unsigned value cannot store 19.",
            commonMistake: "Assuming all numbers can be stored exactly.",
            selfCheck: "What is the largest value possible with the given bits?",
          },
          {
            term: "Round-off error",
            definition: "A small difference caused when a number cannot be represented exactly with finite bits.",
            apTrap: "Computers approximate many real numbers.",
            example: "A decimal like 0.1 may be stored approximately.",
            commonMistake: "Believing floating-point values are always exact.",
            selfCheck: "Is the problem from too few bits or from impossible exact representation?",
          },
        ],
      },
      {
        title: "Text, Images, and Compression",
        concepts: [
          {
            term: "ASCII and Unicode",
            definition: "Encoding systems that map characters to numeric values.",
            apTrap: "Unicode expands the number of supported characters beyond ASCII.",
            example: "Unicode can represent accented letters and emoji that ASCII cannot.",
            commonMistake: "Thinking ASCII stores every language symbol.",
            selfCheck: "Would this character still work if only ASCII were available?",
          },
          {
            term: "Pixels and RGB",
            definition: "A pixel stores a color value; RGB uses red, green, and blue intensity values.",
            apTrap: "More bits per pixel means more possible colors.",
            example: "24-bit color uses 8 bits each for red, green, and blue.",
            commonMistake: "Confusing image size with color depth.",
            selfCheck: "Does the question ask about resolution or the number of colors?",
          },
          {
            term: "Lossless vs lossy compression",
            definition: "Lossless can reconstruct original data perfectly; lossy discards some data for smaller size.",
            apTrap: "Lossy is not always bad; it is a tradeoff between size and fidelity.",
            example: "ZIP is lossless. JPEG is lossy.",
            commonMistake: "Thinking lossless always makes smaller files than lossy.",
            selfCheck: "Could you restore the exact original after decompression?",
          },
        ],
      },
      {
        title: "Data Analysis",
        concepts: [
          {
            term: "Data cleaning",
            definition: "Detecting and fixing invalid, duplicate, missing, or misleading values before analysis.",
            apTrap: "Bad data leads to bad conclusions even if the graph looks polished.",
            example: "Removing a survey entry of 999 study hours prevents a skewed mean.",
            commonMistake: "Treating obvious errors as meaningful outliers.",
            selfCheck: "Is this value plausible for the real situation?",
          },
          {
            term: "Correlation vs causation",
            definition: "Correlation means two variables change together; causation means one directly causes the other.",
            apTrap: "AP frequently tests whether a third factor explains both trends.",
            example: "Ice cream sales and shark attacks both rise in summer.",
            commonMistake: "Assuming one variable causes another just because a graph matches.",
            selfCheck: "What confounding variable could explain both?",
          },
          {
            term: "Algorithmic bias",
            definition: "Systematic unfairness that can come from biased training data, goals, or collection practices.",
            apTrap: "More data does not automatically remove bias if the dataset itself is skewed.",
            example: "A hiring model trained on biased past decisions learns the same pattern.",
            commonMistake: "Assuming computer output is objective just because it is automated.",
            selfCheck: "Who is underrepresented or unfairly treated by the data process?",
          },
        ],
      },
    ],
  },
  {
    category: "AAP",
    categoryLabel: categoryLabels.AAP,
    examWeight: "30-35%",
    overview:
      "AAP is the largest exam category. Students need to read code carefully, trace variables, compare algorithms, and notice AP pseudocode details.",
    sections: [
      {
        title: "Variables, Conditionals, and Boolean Logic",
        concepts: [
          {
            term: "Variable",
            definition: "A named storage location for a value that can change during a program.",
            apTrap: "Students sometimes confuse the variable with the literal value it currently stores.",
            example: "score might start at 0 and increase after each round.",
            commonMistake: "Thinking the variable name itself is the output.",
            selfCheck: "What value is currently stored after this line runs?",
          },
          {
            term: "Conditional",
            definition: "A decision statement that runs different code depending on whether a condition is true or false.",
            apTrap: "AND requires both parts true. OR requires at least one part true.",
            example: "if score >= 80 then show 'Pass'",
            commonMistake: "Treating AND and OR as interchangeable.",
            selfCheck: "Which exact inputs make the condition true?",
          },
          {
            term: "Boolean logic",
            definition: "Using true/false values in expressions.",
            apTrap: "Nested conditions can still be reasoned through one comparison at a time.",
            example: "age >= 13 AND age <= 17",
            commonMistake: "Ignoring one half of a compound condition.",
            selfCheck: "Did both comparisons need to succeed?",
          },
        ],
      },
      {
        title: "Functions and Abstraction",
        concepts: [
          {
            term: "Function / procedure",
            definition: "A reusable block of code that may take inputs and may return a value.",
            apTrap: "Parameters are placeholders in the definition; arguments are actual values in the call.",
            example: "calcTax(price, rate)",
            commonMistake: "Calling the arguments the parameters.",
            selfCheck: "Which names appear in the function definition?",
          },
          {
            term: "Return value",
            definition: "The value given back by a function when it finishes.",
            apTrap: "Printing a value and returning a value are not the same.",
            example: "return total sends total back to the caller.",
            commonMistake: "Assuming console output changes the returned value.",
            selfCheck: "What does the caller receive after the function runs?",
          },
          {
            term: "Procedural abstraction",
            definition: "Hiding detailed steps inside a reusable procedure.",
            apTrap: "Abstraction simplifies use, not just code length.",
            example: "A sortScores() function hides the details of the sorting steps.",
            commonMistake: "Describing any function as abstraction without saying what detail is hidden.",
            selfCheck: "What does the caller not need to know anymore?",
          },
        ],
      },
      {
        title: "Lists, Loops, and Algorithms",
        concepts: [
          {
            term: "List indexing",
            definition: "The position used to access items in a list.",
            apTrap: "AP pseudocode uses 1-based indexing. App Lab JavaScript uses 0-based indexing.",
            example: "In JavaScript, the first item is list[0]. In AP pseudocode, the first item is list[1].",
            commonMistake: "Forgetting the index system and skipping or repeating an item.",
            selfCheck: "Which language or notation is the question using?",
          },
          {
            term: "Traversal",
            definition: "Visiting every item in a list, usually with a loop.",
            apTrap: "Boundary errors matter: starting too early or ending too late changes the result.",
            example: "Loop through every score to count values above 90.",
            commonMistake: "Stopping before the last element.",
            selfCheck: "Does the loop reach every item exactly once?",
          },
          {
            term: "Search efficiency",
            definition: "How much work an algorithm does as the input size grows.",
            apTrap: "Binary search requires a sorted list.",
            example: "Linear search may check every element; binary search repeatedly halves the search space.",
            commonMistake: "Using binary search on unsorted data.",
            selfCheck: "Is the list sorted before the algorithm starts?",
          },
        ],
      },
    ],
  },
  {
    category: "CSN",
    categoryLabel: categoryLabels.CSN,
    examWeight: "11-15%",
    overview:
      "CSN explains how the Internet moves data reliably enough for large-scale communication. AP CSP often asks students to distinguish similar-looking protocol names.",
    sections: [
      {
        title: "Networks and Addressing",
        concepts: [
          {
            term: "IP address",
            definition: "A unique number used to identify a device on a network.",
            apTrap: "Humans usually use domain names, but routers use IP addresses for routing.",
            example: "A browser ultimately connects to a server IP address.",
            commonMistake: "Thinking DNS and IP are the same thing.",
            selfCheck: "Is the question asking for the numeric address or the system that finds it?",
          },
          {
            term: "DNS",
            definition: "The Domain Name System translates human-readable domain names into IP addresses.",
            apTrap: "DNS does not deliver webpage content; it helps find the destination.",
            example: "google.com is translated to an IP address using DNS.",
            commonMistake: "Calling HTTP the naming system.",
            selfCheck: "What happens before the browser can even start the request?",
          },
          {
            term: "Protocol",
            definition: "An agreed-upon set of rules for communication.",
            apTrap: "Different layers use different protocols for different jobs.",
            example: "IP handles addressing, TCP handles reliable transport, and HTTP handles web requests.",
            commonMistake: "Assuming one protocol does everything.",
            selfCheck: "Which exact communication problem is this protocol solving?",
          },
        ],
      },
      {
        title: "Packets and Reliability",
        concepts: [
          {
            term: "Packet",
            definition: "A chunk of data sent across a network with metadata attached.",
            apTrap: "Packets may arrive out of order or be dropped.",
            example: "A large image file is split into many packets before traveling across the Internet.",
            commonMistake: "Thinking the entire file must travel as one unbroken stream.",
            selfCheck: "What advantage comes from splitting the message apart?",
          },
          {
            term: "TCP vs UDP",
            definition: "TCP emphasizes reliable ordered delivery; UDP emphasizes low overhead and speed.",
            apTrap: "UDP is not 'better' or 'worse' universally; it fits different use cases.",
            example: "Video calls and games often accept occasional packet loss to avoid lag.",
            commonMistake: "Claiming UDP guarantees order and delivery.",
            selfCheck: "Is the application more sensitive to delay or to missing data?",
          },
          {
            term: "HTTP and HTTPS",
            definition: "HTTP is a protocol for transferring web resources. HTTPS adds encryption through TLS.",
            apTrap: "HTTPS is not a separate internet altogether; it is HTTP secured by encryption.",
            example: "Online banking uses HTTPS to protect credentials and data in transit.",
            commonMistake: "Saying DNS encrypts webpage requests.",
            selfCheck: "Which part handles the security of the web request?",
          },
        ],
      },
      {
        title: "Fault Tolerance and Scale",
        concepts: [
          {
            term: "Redundancy",
            definition: "Extra components or paths that keep a system working when one part fails.",
            apTrap: "Redundancy improves reliability, not automatically speed.",
            example: "Multiple routes between routers let traffic continue when one connection fails.",
            commonMistake: "Explaining redundancy only as making the network faster.",
            selfCheck: "What failure can the system survive because of the extra path?",
          },
          {
            term: "Fault tolerance",
            definition: "A system's ability to continue functioning despite failures.",
            apTrap: "It often comes from redundancy and rerouting.",
            example: "The Internet keeps working even when some routers go offline.",
            commonMistake: "Thinking fault tolerant means the system never fails at all.",
            selfCheck: "Can the overall system keep going even if a component stops?",
          },
          {
            term: "Parallel and distributed computing",
            definition: "Using multiple processors or devices to work on tasks simultaneously.",
            apTrap: "Distributed systems trade simplicity for speed, scale, or reliability.",
            example: "A search engine uses many servers to process requests for many users at once.",
            commonMistake: "Believing one computer must do all the work alone.",
            selfCheck: "What benefit comes from splitting the work across devices?",
          },
        ],
      },
    ],
  },
  {
    category: "IOC",
    categoryLabel: categoryLabels.IOC,
    examWeight: "21-26%",
    overview:
      "IOC asks students to judge the benefits, harms, risks, and tradeoffs of computing innovations. Specific reasoning matters more than vague opinions.",
    sections: [
      {
        title: "Privacy and Security",
        concepts: [
          {
            term: "PII",
            definition: "Personally identifiable information that can identify a specific person.",
            apTrap: "Context matters: a name alone may or may not identify someone, but a full record often does.",
            example: "Social Security numbers and personal email addresses are strong PII examples.",
            commonMistake: "Assuming only financial data counts as sensitive.",
            selfCheck: "Could this data reasonably be tied back to one person?",
          },
          {
            term: "Phishing and malware",
            definition: "Phishing tricks users into revealing information; malware is harmful software.",
            apTrap: "Phishing is a social engineering attack even if it uses a fake technical-looking website.",
            example: "An attacker sends a fake school email asking a student to reset a password.",
            commonMistake: "Calling every cyberattack a virus.",
            selfCheck: "Is the attacker exploiting code or exploiting trust?",
          },
          {
            term: "MFA",
            definition: "Multi-factor authentication uses more than one type of evidence to verify identity.",
            apTrap: "Two passwords are not two factors if both are the same kind of evidence.",
            example: "A password plus a temporary phone code uses two factors.",
            commonMistake: "Treating two knowledge-based checks as MFA.",
            selfCheck: "Are the factors from different categories such as know, have, or are?",
          },
        ],
      },
      {
        title: "Encryption",
        concepts: [
          {
            term: "Symmetric key encryption",
            definition: "The same secret key is used to encrypt and decrypt.",
            apTrap: "The hard part is sharing the secret key safely.",
            example: "Two devices must already share a secure secret before using the key.",
            commonMistake: "Thinking the key can be sent openly without risk.",
            selfCheck: "How do both sides get the shared key safely?",
          },
          {
            term: "Public key encryption",
            definition: "A public key encrypts data and only the matching private key can decrypt it.",
            apTrap: "The private key is never shared.",
            example: "A browser uses a server's public key to begin a secure session.",
            commonMistake: "Saying the public and private keys are both secret or both shared.",
            selfCheck: "Which key is safe to distribute widely?",
          },
          {
            term: "Digital certificate trust",
            definition: "Browsers rely on certificate authorities to verify that a public key belongs to the expected site.",
            apTrap: "Encryption alone does not prove identity without trust infrastructure.",
            example: "HTTPS warnings appear when a certificate is invalid.",
            commonMistake: "Believing any public key must belong to the real website.",
            selfCheck: "How does the browser know the server is who it claims to be?",
          },
        ],
      },
      {
        title: "Ownership, Ethics, and Impact",
        concepts: [
          {
            term: "Copyright and Creative Commons",
            definition: "Copyright protects creators' works. Creative Commons licenses let creators predefine how others may use the work.",
            apTrap: "Free to access does not always mean free to reuse.",
            example: "A CC BY image can be reused if attribution is given.",
            commonMistake: "Assuming anything found online is public domain.",
            selfCheck: "What rights did the creator actually grant?",
          },
          {
            term: "Open source",
            definition: "Software whose source code is available under a license allowing inspection, modification, and distribution.",
            apTrap: "Open source still has license rules.",
            example: "A class project may build on an open-source library if the license terms are followed.",
            commonMistake: "Treating open source as meaning no conditions.",
            selfCheck: "What obligations come with the license?",
          },
          {
            term: "Beneficial and harmful effects",
            definition: "Most computing innovations create both positive outcomes and possible risks.",
            apTrap: "AP answers are strongest when they name a specific stakeholder and effect.",
            example: "Smart traffic systems reduce congestion but may raise privacy concerns.",
            commonMistake: "Giving only vague claims like 'technology is good' or 'technology is bad.'",
            selfCheck: "Who benefits, who might be harmed, and how exactly?",
          },
        ],
      },
    ],
  },
];

const flashcards = [
  ["fc-1", "CRD", "Input", "Data sent into a program from a user, sensor, file, or another system.", "Typing a temperature into a converter is input."],
  ["fc-2", "CRD", "Output", "Information a program sends out after processing.", "A score shown on screen is output."],
  ["fc-3", "CRD", "Event-driven programming", "A style where code runs when an event happens.", "A button click triggers the answer check."],
  ["fc-4", "CRD", "API", "A defined way for software components to communicate.", "A map API returns directions for an app."],
  ["fc-5", "CRD", "Library", "Reusable prewritten code that a programmer can call.", "A graphing library draws a chart from data."],
  ["fc-6", "DAT", "Bit", "A single binary digit: 0 or 1.", "Eight bits make one byte."],
  ["fc-7", "DAT", "Overflow", "A value is too large for the available number of bits.", "A 4-bit number cannot store every integer."],
  ["fc-8", "DAT", "Round-off error", "Approximation caused by limited precision.", "A decimal may be stored close to, but not exactly, its real value."],
  ["fc-9", "DAT", "Unicode", "A character encoding system for many world languages and symbols.", "Unicode can store characters beyond ASCII."],
  ["fc-10", "DAT", "Lossless compression", "Compression that can restore the original data exactly.", "ZIP files use lossless compression."],
  ["fc-11", "DAT", "Lossy compression", "Compression that removes some data permanently to reduce size.", "JPEG images often use lossy compression."],
  ["fc-12", "DAT", "Correlation", "A relationship where two variables change together.", "Two trends can match without one causing the other."],
  ["fc-13", "DAT", "Causation", "A relationship where one factor directly causes another.", "Controlled evidence is needed to claim causation."],
  ["fc-14", "DAT", "Algorithmic bias", "Unfair patterns in data-driven systems.", "A model trained on biased admissions data may repeat bias."],
  ["fc-15", "AAP", "Variable", "A named place to store a value.", "score might change after each question."],
  ["fc-16", "AAP", "Parameter", "A placeholder variable in a function definition.", "In calcTax(price, rate), price is a parameter."],
  ["fc-17", "AAP", "Argument", "The actual value passed into a function call.", "calcTax(50, 0.07) passes 50 as an argument."],
  ["fc-18", "AAP", "Return value", "The value a function sends back to the caller.", "return total gives the caller the computed total."],
  ["fc-19", "AAP", "Traversal", "Visiting every element in a list.", "A loop that checks every score performs a traversal."],
  ["fc-20", "AAP", "Binary search", "A search algorithm that halves a sorted search space each step.", "It only works correctly on sorted lists."],
  ["fc-21", "CSN", "Packet", "A chunk of data sent across a network.", "A large image is split into many packets."],
  ["fc-22", "CSN", "DNS", "The system that translates domain names to IP addresses.", "DNS helps a browser find a server."],
  ["fc-23", "CSN", "TCP", "A protocol that emphasizes reliable, ordered delivery.", "Downloading a file usually relies on TCP."],
  ["fc-24", "CSN", "UDP", "A protocol with lower overhead and no delivery guarantee.", "Real-time game updates often use UDP."],
  ["fc-25", "CSN", "Redundancy", "Extra components or paths that improve reliability.", "Multiple network paths help avoid a single point of failure."],
  ["fc-26", "CSN", "Fault tolerance", "A system's ability to keep working when part of it fails.", "A network reroutes traffic around a broken link."],
  ["fc-27", "IOC", "PII", "Personally identifiable information.", "A student ID number tied to a name is PII."],
  ["fc-28", "IOC", "Phishing", "A fake message or website designed to steal information.", "A fake bank email asks for a password reset."],
  ["fc-29", "IOC", "Public key encryption", "Encryption using a public key for locking and a private key for unlocking.", "Anyone may know the public key, but the private key stays secret."],
  ["fc-30", "IOC", "Creative Commons", "Licenses that let creators specify allowed reuse.", "A CC BY image can be reused with attribution."],
].map(([id, category, term, definition, example]) => ({
  id,
  category,
  categoryLabel: categoryLabels[category],
  term,
  definition,
  example,
}));

const mc = (id, category, difficulty, prompt, choices, correctAnswer, explanation, commonMistake, studyGuideReference, tags) => ({
  id,
  category,
  categoryLabel: categoryLabels[category],
  difficulty,
  questionType: "multiple-choice",
  prompt,
  choices,
  correctAnswer,
  explanation,
  commonMistake,
  studyGuideReference,
  tags,
});

const sa = (id, category, difficulty, questionType, prompt, correctAnswer, acceptableAnswers, explanation, commonMistake, studyGuideReference, tags, extra = {}) => ({
  id,
  category,
  categoryLabel: categoryLabels[category],
  difficulty,
  questionType,
  prompt,
  correctAnswer,
  acceptableAnswers,
  explanation,
  commonMistake,
  studyGuideReference,
  tags,
  ...extra,
});

const trace = (id, category, difficulty, prompt, codeSnippet, correctAnswer, explanation, commonMistake, studyGuideReference, tags, traceTable, extra = {}) => ({
  id,
  category,
  categoryLabel: categoryLabels[category],
  difficulty,
  questionType: "code-trace",
  prompt,
  codeSnippet,
  correctAnswer,
  acceptableAnswers: [correctAnswer],
  explanation,
  commonMistake,
  studyGuideReference,
  tags,
  traceTable,
  ...extra,
});

const relayQuestions = [
  mc(
    "relay-crd-1",
    "CRD",
    "easy",
    "A program asks the user to enter a temperature in Fahrenheit and then displays the converted value in Celsius. Which choice correctly identifies the input and the output?",
    [
      "A. Input: Celsius value; Output: Fahrenheit value",
      "B. Input: Fahrenheit value entered by the user; Output: Celsius value displayed on screen",
      "C. Input: the conversion formula; Output: the temperature",
      "D. Input: the program code; Output: the user's keyboard",
    ],
    "B",
    "The user provides the Fahrenheit value to the program, and the program displays the Celsius value as output.",
    "Students sometimes pick the formula or the code because they sound technical, but those are not the user-provided input.",
    "CRD > Program Purpose, Inputs, and Outputs",
    ["relay", "input-output", "temperature", "mc"]
  ),
  sa(
    "relay-crd-2",
    "CRD",
    "medium",
    "short-answer",
    "A student writes the following App Lab code: function greetUser(name) { console.log(\"Hello, \" + Name + \"!\"); } greetUser(\"Alex\"); Identify the type of error and explain the cause.",
    "It is a runtime or reference-style error caused by using Name instead of name. JavaScript is case-sensitive, so Name is undefined.",
    ["runtime error", "reference error", "Name vs name", "case-sensitive", "undefined"],
    "The code refers to Name with a capital N, but the parameter is name with a lowercase n.",
    "A common mistake is calling this a syntax error. The code can be parsed, but it fails when it tries to use an undefined identifier.",
    "CRD > Development Process",
    ["relay", "debugging", "case-sensitivity", "short-answer"]
  ),
  sa(
    "relay-crd-3",
    "CRD",
    "medium",
    "short-answer",
    "A developer wants to add a mapping feature to an app without writing all the location and routing code from scratch. Explain how an API or software library helps and give one benefit.",
    "An API or library provides prewritten functions the developer can call, which saves time and reduces the amount of new code that must be written and tested.",
    ["prewritten code", "reusable", "saves time", "reduces bugs", "focus on unique features"],
    "Libraries and APIs let programmers reuse tested behavior instead of rebuilding everything themselves.",
    "Students often name the feature but forget to say what abstraction or reuse the API provides.",
    "CRD > Documentation, Libraries, and APIs",
    ["relay", "api", "libraries", "short-answer"]
  ),
  trace(
    "relay-crd-4",
    "CRD",
    "medium",
    "What is displayed when the following code runs?",
    "function checkAge(age) {\n  if (age >= 13 && age <= 17) {\n    return \"Teen\";\n  } else {\n    return \"Not Teen\";\n  }\n}\nconsole.log(checkAge(15));\nconsole.log(checkAge(10));",
    "Teen, then Not Teen",
    "The first call returns Teen because 15 satisfies both comparisons. The second call returns Not Teen because 10 fails the first comparison.",
    "Students often read the AND condition as if only one side needs to be true.",
    "CRD > Development Process",
    ["relay", "code-trace", "boolean", "and"],
    [
      { step: "checkAge(15)", variables: "age = 15", result: "15 >= 13 is true and 15 <= 17 is true -> return Teen" },
      { step: "checkAge(10)", variables: "age = 10", result: "10 >= 13 is false -> return Not Teen" },
    ]
  ),
  mc(
    "relay-dat-1",
    "DAT",
    "easy",
    "A digital image uses 4 bits per pixel to store color information. How many unique colors can the image represent?",
    ["A. 4", "B. 8", "C. 16", "D. 256"],
    "C",
    "With n bits, the number of possible values is 2^n. For 4 bits, 2^4 = 16.",
    "A common trap is matching the number of bits to the number of values directly instead of using powers of two.",
    "DAT > Binary, Bits, Bytes, and Limits",
    ["relay", "bits", "images", "mc"]
  ),
  mc(
    "relay-dat-2",
    "DAT",
    "medium",
    "A student uses lossless compression on a video file and lossy compression on an audio file. Which statement best describes the difference?",
    [
      "A. Lossless compression always produces a smaller file than lossy compression.",
      "B. Lossless compression perfectly reconstructs the original data, while lossy compression permanently removes some data to reduce size.",
      "C. Lossy compression is only used for text files; lossless compression is used for media files.",
      "D. Both methods produce identical results on video files.",
    ],
    "B",
    "Lossless compression preserves all original data. Lossy compression removes some data permanently in exchange for a smaller file size.",
    "Students often assume lossless means 'better' in every situation or that it always compresses more.",
    "DAT > Text, Images, and Compression",
    ["relay", "compression", "mc"]
  ),
  sa(
    "relay-dat-3",
    "DAT",
    "medium",
    "scenario",
    "A researcher finds a survey entry claiming a student studied 999 hours in one week. Identify one problem this creates and one way to address it before analysis.",
    "The value is likely invalid and would skew the analysis, especially averages. It should be removed, flagged, or corrected before computing statistics.",
    ["outlier", "skew", "invalid data", "remove", "flag", "cleaning"],
    "Impossible values can distort measures like the mean and create misleading graphs or conclusions.",
    "Students sometimes treat every strange value as meaningful instead of checking plausibility.",
    "DAT > Data Analysis",
    ["relay", "data-cleaning", "outlier", "scenario"]
  ),
  sa(
    "relay-dat-4",
    "DAT",
    "medium",
    "short-answer",
    "A graph shows that cities with more ice cream shops tend to have higher crime rates. A student says eating ice cream causes crime. Explain why that conclusion is flawed using the correct statistical term.",
    "The student is confusing correlation with causation. A third factor such as temperature or season could increase both ice cream sales and crime without one causing the other.",
    ["correlation", "causation", "confounding variable", "temperature", "season"],
    "A correlation alone does not prove a cause-and-effect relationship.",
    "A very common AP trap is to treat any matching trend as proof of a direct cause.",
    "DAT > Data Analysis",
    ["relay", "correlation", "causation", "short-answer"]
  ),
  trace(
    "relay-aap-1",
    "AAP",
    "medium",
    "What is the value of total after the following code executes?",
    "var total = 0;\nvar nums = [3, 7, 2, 9, 5];\nfor (var i = 0; i < nums.length; i++) {\n  if (nums[i] > 4) {\n    total = total + nums[i];\n  }\n}",
    "21",
    "Only values greater than 4 are added: 7, 9, and 5. Their sum is 21.",
    "Students often forget to skip values that fail the conditional.",
    "AAP > Lists, Loops, and Algorithms",
    ["relay", "loop", "list", "code-trace"],
    [
      { step: "Start", variables: "total = 0", result: "No numbers processed yet" },
      { step: "i = 0", variables: "nums[0] = 3", result: "3 is not greater than 4 -> total stays 0" },
      { step: "i = 1", variables: "nums[1] = 7", result: "Add 7 -> total becomes 7" },
      { step: "i = 2", variables: "nums[2] = 2", result: "Skip -> total stays 7" },
      { step: "i = 3", variables: "nums[3] = 9", result: "Add 9 -> total becomes 16" },
      { step: "i = 4", variables: "nums[4] = 5", result: "Add 5 -> total becomes 21" },
    ]
  ),
  trace(
    "relay-aap-2",
    "AAP",
    "medium",
    "What does the list pets contain after this code runs?",
    "var pets = [\"cat\", \"dog\", \"snake\", \"bird\"];\npets.splice(1, 1);\npets.push(\"fish\");\npets.push(\"hamster\");\nconsole.log(pets);",
    "[\"cat\", \"snake\", \"bird\", \"fish\", \"hamster\"]",
    "splice(1,1) removes dog at index 1, then fish and hamster are appended to the end of the list.",
    "Students often forget that JavaScript lists are 0-indexed, so index 1 is the second element.",
    "AAP > Lists, Loops, and Algorithms",
    ["relay", "lists", "splice", "code-trace"],
    [
      { step: "Start", variables: "pets = [cat, dog, snake, bird]", result: "Original list" },
      { step: "splice(1,1)", variables: "remove index 1", result: "pets = [cat, snake, bird]" },
      { step: "push fish", variables: "append fish", result: "pets = [cat, snake, bird, fish]" },
      { step: "push hamster", variables: "append hamster", result: "pets = [cat, snake, bird, fish, hamster]" },
    ],
    { apIndexWarning: "App Lab JavaScript lists start at index 0." }
  ),
  mc(
    "relay-aap-3",
    "AAP",
    "medium",
    "A programmer needs to search a sorted list of 1,024 student names for a specific name. Why is binary search more efficient than linear search?",
    [
      "A. Binary search checks every element in order, which is faster on sorted lists.",
      "B. Binary search repeatedly divides the remaining search space in half, so it needs about 10 comparisons instead of up to 1,024.",
      "C. Binary search only works on lists smaller than 100 elements.",
      "D. Binary search and linear search have the same efficiency on sorted lists.",
    ],
    "B",
    "Binary search is efficient because it halves the remaining possibilities each step. Since 2^10 = 1024, about 10 comparisons may be enough.",
    "Students often remember binary search is fast but forget it requires sorted data.",
    "AAP > Lists, Loops, and Algorithms",
    ["relay", "binary-search", "efficiency", "mc"]
  ),
  sa(
    "relay-aap-4",
    "AAP",
    "medium",
    "short-answer",
    "Consider the function calcTax(price, rate) { var tax = price * rate; return price + tax; } Identify the parameters, state what the function returns, and explain how it demonstrates procedural abstraction.",
    "The parameters are price and rate. The function returns the total price after tax. It demonstrates abstraction because the caller can use the procedure without knowing the internal calculation steps.",
    ["price and rate", "parameters", "total after tax", "return", "hides details", "abstraction"],
    "A procedure creates abstraction by packaging a repeated idea behind a simple interface.",
    "Students often explain what the code does but forget to say what detail is hidden from the caller.",
    "AAP > Functions and Abstraction",
    ["relay", "parameters", "return", "abstraction", "short-answer"]
  ),
  mc(
    "relay-csn-1",
    "CSN",
    "medium",
    "A game developer chooses UDP instead of TCP for player position updates in a fast-paced multiplayer game. Why?",
    [
      "A. UDP guarantees that all packets arrive in order.",
      "B. UDP provides encryption that TCP does not.",
      "C. UDP has lower overhead and latency because it does not require acknowledgments, which fits real-time updates where some packet loss is acceptable.",
      "D. UDP is required by all internet-connected devices.",
    ],
    "C",
    "Real-time games often prefer lower delay over perfect reliability, so occasional lost packets are acceptable if the next update arrives quickly.",
    "Students often memorize TCP as 'good' and UDP as 'bad' instead of thinking about the tradeoff.",
    "CSN > Packets and Reliability",
    ["relay", "udp", "tcp", "mc"]
  ),
  mc(
    "relay-csn-2",
    "CSN",
    "easy",
    "When a user types a domain name into a browser, which Internet component translates the domain name into an IP address before the browser connects?",
    ["A. HTTP", "B. DNS", "C. TCP", "D. The router firewall"],
    "B",
    "DNS maps the human-readable domain name to the numeric IP address that routers can use.",
    "Students often confuse DNS with HTTP because both are involved when loading a website.",
    "CSN > Networks and Addressing",
    ["relay", "dns", "ip", "mc"]
  ),
  sa(
    "relay-csn-3",
    "CSN",
    "medium",
    "short-answer",
    "A large image file is broken into many packets before being sent across the Internet. Explain one advantage of sending data as packets instead of one continuous stream.",
    "Packets can be rerouted, interleaved with other traffic, and retransmitted individually if one is lost, which makes communication more flexible and reliable.",
    ["different routes", "retransmit one packet", "interleaving", "reroute", "packet loss"],
    "Packets let networks share bandwidth among many messages while recovering from congestion or failure more easily.",
    "Students often say only that packets make data faster without naming the actual network advantage.",
    "CSN > Packets and Reliability",
    ["relay", "packets", "short-answer"]
  ),
  sa(
    "relay-csn-4",
    "CSN",
    "medium",
    "short-answer",
    "A hospital network connects each server to at least three other servers. Explain how that increases fault tolerance and identify the design principle.",
    "It increases fault tolerance through redundancy. If one server or connection fails, data can still travel along alternate paths so the overall network keeps working.",
    ["redundancy", "alternate path", "fault tolerance", "no single point of failure"],
    "Redundancy creates backup paths, which helps the network continue operating after partial failures.",
    "A common mistake is to describe redundancy only as a speed improvement instead of a reliability feature.",
    "CSN > Fault Tolerance and Scale",
    ["relay", "redundancy", "fault-tolerance", "short-answer"]
  ),
  mc(
    "relay-ioc-1",
    "IOC",
    "easy",
    "A user receives an email that appears to be from a bank and is sent to a fake website that asks for a password. What type of attack is this?",
    ["A. Malware injection", "B. Phishing", "C. Denial of service", "D. SQL injection"],
    "B",
    "Phishing uses deception and impersonation to trick people into giving up sensitive information.",
    "Students sometimes pick malware because the site is fake, but the main attack is social engineering.",
    "IOC > Privacy and Security",
    ["relay", "phishing", "mc"]
  ),
  sa(
    "relay-ioc-2",
    "IOC",
    "medium",
    "short-answer",
    "A website uses public key encryption. Explain one advantage of public key encryption over symmetric encryption for online communication.",
    "Public key encryption avoids the problem of sharing a secret key in advance. Anyone can use the public key to encrypt, but only the private key can decrypt.",
    ["public key", "private key", "no shared secret", "key exchange problem"],
    "Public key encryption solves the challenge of safely distributing a secret before secure communication starts.",
    "Students often incorrectly say the private key is shared with everyone.",
    "IOC > Encryption",
    ["relay", "encryption", "public-key", "short-answer"]
  ),
  sa(
    "relay-ioc-3",
    "IOC",
    "medium",
    "scenario",
    "A city uses sensors and real-time data to adjust traffic lights and reduce commute time by 20%. Describe one intended benefit and one possible unintended negative consequence.",
    "One intended benefit is reduced congestion or fuel use. One unintended negative consequence is privacy concerns, unequal impact, or vulnerability to system failure or cyberattack.",
    ["benefit", "reduced commute", "privacy", "cyberattack", "side effect", "inequality"],
    "AP responses are strongest when they name both a specific benefit and a specific harm for a stakeholder.",
    "Students often stay vague by saying only 'it helps people' or 'it could be bad.'",
    "IOC > Ownership, Ethics, and Impact",
    ["relay", "innovation", "scenario", "impact"]
  ),
  sa(
    "relay-ioc-4",
    "IOC",
    "hard",
    "short-answer",
    "A college admissions algorithm trained on ten years of past decisions rejects qualified applicants from certain zip codes more often. Identify the likely cause of the bias and explain one harm.",
    "The likely cause is biased historical training data, which taught the model to repeat past unfair patterns. One harm is that qualified students are unfairly denied opportunities and existing inequities are reinforced.",
    ["biased training data", "historical bias", "unfair denial", "inequity", "algorithmic bias"],
    "Models can reproduce historical discrimination even without an explicit rule targeting a group.",
    "A common mistake is saying the computer cannot be biased because it is objective.",
    "IOC > Ownership, Ethics, and Impact",
    ["relay", "bias", "algorithmic-bias", "short-answer"]
  ),
];

const extraQuestions = [
  mc("crd-pr-1", "CRD", "medium", "A team redesigns an app after user interviews reveal that people cannot find the submit button. Which development practice is being used?", ["A. Packet switching", "B. Iterative development using feedback", "C. Binary search", "D. Lossless compression"], "B", "The design is being improved through repeated feedback and revision.", "Students sometimes focus on the word 'button' and look for interface code instead of the development process.", "CRD > Development Process", ["practice", "iteration", "feedback"]),
  mc("crd-pr-2", "CRD", "medium", "A program responds when a timer fires every second and updates a countdown. Which style best describes this behavior?", ["A. Sequential-only programming", "B. Event-driven programming", "C. Data compression", "D. Binary representation"], "B", "The countdown logic runs because an event occurs, not because the whole program restarts.", "Students may think anything that repeats is just a loop, but here the event triggers each update.", "CRD > Documentation, Libraries, and APIs", ["practice", "event-driven"]),
  mc("crd-pr-3", "CRD", "hard", "A student says, 'The purpose of this weather app is to use an API call, parse JSON, and assign variables.' What is wrong with that response?", ["A. It describes implementation details instead of the app's purpose", "B. It forgets to mention packets", "C. It confuses TCP and UDP", "D. It is too short to be valid"], "A", "Program purpose should explain what the app accomplishes for the user, not list internal implementation steps.", "AP questions often separate purpose from implementation.", "CRD > Program Purpose, Inputs, and Outputs", ["practice", "purpose"]),
  sa("crd-pr-4", "CRD", "medium", "vocabulary", "In one or two sentences, explain the difference between comments and code.", "Code is executed by the computer; comments are for humans and explain or document the code.", ["code executes", "comments explain", "for humans"], "Comments support readability and collaboration, but they do not change program behavior.", "Students sometimes think a comment can fix a bug.", "CRD > Documentation, Libraries, and APIs", ["practice", "comments", "vocabulary"]),
  mc("crd-pr-5", "CRD", "hard", "A function prints the correct message to the screen but returns the wrong numeric value to the caller. Which statement is true?", ["A. Printing and returning are the same, so the function is correct", "B. The function may still contain a logic error because displayed output and returned data are different", "C. This must be a syntax error", "D. This proves the library is broken"], "B", "Functions can display one thing and return another, so the caller may still receive incorrect data.", "A common trap is to treat visible output as proof that the returned value is also correct.", "CRD > Program Purpose, Inputs, and Outputs", ["practice", "output", "return"]),
  mc("crd-pr-6", "CRD", "medium", "Which choice is the best reason to use a library in a student project?", ["A. Libraries guarantee there will be no bugs", "B. Libraries reduce the need to understand any code", "C. Libraries provide reusable tested functionality so the programmer can focus on the app's unique goals", "D. Libraries automatically improve internet speed"], "C", "Libraries help developers reuse work and save time, but they still need to understand how to use the library correctly.", "Students often overstate what libraries can guarantee.", "CRD > Documentation, Libraries, and APIs", ["practice", "libraries"]),
  sa("crd-pr-7", "CRD", "medium", "short-answer", "A program runs without crashing, but the score shown is always 5 points too high. What kind of error is this and why?", "It is a logic error because the program runs, but the algorithm or calculation is incorrect.", ["logic error", "runs", "wrong answer"], "Logic errors occur when the program executes but the steps do not produce the intended result.", "Students often call any wrong result a runtime error.", "CRD > Development Process", ["practice", "logic-error"]),
  mc("crd-pr-8", "CRD", "medium", "Which statement about user testing is most accurate?", ["A. If one user can complete the task, the design is finished", "B. Testing only matters after the final version is released", "C. User testing can reveal design problems that the programmers did not notice", "D. Testing is only for finding syntax errors"], "C", "Users often struggle in ways the designer did not predict, which makes testing valuable during development.", "Testing is broader than checking for syntax issues.", "CRD > Development Process", ["practice", "testing"]),
  mc("crd-pr-9", "CRD", "hard", "A student writes a procedure with no parameters and copies it five times with different hard-coded values. Which design improvement best shows abstraction?", ["A. Add more comments above each copy", "B. Convert the repeated code into one procedure with parameters", "C. Replace the procedure with a screenshot", "D. Add a new global variable for each copy"], "B", "Parameters let the same procedure be reused with different inputs, which is a classic abstraction improvement.", "Students often improve readability without actually reducing repeated logic.", "CRD > Documentation, Libraries, and APIs", ["practice", "abstraction"]),
  sa("crd-pr-10", "CRD", "medium", "short-answer", "Why is a program specification helpful before writing a large project?", "A specification clarifies the expected inputs, outputs, and behavior so the team can design and test against a shared goal.", ["inputs", "outputs", "expected behavior", "shared goal", "testing"], "Specifications support planning, implementation, and evaluation.", "A common mistake is thinking specs only matter after the program is complete.", "CRD > Program Purpose, Inputs, and Outputs", ["practice", "specification"]),
  mc("crd-pr-11", "CRD", "medium", "A program takes sensor data and sends an alert when the value crosses a threshold. Which statement identifies the input?", ["A. The threshold comparison code", "B. The alert message", "C. The incoming sensor reading", "D. The if statement"], "C", "The sensor reading is the data entering the program.", "Implementation details are not the input source.", "CRD > Program Purpose, Inputs, and Outputs", ["practice", "input"]),
  sa("crd-pr-12", "CRD", "hard", "short-answer", "A teammate says an API call returned incomplete data, so the app should never trust APIs again. Give a better engineering response.", "The team should validate and handle API responses with error checking, because APIs are useful but external data still needs testing and fallback behavior.", ["validate", "error checking", "fallback", "test api response"], "Good engineering adds validation rather than assuming every external service is always perfect or always useless.", "Students often swing from overtrusting APIs to rejecting them completely.", "CRD > Documentation, Libraries, and APIs", ["practice", "api", "validation"]),
  mc("crd-pr-13", "CRD", "medium", "Which situation is most likely to produce a runtime error?", ["A. Missing quotation mark in code", "B. Accessing a value from an undefined variable while the program is running", "C. Returning the wrong total", "D. Writing a confusing comment"], "B", "Using undefined data while the program executes can crash or halt the program at runtime.", "A missing quotation mark is usually a syntax error detected earlier.", "CRD > Development Process", ["practice", "runtime-error"]),
  mc("crd-pr-14", "CRD", "hard", "A student rewrites a large block of code into several named functions and adds comments describing each one. What is the biggest benefit?", ["A. The algorithm automatically becomes faster", "B. The program becomes easier to understand, test, and maintain", "C. The program no longer needs input", "D. The program becomes lossless"], "B", "Modular code and documentation mainly improve readability, maintenance, and targeted testing.", "Students may assume any refactor improves efficiency when it may instead improve clarity.", "CRD > Documentation, Libraries, and APIs", ["practice", "modularity"]),
  sa("crd-pr-15", "CRD", "medium", "short-answer", "Why is a screenshot of program output not enough to prove a program is correct?", "A screenshot shows one moment, but correctness must be supported by testing with multiple cases, including edge cases and unexpected input.", ["one case", "multiple tests", "edge cases", "unexpected input"], "Reliable testing requires more evidence than one successful example.", "Students often confuse an example run with proof of general correctness.", "CRD > Development Process", ["practice", "testing", "evidence"]),

  mc("dat-pr-1", "DAT", "medium", "How many distinct values can be represented with 6 bits?", ["A. 6", "B. 12", "C. 32", "D. 64"], "D", "Six bits represent 2^6 values, which is 64.", "Students often confuse the number of bits with the number of values.", "DAT > Binary, Bits, Bytes, and Limits", ["practice", "bits"]),
  mc("dat-pr-2", "DAT", "hard", "A sensor stores temperature in 5 unsigned bits. What is the largest exact value it can represent?", ["A. 5", "B. 16", "C. 31", "D. 32"], "C", "Unsigned 5-bit values range from 0 to 31 inclusive.", "A common mistake is to answer 32 because 2^5 = 32 possible values, but the maximum value is one less.", "DAT > Binary, Bits, Bytes, and Limits", ["practice", "overflow"]),
  sa("dat-pr-3", "DAT", "medium", "vocabulary", "What is round-off error, and why does it matter in computations?", "Round-off error is the small difference created when a value cannot be represented exactly with limited precision, and it can make repeated calculations drift from the exact value.", ["limited precision", "not exact", "small difference", "drift"], "Computers often approximate real numbers, which can affect totals or comparisons.", "Students sometimes think all decimal values store perfectly.", "DAT > Binary, Bits, Bytes, and Limits", ["practice", "round-off"]),
  mc("dat-pr-4", "DAT", "medium", "Why was Unicode created when ASCII already existed?", ["A. To make images load faster", "B. To support a much larger set of characters and symbols", "C. To replace all compression methods", "D. To eliminate binary"], "B", "ASCII is limited, while Unicode can represent many more writing systems and symbols.", "Students sometimes think Unicode is only for emoji.", "DAT > Text, Images, and Compression", ["practice", "unicode"]),
  mc("dat-pr-5", "DAT", "hard", "An image editor increases the number of bits used per pixel but keeps the number of pixels the same. What definitely increases?", ["A. The image width", "B. The number of possible colors per pixel", "C. The number of network packets required by TCP", "D. The correlation in the image"], "B", "Color depth changes how many color values each pixel can represent, not the width or height of the image.", "Resolution and color depth are different properties.", "DAT > Text, Images, and Compression", ["practice", "rgb", "pixels"]),
  mc("dat-pr-6", "DAT", "medium", "Which file type is the best match for a situation where exact reconstruction matters most?", ["A. A JPG of a photograph", "B. An MP3 music file", "C. A ZIP archive of source code", "D. A low-quality streaming preview"], "C", "Source code should usually be reconstructed exactly, so lossless compression is preferred.", "Students often choose media formats because they are familiar, but the question is about exact reconstruction.", "DAT > Text, Images, and Compression", ["practice", "lossless"]),
  sa("dat-pr-7", "DAT", "hard", "scenario", "A school dashboard compares test scores across classes, but one class has many missing entries because students were absent. Why is that important before making conclusions?", "Missing data can bias the comparison because the dataset may no longer represent the whole class fairly, so conclusions about average performance could be misleading.", ["missing data", "bias", "not representative", "misleading"], "Before interpreting a dataset, ask who or what is missing and how that changes the picture.", "Students sometimes treat missing data as harmless blank space.", "DAT > Data Analysis", ["practice", "missing-data"]),
  mc("dat-pr-8", "DAT", "hard", "A scatter plot shows a strong positive correlation between hours studied and quiz scores. Which claim is safest?", ["A. Studying more guarantees a higher score", "B. The graph proves hours studied directly causes every score difference", "C. The variables are associated, but other factors may also affect quiz scores", "D. The graph is invalid because two variables cannot be compared"], "C", "Correlation supports association, but many factors may contribute to performance.", "The trap is overstating the evidence as absolute causation.", "DAT > Data Analysis", ["practice", "correlation"]),
  mc("dat-pr-9", "DAT", "medium", "Which action is most clearly part of data cleaning?", ["A. Changing the exam weight for a category", "B. Removing duplicate rows before analysis", "C. Making the graph background prettier", "D. Encrypting the whole spreadsheet"], "B", "Removing duplicate or invalid rows is a core data-cleaning task.", "Students sometimes confuse visual design with data preparation.", "DAT > Data Analysis", ["practice", "data-cleaning"]),
  sa("dat-pr-10", "DAT", "medium", "short-answer", "Why can a larger dataset still produce biased conclusions?", "A larger dataset can still be biased if it is collected unfairly, omits important groups, or reflects past biased decisions.", ["collected unfairly", "missing groups", "historical bias", "more data not enough"], "Quantity does not automatically fix skewed sampling or biased labels.", "A common trap is believing size alone guarantees fairness.", "DAT > Data Analysis", ["practice", "bias"]),
  mc("dat-pr-11", "DAT", "medium", "A video platform chooses a lossy compression format for streaming. What is the main reason?", ["A. Lossy compression guarantees perfect quality", "B. Lossy compression can greatly reduce file size, which helps transmission and storage", "C. Lossy compression eliminates the need for packets", "D. Lossy compression only works on text"], "B", "Streaming services often trade a small quality loss for faster delivery and lower bandwidth use.", "Students may think lossy always means unusable, but it is a deliberate tradeoff.", "DAT > Text, Images, and Compression", ["practice", "lossy"]),
  mc("dat-pr-12", "DAT", "hard", "A dataset records student height in centimeters, but one chart labels the axis in inches without converting values. What is the biggest problem?", ["A. The data is encrypted", "B. The visualization may lead viewers to incorrect conclusions because the labels are misleading", "C. The dataset has too many rows", "D. The values become binary"], "B", "Mislabeling units turns a visualization into misinformation even if the underlying numbers were collected correctly.", "Students often focus only on data collection and forget that presentation can also mislead.", "DAT > Data Analysis", ["practice", "visualization"]),
  sa("dat-pr-13", "DAT", "hard", "scenario", "A machine-learning model predicts scholarship eligibility using past award records. What is one reason to audit the training data before deploying the model?", "Past records may reflect biased human decisions, so the model could learn unfair patterns and repeat them at scale.", ["biased historical data", "repeat unfair patterns", "audit training data"], "Training data shapes the model's behavior, so fairness depends on more than the code alone.", "Students often assume the model becomes neutral because math is involved.", "DAT > Data Analysis", ["practice", "ml", "bias"]),
  mc("dat-pr-14", "DAT", "medium", "If 8 bits can store 256 values, how many values can 10 bits store?", ["A. 512", "B. 1000", "C. 1024", "D. 2048"], "C", "2^10 = 1024.", "The trap is to multiply 10 by 100 or copy the nearest familiar number.", "DAT > Binary, Bits, Bytes, and Limits", ["practice", "powers-of-two"]),
  sa("dat-pr-15", "DAT", "medium", "short-answer", "Give one reason a median can be more useful than a mean when a dataset contains extreme outliers.", "The median is less affected by extreme outliers, so it can better represent a typical value when one or two values are unusually large or small.", ["less affected by outliers", "typical value", "extreme values"], "Outliers can pull the mean far from the center of most data points.", "Students often calculate the average without asking whether it is the most informative measure.", "DAT > Data Analysis", ["practice", "statistics"]),

  mc("aap-pr-1", "AAP", "medium", "In AP pseudocode, where is the first element of a list?", ["A. Index -1", "B. Index 0", "C. Index 1", "D. It depends on the color depth"], "C", "AP pseudocode uses 1-based indexing.", "Students frequently default to JavaScript or Python habits.", "AAP > Lists, Loops, and Algorithms", ["practice", "ap-pseudocode", "indexing"]),
  mc("aap-pr-2", "AAP", "medium", "Which statement about parameters and arguments is correct?", ["A. Parameters are the actual values passed in the call", "B. Arguments are placeholder names in the function definition", "C. Parameters are placeholders in the definition, and arguments are the actual values in the call", "D. They always mean exactly the same thing"], "C", "The function definition names parameters; the function call supplies arguments.", "Students often swap the two terms because both involve inputs.", "AAP > Functions and Abstraction", ["practice", "parameters", "arguments"]),
  mc("aap-pr-3", "AAP", "hard", "A loop runs from i = 0 while i < list.length. Which claim is true?", ["A. The loop skips the first element", "B. The loop visits every valid JavaScript index exactly once", "C. The loop goes one element too far", "D. The loop only works in AP pseudocode"], "B", "For a JavaScript list, valid indices run from 0 to length - 1, so the loop visits each exactly once.", "Students sometimes think length itself is a valid last index.", "AAP > Lists, Loops, and Algorithms", ["practice", "loops", "length"]),
  sa("aap-pr-4", "AAP", "medium", "short-answer", "Why does binary search require a sorted list?", "Binary search decides whether to keep the left half or right half based on order, so without sorting it cannot safely discard half the list.", ["sorted", "discard half", "order"], "The efficiency of binary search comes from using ordering information to eliminate possibilities.", "Students often remember the speed but forget the precondition.", "AAP > Lists, Loops, and Algorithms", ["practice", "binary-search"]),
  trace("aap-pr-5", "AAP", "medium", "What is printed?", "var x = 4;\nif (x % 2 === 0) {\n  x = x + 3;\n}\nconsole.log(x);", "7", "Because 4 is even, the conditional runs and adds 3, so x becomes 7.", "A common mistake is to forget the variable changes before it is printed.", "AAP > Variables, Conditionals, and Boolean Logic", ["practice", "code-trace", "conditionals"], [
    { step: "Start", variables: "x = 4", result: "Initial value" },
    { step: "Condition", variables: "4 % 2 === 0", result: "true" },
    { step: "Update", variables: "x = x + 3", result: "x becomes 7" },
    { step: "Print", variables: "x = 7", result: "console.log prints 7" },
  ]),
  mc("aap-pr-6", "AAP", "medium", "Which statement best describes procedural abstraction?", ["A. It stores colors with fewer bits", "B. It hides implementation details behind a reusable procedure interface", "C. It guarantees faster runtime", "D. It removes the need for variables"], "B", "Abstraction helps programmers use a process without repeating or re-understanding every step each time.", "Students sometimes talk only about 'making code shorter' instead of what details are hidden.", "AAP > Functions and Abstraction", ["practice", "abstraction"]),
  mc("aap-pr-7", "AAP", "hard", "Which algorithm is usually more efficient for finding whether a target appears in an unsorted list of 5,000 items?", ["A. Binary search", "B. Linear search", "C. DNS lookup", "D. Public key encryption"], "B", "Binary search requires sorted order, so on an unsorted list the correct choice is linear search.", "The trap is thinking binary search is always better no matter the data conditions.", "AAP > Lists, Loops, and Algorithms", ["practice", "search"]),
  sa("aap-pr-8", "AAP", "medium", "short-answer", "What is the difference between a function that returns a value and one that only displays a value?", "A function that returns a value sends data back to the caller so it can be reused later, while a display-only function merely shows information to the user.", ["return to caller", "display only", "reuse"], "Returning supports composition and later computation; display alone does not.", "Students often think printing and returning are interchangeable.", "AAP > Functions and Abstraction", ["practice", "return-value"]),
  trace("aap-pr-9", "AAP", "medium", "After the code runs, what is the value of count?", "var count = 0;\nvar scores = [88, 91, 74, 91];\nfor (var i = 0; i < scores.length; i++) {\n  if (scores[i] >= 90) {\n    count++;\n  }\n}", "2", "Only the two scores of 91 meet the condition, so count increases twice.", "Students sometimes count the number of iterations instead of the number of times the condition is true.", "AAP > Lists, Loops, and Algorithms", ["practice", "code-trace", "traversal"], [
    { step: "Start", variables: "count = 0", result: "Initial count" },
    { step: "88", variables: "88 >= 90", result: "false -> count stays 0" },
    { step: "91", variables: "91 >= 90", result: "true -> count becomes 1" },
    { step: "74", variables: "74 >= 90", result: "false -> count stays 1" },
    { step: "91", variables: "91 >= 90", result: "true -> count becomes 2" },
  ]),
  mc("aap-pr-10", "AAP", "hard", "A list has 1,000 items. Which statement about worst-case search comparisons is correct?", ["A. Linear search always uses exactly 10 comparisons", "B. Binary search on a sorted list may take about 10 comparisons; linear search may take up to 1,000", "C. Binary search on any list always takes 1 comparison", "D. Both methods always take the same number of comparisons"], "B", "Binary search is logarithmic on sorted data, while linear search may inspect every item.", "Students often know the vocabulary but cannot connect it to scale.", "AAP > Lists, Loops, and Algorithms", ["practice", "efficiency"]),
  sa("aap-pr-11", "AAP", "medium", "scenario", "A student writes the same three lines of code in six different places to calculate shipping. What is the best structural improvement and why?", "Move the repeated logic into one function or procedure so it can be reused and updated in one place.", ["function", "procedure", "reuse", "update one place"], "Abstraction reduces duplication and makes maintenance easier.", "A common mistake is adding comments to repeated code instead of removing the repetition.", "AAP > Functions and Abstraction", ["practice", "reuse"]),
  mc("aap-pr-12", "AAP", "medium", "Which condition is true only when score is at least 70 and absent is false?", ["A. score >= 70 OR absent === false", "B. score >= 70 AND absent === false", "C. score < 70 AND absent === false", "D. score >= 70 OR absent === true"], "B", "Both requirements must hold, so AND is needed.", "The AP trap is to ignore one of the two constraints.", "AAP > Variables, Conditionals, and Boolean Logic", ["practice", "boolean"]),
  sa("aap-pr-13", "AAP", "hard", "short-answer", "Why is an off-by-one error common when traversing a list?", "Because the programmer may start at the wrong index or stop at the wrong boundary, causing the loop to skip an element or go past the end.", ["wrong index", "wrong boundary", "skip", "past end"], "Loop boundaries are easy to misread, especially when switching between 0-based and 1-based systems.", "Students often focus on the body of the loop and ignore the header.", "AAP > Lists, Loops, and Algorithms", ["practice", "off-by-one"]),
  mc("aap-pr-14", "AAP", "medium", "A function definition has parameters length and width. A call is area(5, 8). Which values are arguments?", ["A. length and width", "B. area", "C. 5 and 8", "D. The return value"], "C", "Arguments are the actual values supplied in the call.", "This is the classic parameters-versus-arguments trap.", "AAP > Functions and Abstraction", ["practice", "arguments"]),
  trace("aap-pr-15", "AAP", "hard", "What is the final value of result?", "var result = 1;\nfor (var i = 1; i <= 3; i++) {\n  result = result * 2;\n}", "8", "The multiplication happens three times: 1 -> 2 -> 4 -> 8.", "Students sometimes think the loop runs only while i < 3 and forget that <= includes 3.", "AAP > Lists, Loops, and Algorithms", ["practice", "code-trace", "loop-boundary"], [
    { step: "Start", variables: "result = 1", result: "Initial value" },
    { step: "i = 1", variables: "result = 1 * 2", result: "result becomes 2" },
    { step: "i = 2", variables: "result = 2 * 2", result: "result becomes 4" },
    { step: "i = 3", variables: "result = 4 * 2", result: "result becomes 8" },
  ]),

  mc("csn-pr-1", "CSN", "medium", "Which protocol is primarily responsible for transferring web pages once the destination server has been located?", ["A. DNS", "B. HTTP", "C. IP address", "D. RGB"], "B", "HTTP handles the request and transfer of web resources after DNS helps locate the server.", "Students often confuse finding the server with requesting the resource.", "CSN > Packets and Reliability", ["practice", "http"]),
  mc("csn-pr-2", "CSN", "medium", "What is the main job of DNS?", ["A. Encrypt packets", "B. Break files into packets", "C. Translate domain names into IP addresses", "D. Detect logic errors"], "C", "DNS helps a device find the numeric destination for a domain name.", "A common AP trap is mixing up DNS with HTTP or IP itself.", "CSN > Networks and Addressing", ["practice", "dns"]),
  mc("csn-pr-3", "CSN", "hard", "A video call can tolerate a missing frame better than a two-second delay. Which transport protocol is usually the better fit?", ["A. TCP because waiting for retransmission is always best", "B. UDP because low latency matters more than perfect delivery", "C. DNS because names matter", "D. IP because it guarantees order"], "B", "Real-time media often prefers speed and can tolerate occasional loss.", "Students may think 'reliable' always means better for every application.", "CSN > Packets and Reliability", ["practice", "udp", "latency"]),
  sa("csn-pr-4", "CSN", "medium", "short-answer", "Why does packet switching help the Internet scale to many users at the same time?", "Packets from different messages can share network paths and be interleaved, so the network can handle many simultaneous communications more flexibly.", ["interleaved", "share paths", "many communications"], "Packet switching supports efficient sharing of network resources.", "Students often mention only speed instead of shared use of the network.", "CSN > Packets and Reliability", ["practice", "packet-switching"]),
  mc("csn-pr-5", "CSN", "hard", "Which statement about redundancy is most accurate?", ["A. Redundancy guarantees the shortest path every time", "B. Redundancy means there are extra components or routes so failures do not stop the whole system", "C. Redundancy is another name for encryption", "D. Redundancy only matters for small home networks"], "B", "Redundancy is about resilience through backup paths or components.", "The AP trap is to equate redundancy with speed rather than reliability.", "CSN > Fault Tolerance and Scale", ["practice", "redundancy"]),
  mc("csn-pr-6", "CSN", "medium", "Why is HTTPS preferred over HTTP for logging into a website?", ["A. HTTPS uses more colors per pixel", "B. HTTPS helps protect data in transit through encryption", "C. HTTPS replaces the need for passwords", "D. HTTPS turns domain names into IP addresses"], "B", "HTTPS secures web traffic in transit, reducing the risk of eavesdropping or tampering.", "Students often assign the DNS job to HTTPS or vice versa.", "CSN > Packets and Reliability", ["practice", "https"]),
  sa("csn-pr-7", "CSN", "hard", "scenario", "A school network has only one path from classrooms to the server room. What risk does this create?", "It creates a single point of failure, so if that path breaks the classrooms may lose access entirely.", ["single point of failure", "one path breaks", "lose access"], "Without redundancy, one failure can disconnect users from the service.", "Students sometimes say only 'it gets slower' instead of naming the failure risk.", "CSN > Fault Tolerance and Scale", ["practice", "fault-tolerance"]),
  mc("csn-pr-8", "CSN", "medium", "Which sequence best matches loading a webpage?", ["A. HTTP finds the domain, then DNS encrypts it", "B. DNS finds the IP, then HTTP/HTTPS requests the page content", "C. UDP assigns the IP, then DNS stores the image", "D. TCP invents the domain name"], "B", "DNS resolves the name to an IP address; then HTTP or HTTPS requests the actual resource.", "Students often reverse the roles of DNS and HTTP.", "CSN > Networks and Addressing", ["practice", "web"]),
  mc("csn-pr-9", "CSN", "hard", "Why might different packets from the same message take different routes?", ["A. Packets always travel together in one bundle", "B. Routers may choose available paths based on current network conditions", "C. DNS forces all packets onto one line", "D. Binary search rearranges them"], "B", "Packets can be routed dynamically depending on congestion, failures, or other network conditions.", "Students often picture the Internet as one fixed path.", "CSN > Packets and Reliability", ["practice", "routing"]),
  sa("csn-pr-10", "CSN", "medium", "vocabulary", "What does it mean for a network to be fault tolerant?", "A fault-tolerant network keeps functioning even when some components or connections fail.", ["keeps functioning", "component fails", "connection fails"], "Fault tolerance means the system survives partial failure.", "A common mistake is defining it as never failing at all.", "CSN > Fault Tolerance and Scale", ["practice", "fault-tolerant"]),
  mc("csn-pr-11", "CSN", "medium", "Which protocol would you mention first if asked how devices on the Internet get unique numeric addresses?", ["A. IP", "B. HTTP", "C. RGB", "D. JPEG"], "A", "IP is the protocol layer associated with addressing devices using IP addresses.", "Students sometimes choose DNS because it is involved in naming, but the numeric address is part of IP.", "CSN > Networks and Addressing", ["practice", "ip"]),
  mc("csn-pr-12", "CSN", "hard", "A distributed computing system divides a job across many machines. What is one likely advantage?", ["A. It removes the need for protocols", "B. It can improve speed or scale by sharing work across multiple devices", "C. It guarantees zero errors", "D. It makes lists start at index 1"], "B", "Distributed systems can process more work or serve more users by using many devices.", "Students may assume distributed always means simpler, when it usually adds coordination complexity.", "CSN > Fault Tolerance and Scale", ["practice", "distributed-computing"]),
  sa("csn-pr-13", "CSN", "medium", "short-answer", "Why can HTTPS help protect users on public Wi-Fi?", "HTTPS encrypts data in transit, making it much harder for others on the same network to read intercepted traffic.", ["encrypts", "data in transit", "harder to intercept"], "Public networks increase exposure, so transport security matters.", "Students sometimes think HTTPS protects against every cyber risk, not specifically data in transit.", "CSN > Packets and Reliability", ["practice", "https", "security"]),
  mc("csn-pr-14", "CSN", "hard", "Which statement best captures the difference between an IP address and a domain name?", ["A. An IP address is a human-friendly alias, and a domain name is the numeric routing value", "B. They are exactly the same thing", "C. A domain name is human-friendly, while the IP address is the numeric network identifier", "D. Only routers use domain names"], "C", "Domain names help people remember addresses; IP addresses are used for routing and addressing on the network.", "Students often swap the human-friendly and numeric roles.", "CSN > Networks and Addressing", ["practice", "domain-name"]),
  mc("csn-pr-15", "CSN", "medium", "When reliability matters more than delay, which transport protocol is usually preferred?", ["A. UDP", "B. TCP", "C. DNS", "D. ASCII"], "B", "TCP emphasizes reliable, ordered delivery with acknowledgments and retransmissions.", "The trap is assuming the protocol used in games is also best for file transfer.", "CSN > Packets and Reliability", ["practice", "tcp"]),

  mc("ioc-pr-1", "IOC", "medium", "Which example is strongest evidence of phishing?", ["A. A broken keyboard", "B. An email that impersonates a trusted source and asks for login information on a fake site", "C. A computer running slowly after a large download", "D. A student forgetting a password"], "B", "Phishing relies on deception and impersonation to steal data.", "Students often label any cyber problem as malware.", "IOC > Privacy and Security", ["practice", "phishing"]),
  mc("ioc-pr-2", "IOC", "medium", "Which statement about personally identifiable information is most accurate?", ["A. PII only includes credit card numbers", "B. PII is any information that can reasonably identify a specific person", "C. PII never appears in school data", "D. PII is always public"], "B", "PII includes many data types that can identify a person directly or in combination.", "Students often define PII too narrowly.", "IOC > Privacy and Security", ["practice", "pii"]),
  sa("ioc-pr-3", "IOC", "hard", "short-answer", "Why is it incorrect to say public key encryption works because the private key is shared with everyone?", "The private key is not shared. The public key is shared widely, and only the private key holder can decrypt messages encrypted with the public key.", ["private key not shared", "public key shared", "decrypt"], "The secrecy of the private key is the foundation of the system.", "This is one of the most common AP CSP security mix-ups.", "IOC > Encryption", ["practice", "public-key"]),
  mc("ioc-pr-4", "IOC", "hard", "Which situation best shows multi-factor authentication?", ["A. A password and a security question", "B. Two different passwords", "C. A password and a one-time code from a phone app", "D. A username and password"], "C", "A password is something you know; the phone code is something you have.", "Two pieces of knowledge are not two factors.", "IOC > Privacy and Security", ["practice", "mfa"]),
  mc("ioc-pr-5", "IOC", "medium", "What is a likely risk of keylogging malware?", ["A. It increases Wi-Fi speed", "B. It silently records typed information such as passwords", "C. It compresses files losslessly", "D. It translates domain names"], "B", "Keyloggers capture keyboard input, which can expose credentials or personal messages.", "Students sometimes choose phishing because both can steal passwords, but the mechanism here is malware.", "IOC > Privacy and Security", ["practice", "keylogging"]),
  sa("ioc-pr-6", "IOC", "medium", "scenario", "A facial recognition system performs worse on some demographic groups than others. What is one likely cause?", "The system may have been trained or tested on unbalanced data, so it learned patterns that work less well for underrepresented groups.", ["unbalanced data", "underrepresented", "biased training"], "Bias can appear when the data used to train or evaluate the system is not representative.", "Students often think more code alone fixes fairness problems.", "IOC > Ownership, Ethics, and Impact", ["practice", "bias"]),
  mc("ioc-pr-7", "IOC", "medium", "Which statement about open-source software is correct?", ["A. Open source means there are never license requirements", "B. Open source means the source code is available under terms that allow use, inspection, and modification", "C. Open source always costs money", "D. Open source cannot be used in schools"], "B", "Open source is about code availability and licensing, not necessarily cost.", "A common trap is assuming open source means public domain.", "IOC > Ownership, Ethics, and Impact", ["practice", "open-source"]),
  mc("ioc-pr-8", "IOC", "medium", "A creator releases an image under a Creative Commons BY license. What must a student generally do to reuse it properly?", ["A. Delete the creator's name", "B. Give attribution to the creator", "C. Convert it to binary first", "D. Encrypt it"], "B", "CC BY requires attribution.", "Students sometimes think 'free online' means 'no credit needed.'", "IOC > Ownership, Ethics, and Impact", ["practice", "creative-commons"]),
  sa("ioc-pr-9", "IOC", "hard", "short-answer", "Give one specific benefit and one specific harm of collecting location data from student devices for school safety.", "A benefit is faster response during emergencies. A harm is reduced privacy or possible misuse of sensitive movement data.", ["benefit", "emergency", "privacy", "misuse", "location"], "Strong AP answers identify stakeholders and concrete consequences.", "Students often answer too generally without naming how the data helps or harms.", "IOC > Ownership, Ethics, and Impact", ["practice", "privacy", "innovation"]),
  mc("ioc-pr-10", "IOC", "hard", "Which claim about cybersecurity is most accurate?", ["A. One security tool completely eliminates risk", "B. Security involves layers and tradeoffs because no system is perfectly secure", "C. Encryption makes phishing impossible", "D. Strong passwords are useless if a site uses HTTPS"], "B", "Security is a layered practice with tradeoffs; no single step removes all risk.", "Students often overstate one defense as a complete solution.", "IOC > Privacy and Security", ["practice", "cybersecurity"]),
  mc("ioc-pr-11", "IOC", "medium", "Why is symmetric encryption harder to use securely between strangers on the Internet?", ["A. It uses too many colors", "B. Both parties need the same secret key, and securely sharing that key is difficult", "C. It never works for large files", "D. It requires DNS"], "B", "The key distribution problem is the major challenge for symmetric encryption over open networks.", "A common trap is to say symmetric encryption is weak simply because it uses one key.", "IOC > Encryption", ["practice", "symmetric-key"]),
  sa("ioc-pr-12", "IOC", "medium", "vocabulary", "What is malware?", "Malware is malicious software designed to damage systems, steal data, spy on users, or otherwise act against the user's interests.", ["malicious software", "steal data", "damage", "spy"], "Malware is a broad category that includes many kinds of harmful software.", "Students often define malware as only viruses.", "IOC > Privacy and Security", ["practice", "malware"]),
  mc("ioc-pr-13", "IOC", "hard", "Which example best illustrates that more data does not automatically remove bias?", ["A. A model trained on a much larger dataset collected from the same biased source still gives unfair results", "B. A model runs on a faster computer", "C. A spreadsheet contains more rows than before", "D. A router has more cables"], "A", "If the source remains biased, scaling up the same bias can still produce unfair results.", "The trap is confusing quantity with representativeness.", "IOC > Ownership, Ethics, and Impact", ["practice", "bias", "data"]),
  mc("ioc-pr-14", "IOC", "medium", "Which action best protects an account even if a password is stolen?", ["A. Making the username longer", "B. Adding MFA", "C. Using more RGB values", "D. Turning off HTTPS"], "B", "MFA adds another barrier even when the password alone is compromised.", "Students sometimes forget the scenario is 'even if the password is stolen.'", "IOC > Privacy and Security", ["practice", "mfa"]),
  sa("ioc-pr-15", "IOC", "hard", "scenario", "A company says its hiring algorithm is fair because it never directly uses race or gender. Why is that claim incomplete?", "The model can still learn proxy patterns from other variables or from biased historical outcomes, so fairness requires auditing results, not just omitting a few fields.", ["proxy variables", "biased history", "audit results", "not enough to remove fields"], "Bias can emerge indirectly through correlated data and decision history.", "Students often think deleting one sensitive column solves the entire fairness problem.", "IOC > Ownership, Ethics, and Impact", ["practice", "fairness", "bias"]),
];

const codeTraceQuestions = [
  trace("trace-1", "AAP", "easy", "What is printed?", "var score = 10;\nscore = score + 5;\nconsole.log(score);", "15", "The variable starts at 10 and then increases by 5.", "Students sometimes print the starting value instead of the updated one.", "AAP > Variables, Conditionals, and Boolean Logic", ["code-trace", "variables"], [
    { step: "Start", variables: "score = 10", result: "Initial value" },
    { step: "Update", variables: "score = score + 5", result: "score becomes 15" },
    { step: "Print", variables: "score = 15", result: "Output is 15" },
  ]),
  trace("trace-2", "AAP", "medium", "What does the program display?", "var total = 3;\nfor (var i = 0; i < 2; i++) {\n  total = total + 4;\n}\nconsole.log(total);", "11", "The loop adds 4 twice, taking total from 3 to 7 to 11.", "A common mistake is to add 4 only once.", "AAP > Lists, Loops, and Algorithms", ["code-trace", "loops"], [
    { step: "Start", variables: "total = 3", result: "Initial total" },
    { step: "i = 0", variables: "total = total + 4", result: "total becomes 7" },
    { step: "i = 1", variables: "total = total + 4", result: "total becomes 11" },
  ]),
  trace("trace-3", "AAP", "medium", "What is printed?", "var list = [2, 4, 6];\nconsole.log(list[1]);", "4", "JavaScript list indices start at 0, so index 1 refers to the second element.", "Students often answer 2 because they treat the list as 1-based.", "AAP > Lists, Loops, and Algorithms", ["code-trace", "indexing"], [
    { step: "List", variables: "list = [2, 4, 6]", result: "Indices are 0, 1, 2" },
    { step: "Access", variables: "list[1]", result: "Second element is 4" },
  ], { apIndexWarning: "App Lab JavaScript lists start at index 0." }),
  trace("trace-4", "AAP", "medium", "What does the function call return?", "function double(n) {\n  return n * 2;\n}\nvar answer = double(7);", "14", "The argument 7 is bound to n, and the function returns 14.", "Students sometimes return the parameter name instead of the computed value.", "AAP > Functions and Abstraction", ["code-trace", "functions"], [
    { step: "Call", variables: "n = 7", result: "Parameter receives 7" },
    { step: "Return", variables: "n * 2", result: "Function returns 14" },
  ]),
  trace("trace-5", "AAP", "hard", "What is the value of sum after the loop?", "var sum = 0;\nvar nums = [1, 2, 3, 4];\nfor (var i = 1; i < nums.length; i++) {\n  sum = sum + nums[i];\n}", "9", "The loop starts at index 1, so it adds 2 + 3 + 4 and skips the first element.", "Students often add all four numbers and forget that the loop starts at 1.", "AAP > Lists, Loops, and Algorithms", ["code-trace", "traversal"], [
    { step: "Start", variables: "sum = 0", result: "Initial sum" },
    { step: "i = 1", variables: "nums[1] = 2", result: "sum becomes 2" },
    { step: "i = 2", variables: "nums[2] = 3", result: "sum becomes 5" },
    { step: "i = 3", variables: "nums[3] = 4", result: "sum becomes 9" },
  ]),
  trace("trace-6", "AAP", "medium", "What is displayed?", "var word = \"AP\";\nif (word.length > 3) {\n  console.log(\"long\");\n} else {\n  console.log(\"short\");\n}", "short", "The string AP has length 2, so the else branch runs.", "Students sometimes think the letters A and P count as separate words instead of two characters.", "AAP > Variables, Conditionals, and Boolean Logic", ["code-trace", "conditionals"], [
    { step: "Check length", variables: "word.length = 2", result: "2 > 3 is false" },
    { step: "Else branch", variables: "condition false", result: "Output is short" },
  ]),
  trace("trace-7", "AAP", "medium", "AP pseudocode warning: what is returned?", "PROCEDURE mystery(list)\n{\n  RETURN list[2]\n}\n", "the second element of the list", "In AP pseudocode, list indices begin at 1, so list[2] refers to the second element.", "Students often apply JavaScript indexing and say the third element.", "AAP > Lists, Loops, and Algorithms", ["code-trace", "ap-pseudocode"], [
    { step: "AP indexing", variables: "first element = list[1]", result: "list[2] is the second element" },
  ], { apIndexWarning: "AP pseudocode lists start at index 1." }),
  trace("trace-8", "AAP", "hard", "What is printed?", "var x = 1;\nvar y = 3;\nwhile (x < y) {\n  x++;\n  y--;\n}\nconsole.log(x + \",\" + y);", "2,2", "After one loop iteration x becomes 2 and y becomes 2, so the condition x < y becomes false.", "Students often run the loop twice without rechecking the condition after the updates.", "AAP > Lists, Loops, and Algorithms", ["code-trace", "while-loop"], [
    { step: "Start", variables: "x = 1, y = 3", result: "1 < 3 is true" },
    { step: "Loop body", variables: "x becomes 2, y becomes 2", result: "Values update once" },
    { step: "Recheck", variables: "2 < 2", result: "false -> stop and print 2,2" },
  ]),
  trace("trace-9", "CRD", "medium", "What does the console show?", "function announce(name) {\n  console.log(\"Ready, \" + name);\n}\nannounce(\"Mia\");", "Ready, Mia", "The function prints the string with the argument substituted for the parameter.", "Students sometimes answer just Mia and ignore the rest of the output string.", "CRD > Documentation, Libraries, and APIs", ["code-trace", "parameters"], [
    { step: "Call", variables: "name = Mia", result: "Parameter gets the argument" },
    { step: "Print", variables: "\"Ready, \" + name", result: "Output is Ready, Mia" },
  ]),
  trace("trace-10", "AAP", "hard", "What is the final value of found?", "var found = false;\nvar nums = [5, 8, 13];\nfor (var i = 0; i < nums.length; i++) {\n  if (nums[i] === 8) {\n    found = true;\n  }\n}", "true", "The loop checks each element and sets found to true when it reaches the value 8.", "Students sometimes think found resets to false later even though there is no code that changes it back.", "AAP > Lists, Loops, and Algorithms", ["code-trace", "search"], [
    { step: "Start", variables: "found = false", result: "Initial flag" },
    { step: "i = 0", variables: "nums[0] = 5", result: "5 !== 8 -> found stays false" },
    { step: "i = 1", variables: "nums[1] = 8", result: "8 === 8 -> found becomes true" },
    { step: "i = 2", variables: "nums[2] = 13", result: "found stays true" },
  ]),
];

const mixedQuestions = [
  mc("mixed-1", "DAT", "hard", "A student claims a graph proves that using a study app causes higher AP scores because users of the app scored higher on average. Which response is best?", ["A. The claim is proven because the graph uses averages", "B. The graph may show correlation, but other factors such as prior preparation could explain the difference", "C. The graph is invalid because apps cannot influence learning", "D. The claim is true only if the data was compressed"], "B", "An observed association does not prove causation without stronger evidence and control of confounding variables.", "The trap is overclaiming from a visual pattern.", "DAT > Data Analysis", ["mixed-review", "correlation"]),
  mc("mixed-2", "AAP", "hard", "A programmer chooses binary search to find a value in a list that changes order every time new data is added. What is the main issue?", ["A. Binary search is too slow", "B. Binary search requires the list to be sorted before searching", "C. Binary search only works with numbers", "D. Binary search cannot return a Boolean"], "B", "If the list is not maintained in sorted order, binary search may fail.", "Students often remember the efficiency but forget the precondition.", "AAP > Lists, Loops, and Algorithms", ["mixed-review", "binary-search"]),
  mc("mixed-3", "CSN", "hard", "Which pair correctly matches a problem with the protocol that primarily solves it?", ["A. DNS -> encrypting web traffic", "B. HTTP -> translating names into addresses", "C. TCP -> reliable ordered packet delivery", "D. IP -> displaying webpage layout"], "C", "TCP focuses on reliable ordered delivery. The other pairs mismatch the protocol and the problem.", "The AP exam loves protocol mix-ups among DNS, HTTP, TCP, UDP, and IP.", "CSN > Packets and Reliability", ["mixed-review", "protocols"]),
  mc("mixed-4", "IOC", "hard", "Which statement about fairness in machine learning is most defensible?", ["A. Using more data always removes bias", "B. If an algorithm does not use race directly, it cannot be biased", "C. Training data, objective choices, and proxy variables can all affect fairness", "D. Bias only exists when programmers intend it"], "C", "Fairness depends on the whole system, including data collection, labels, proxies, and evaluation.", "Students often reduce fairness to one field or one intention.", "IOC > Ownership, Ethics, and Impact", ["mixed-review", "fairness"]),
  mc("mixed-5", "CRD", "medium", "Which statement best distinguishes a syntax error from a logic error?", ["A. Syntax errors always happen on the Internet", "B. Logic errors keep code from being parsed at all", "C. Syntax errors break the program structure; logic errors let the code run but produce the wrong result", "D. They are identical terms"], "C", "Syntax errors violate the language rules; logic errors violate the intended algorithm.", "The trap is grouping all bugs into one type.", "CRD > Development Process", ["mixed-review", "debugging"]),
  mc("mixed-6", "DAT", "hard", "A student compresses a song file and says, 'Because the file is smaller, the audio must still be exact.' What should you check first?", ["A. Whether the format uses lossy or lossless compression", "B. Whether the file uses HTTPS", "C. Whether the file is in a list", "D. Whether the user typed the filename correctly"], "A", "Smaller size alone does not tell you whether the original can be reconstructed exactly.", "The AP trap is to treat compression as one single technique.", "DAT > Text, Images, and Compression", ["mixed-review", "compression"]),
  mc("mixed-7", "CSN", "medium", "A network has more than one path between any two important devices. What idea does this most directly support?", ["A. Copyright", "B. Redundancy for fault tolerance", "C. Unicode", "D. Parameters"], "B", "Extra paths provide resilience when one connection fails.", "Students often answer 'speed' because the extra path sounds faster.", "CSN > Fault Tolerance and Scale", ["mixed-review", "redundancy"]),
  mc("mixed-8", "IOC", "medium", "Which pair correctly matches the key behavior with the type of encryption?", ["A. Public key -> the private key is shared with everyone", "B. Symmetric key -> the same secret is used for encrypting and decrypting", "C. Public key -> both keys are public", "D. Symmetric key -> no key exchange challenge exists"], "B", "Symmetric systems use the same secret key on both ends.", "Students frequently swap the roles of public and private keys.", "IOC > Encryption", ["mixed-review", "encryption"]),
  mc("mixed-9", "AAP", "hard", "A list traversal in JavaScript starts at index 1 instead of index 0. What is the most likely consequence?", ["A. The last element becomes encrypted", "B. The first element is skipped", "C. The list automatically sorts itself", "D. The loop becomes binary search"], "B", "Because JavaScript is 0-based, starting at 1 skips the first item.", "The indexing trap appears constantly across AP questions.", "AAP > Lists, Loops, and Algorithms", ["mixed-review", "indexing"]),
  mc("mixed-10", "CRD", "medium", "A student uses an external image API and assumes the app no longer needs testing because the image feature was 'already built by experts.' Which response is best?", ["A. Reuse removes the need for all validation", "B. The app still needs testing because integration, edge cases, and unexpected API responses can create bugs", "C. APIs only work during school hours", "D. Comments are enough to replace testing"], "B", "Reused components still need integration testing and error handling in the context of the app that uses them.", "Students often overtrust prebuilt components.", "CRD > Documentation, Libraries, and APIs", ["mixed-review", "api", "testing"]),
];

const questions = [...relayQuestions, ...extraQuestions, ...codeTraceQuestions, ...mixedQuestions];

const relayRounds = [
  {
    id: "round-1",
    title: "Round 1",
    category: "CRD",
    categoryLabel: categoryLabels.CRD,
    subtitle: "Program design, functions, purpose, input/output, libraries",
    rulesReminder: "Pick a runner, discuss quietly, and be ready to explain why.",
    questionIds: ["relay-crd-1", "relay-crd-2", "relay-crd-3", "relay-crd-4"],
  },
  {
    id: "round-2",
    title: "Round 2",
    category: "DAT",
    categoryLabel: categoryLabels.DAT,
    subtitle: "Binary, compression, data cleaning, and drawing conclusions from data",
    rulesReminder: "Watch for AP wording traps about correlation, causation, and representation.",
    questionIds: ["relay-dat-1", "relay-dat-2", "relay-dat-3", "relay-dat-4"],
  },
  {
    id: "round-3",
    title: "Round 3",
    category: "AAP",
    categoryLabel: categoryLabels.AAP,
    subtitle: "Lists, iteration, abstraction, searching, and code tracing",
    rulesReminder: "Remember: AP pseudocode starts lists at 1, App Lab JavaScript starts lists at 0.",
    questionIds: ["relay-aap-1", "relay-aap-2", "relay-aap-3", "relay-aap-4"],
  },
  {
    id: "round-4",
    title: "Round 4",
    category: "CSN",
    categoryLabel: categoryLabels.CSN,
    subtitle: "Protocols, packets, DNS, routing, and fault tolerance",
    rulesReminder: "Separate the jobs of DNS, IP, TCP, UDP, and HTTP before answering.",
    questionIds: ["relay-csn-1", "relay-csn-2", "relay-csn-3", "relay-csn-4"],
  },
  {
    id: "round-5",
    title: "Round 5",
    category: "IOC",
    categoryLabel: categoryLabels.IOC,
    subtitle: "Privacy, security, bias, and impacts of computing innovations",
    rulesReminder: "Strong answers name a concrete stakeholder, benefit, harm, or tradeoff.",
    questionIds: ["relay-ioc-1", "relay-ioc-2", "relay-ioc-3", "relay-ioc-4"],
  },
  {
    id: "lightning",
    title: "Lightning Round",
    category: "MIXED",
    categoryLabel: "Mixed Review",
    subtitle: "First buzz wins. Correct = +2. Wrong = -1.",
    rulesReminder: "No conferring. Fast pace. Five quick questions.",
    questionIds: ["lightning-1", "lightning-2", "lightning-3", "lightning-4", "lightning-5"],
  },
];

const lightningQuestions = [
  { id: "lightning-1", prompt: "How many unique values can be represented with 8 bits?", correctAnswer: "256", explanation: "2^8 = 256." },
  { id: "lightning-2", prompt: "What protocol translates a domain name like google.com into an IP address?", correctAnswer: "DNS", explanation: "DNS maps domain names to IP addresses." },
  { id: "lightning-3", prompt: "True or False: Lossless compression permanently removes data to make files smaller.", correctAnswer: "False", explanation: "Lossless compression preserves the original data exactly." },
  { id: "lightning-4", prompt: "In AP pseudocode, what index does the first element of a list have? What about in App Lab JavaScript?", correctAnswer: "AP pseudocode starts at 1. App Lab JavaScript starts at 0.", explanation: "This is one of the most common AP CSP indexing traps." },
  { id: "lightning-5", prompt: "A program produces the wrong answer even though it runs without crashing. What type of error is this?", correctAnswer: "Logic error", explanation: "Logic errors let the program run, but the algorithm is wrong." },
];

async function writeJson(name, value) {
  await fs.writeFile(path.join(dataDir, name), `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

async function main() {
  await fs.mkdir(dataDir, { recursive: true });
  await writeJson("topics.json", topics);
  await writeJson("studyGuide.json", studyGuide);
  await writeJson("flashcards.json", flashcards);
  await writeJson("questions.json", questions);
  await writeJson("relayRounds.json", { rounds: relayRounds, lightningQuestions });
  console.log(`Wrote AP CSP data files to ${dataDir}`);
  console.log(`Question count: ${questions.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

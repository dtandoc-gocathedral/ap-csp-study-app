import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

import {
  createSlideContext,
  ensureArtifactToolWorkspace,
  importArtifactTool,
} from "/Users/dtandoc/.codex/plugins/cache/openai-primary-runtime/presentations/26.430.10722/skills/presentations/scripts/artifact_tool_utils.mjs";

const ROOT = "/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap";
const BUILD_DIR = path.join(ROOT, "relay-race-build", "manual-20260507");
const PREVIEW_DIR = path.join(BUILD_DIR, "preview");
const OUTPUT_DIR = path.join(BUILD_DIR, "output");
const OUTPUT_PPTX = path.join(ROOT, "CSP Relay Race Game Display.pptx");
const MANIFEST_PATH = path.join(BUILD_DIR, "deck-manifest.json");
const CONTACT_SHEET = path.join(PREVIEW_DIR, "contact-sheet.png");
const SOURCE_HTML = "/Users/dtandoc/Library/Application Support/Claude/local-agent-mode-sessions/cd146643-e255-4184-9335-7cc68e205b61/a79ae4b5-3a04-447d-9bbf-fe0ebacdb7a2/local_882c8d9b-0710-4a10-8306-48e3144aec20/outputs/csp_relay_race.html";
const PYTHON = "/Users/dtandoc/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3";
const CONTACT_SHEET_SCRIPT = "/Users/dtandoc/.codex/plugins/cache/openai-primary-runtime/presentations/26.430.10722/skills/presentations/scripts/make_contact_sheet.py";

const SLIDE_SIZE = { width: 1280, height: 720 };
const W = SLIDE_SIZE.width;
const H = SLIDE_SIZE.height;

const COLORS = {
  gold: "#FFD700",
  black: "#1A1A1A",
  charcoal: "#333333",
  white: "#FFFFFF",
  cream: "#FFF8E7",
  ink: "#111827",
  softGray: "#F4F4F4",
  midGray: "#E5E7EB",
  greenBg: "#DCFCE7",
  greenText: "#166534",
  blueBg: "#DBEAFE",
  blueText: "#1E40AF",
  yellowBg: "#FEF3C7",
  yellowText: "#78350F",
  pinkBg: "#FCE7F3",
  pinkText: "#831843",
  purpleBg: "#EDE9FE",
  purpleText: "#4C1D95",
};

const ROUND_META = [
  {
    id: "CRD",
    title: "Creative Development",
    longTitle: "Round 1 - Creative Development",
    subtitle: "Program design, functions, purpose, input/output, libraries",
    tag: "CRD - 10-13% of Exam",
    hint: "Use the CRD section of the study guide for inputs, outputs, APIs, and debugging.",
    pillBg: COLORS.blueBg,
    pillText: COLORS.blueText,
  },
  {
    id: "DAT",
    title: "Data & Analysis",
    longTitle: "Round 2 - Data & Analysis",
    subtitle: "Binary, data representation, compression, and drawing conclusions from data",
    tag: "DAT - 17-22% of Exam",
    hint: "Check binary rules, compression types, and data-analysis vocabulary.",
    pillBg: COLORS.greenBg,
    pillText: COLORS.greenText,
  },
  {
    id: "AAP",
    title: "Algorithms & Programming",
    longTitle: "Round 3 - Algorithms & Programming",
    subtitle: "Lists, loops, conditionals, search, abstraction, parameters, return values",
    tag: "AAP - 30-35% of Exam",
    hint: "This is the biggest AP CSP category. Trace carefully and watch your indexing.",
    pillBg: COLORS.yellowBg,
    pillText: COLORS.yellowText,
  },
  {
    id: "CSN",
    title: "Computer Systems & Networks",
    longTitle: "Round 4 - Computer Systems & Networks",
    subtitle: "Protocols, packets, DNS, routing, fault tolerance, and cybersecurity basics",
    tag: "CSN - 11-15% of Exam",
    hint: "Look for the protocol table and network vocabulary in the study guide.",
    pillBg: COLORS.pinkBg,
    pillText: COLORS.pinkText,
  },
  {
    id: "IOC",
    title: "Impact of Computing",
    longTitle: "Round 5 - Impact of Computing",
    subtitle: "Privacy, security, innovation, bias, and beneficial or harmful effects",
    tag: "IOC - 21-26% of Exam",
    hint: "Give specific, reasoned examples. IOC answers are strongest when they explain why.",
    pillBg: COLORS.purpleBg,
    pillText: COLORS.purpleText,
  },
];

function decodeEntities(value) {
  return String(value)
    .replaceAll("&nbsp;", " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&rsquo;", "'")
    .replaceAll("&ldquo;", '"')
    .replaceAll("&rdquo;", '"')
    .replaceAll("&mdash;", "-")
    .replaceAll("&ndash;", "-");
}

function normalizeInlineHtml(value) {
  return decodeEntities(
    String(value)
      .replace(/<sup>(.*?)<\/sup>/gis, "^$1")
      .replace(/<sub>(.*?)<\/sub>/gis, "$1")
      .replace(/<br\s*\/?>/gis, "\n")
      .replace(/<\/p>/gis, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

function normalizeCode(value) {
  return decodeEntities(String(value))
    .replace(/\r/g, "")
    .replace(/\t/g, "  ")
    .trim();
}

function extractDivBlocks(html, className) {
  const needle = `class="${className}"`;
  const blocks = [];
  let idx = 0;

  while ((idx = html.indexOf(needle, idx)) !== -1) {
    const start = html.lastIndexOf("<div", idx);
    let depth = 0;
    let end = start;

    for (let cursor = start; cursor < html.length; cursor += 1) {
      if (html.startsWith("<div", cursor)) depth += 1;
      if (html.startsWith("</div>", cursor)) {
        depth -= 1;
        if (depth === 0) {
          end = cursor + 6;
          break;
        }
      }
    }

    blocks.push(html.slice(start, end));
    idx = end;
  }

  return blocks;
}

function matchOne(block, regex, fallback = "") {
  const match = block.match(regex);
  return match ? match[1] : fallback;
}

function parseQuestions(html) {
  const blocks = extractDivBlocks(html, "question-block");
  return blocks.map((block, index) => {
    const number = Number.parseInt(matchOne(block, /<div class="q-num">(\d+)<\/div>/i), 10);
    const type = normalizeInlineHtml(matchOne(block, /<span class="q-type">([\s\S]*?)<\/span>/i));
    const questionText = normalizeInlineHtml(matchOne(block, /<div class="question-text">([\s\S]*?)<\/div>/i));
    const code = normalizeCode(matchOne(block, /<div class="code-block">([\s\S]*?)<\/div>/i));
    const answer = normalizeInlineHtml(matchOne(block, /<div class="answer-line">([\s\S]*?)<\/div>\s*$/i));
    const choicesBlock = matchOne(block, /<ul class="choices">([\s\S]*?)<\/ul>/i);
    const choices = [...choicesBlock.matchAll(/<li>([\s\S]*?)<\/li>/gi)].map((match, choiceIndex) => {
      const label = String.fromCharCode(65 + choiceIndex);
      return `${label}. ${normalizeInlineHtml(match[1])}`;
    });
    const extraPrompts = [...block.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((match) => normalizeInlineHtml(match[1]))
      .filter(Boolean);

    return {
      number,
      type,
      roundIndex: Math.floor(index / 4),
      questionText,
      code,
      choices,
      extraPrompts,
      answer,
    };
  });
}

function parseLightning(html) {
  return extractDivBlocks(html, "lightning-q").map((block) => ({
    id: normalizeInlineHtml(matchOne(block, /<div class="lq-num">([\s\S]*?)<\/div>/i)),
    question: normalizeInlineHtml(matchOne(block, /<div class="lq-text">([\s\S]*?)<\/div>/i)),
    answer: normalizeInlineHtml(matchOne(block, /<div class="lq-ans">([\s\S]*?)<\/div>/i)),
  }));
}

function compactText(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function dynamicSize(text, large, medium, small) {
  const len = compactText(text).length;
  if (len > 520) return small;
  if (len > 300) return medium;
  return large;
}

function createInsets(left = 16, right = 16, top = 12, bottom = 12) {
  return { left, right, top, bottom };
}

function addCanvas(slide, ctx, fill) {
  return ctx.addShape(slide, { left: 0, top: 0, width: W, height: H, fill });
}

function addRoundedRect(slide, ctx, options) {
  const shape = ctx.addShape(slide, options);
  shape.borderRadius = options.borderRadius ?? 18;
  return shape;
}

function addTextBox(slide, ctx, options) {
  const shape = ctx.addText(slide, options);
  if (options.borderRadius) shape.borderRadius = options.borderRadius;
  return shape;
}

function addPill(slide, ctx, { text, left, top, bg, color, width }) {
  const pill = addTextBox(slide, ctx, {
    left,
    top,
    width,
    height: 32,
    text,
    fontSize: 14,
    bold: true,
    color,
    align: "center",
    valign: "middle",
    fill: bg,
    line: { fill: bg, width: 1, style: "solid" },
    insets: createInsets(10, 10, 8, 8),
    borderRadius: 16,
  });
  pill.text.wrap = false;
  return pill;
}

function addButton(slide, ctx, { name, label, left, top, width, fill, color, lineFill = fill }) {
  const button = addTextBox(slide, ctx, {
    name,
    left,
    top,
    width,
    height: 40,
    text: label,
    fontSize: 15,
    bold: true,
    color,
    align: "center",
    valign: "middle",
    fill,
    line: { fill: lineFill, width: 1.5, style: "solid" },
    insets: createInsets(10, 10, 10, 10),
    borderRadius: 20,
  });
  button.text.wrap = false;
  return button;
}

function addHeader(slide, ctx, roundMeta, eyebrow, title, subtitle, answerMode = false) {
  addRoundedRect(slide, ctx, {
    left: 0,
    top: 0,
    width: W,
    height: 112,
    fill: COLORS.gold,
    line: { fill: COLORS.gold, width: 0, style: "solid" },
    borderRadius: 0,
  });

  addTextBox(slide, ctx, {
    left: 54,
    top: 16,
    width: 360,
    height: 24,
    text: eyebrow,
    fontSize: 15,
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  addTextBox(slide, ctx, {
    left: 54,
    top: 40,
    width: 760,
    height: 44,
    text: title,
    fontSize: 34,
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  addTextBox(slide, ctx, {
    left: 54,
    top: 82,
    width: 760,
    height: 20,
    text: subtitle,
    fontSize: 14,
    color: COLORS.charcoal,
    insets: createInsets(0, 0, 0, 0),
  });

  addPill(slide, ctx, {
    text: roundMeta.tag,
    left: 930,
    top: 26,
    width: 250,
    bg: roundMeta.pillBg,
    color: roundMeta.pillText,
  });

  addPill(slide, ctx, {
    text: answerMode ? "ANSWER REVEAL" : "PLAYER VIEW",
    left: 1010,
    top: 66,
    width: 170,
    bg: answerMode ? COLORS.greenBg : COLORS.black,
    color: answerMode ? COLORS.greenText : COLORS.gold,
  });
}

function addFooterNote(slide, ctx, text) {
  addTextBox(slide, ctx, {
    left: 56,
    top: 680,
    width: 760,
    height: 18,
    text,
    fontSize: 12,
    color: "#D1D5DB",
    insets: createInsets(0, 0, 0, 0),
  });
}

function addQuestionNumber(slide, ctx, number) {
  addRoundedRect(slide, ctx, {
    left: 66,
    top: 150,
    width: 72,
    height: 72,
    fill: COLORS.black,
    line: { fill: COLORS.black, width: 0, style: "solid" },
    borderRadius: 36,
  });

  addTextBox(slide, ctx, {
    left: 66,
    top: 164,
    width: 72,
    height: 40,
    text: String(number),
    fontSize: 30,
    bold: true,
    color: COLORS.gold,
    face: ctx.fonts.title,
    align: "center",
    insets: createInsets(0, 0, 0, 0),
  });
}

function addContentCard(slide, ctx) {
  return addRoundedRect(slide, ctx, {
    left: 48,
    top: 132,
    width: 1184,
    height: 520,
    fill: COLORS.white,
    line: { fill: COLORS.black, width: 2, style: "solid" },
    borderRadius: 22,
  });
}

function addPromptBox(slide, ctx, text, y, height) {
  const fontSize = dynamicSize(text, 26, 23, 20);
  return addTextBox(slide, ctx, {
    left: 160,
    top: y,
    width: 1000,
    height,
    text,
    fontSize,
    bold: true,
    color: COLORS.ink,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });
}

function addParagraphBox(slide, ctx, text, options = {}) {
  const fontSize = options.fontSize ?? dynamicSize(text, 22, 19, 17);
  return addTextBox(slide, ctx, {
    left: options.left ?? 160,
    top: options.top ?? 300,
    width: options.width ?? 1000,
    height: options.height ?? 240,
    text,
    fontSize,
    color: options.color ?? COLORS.ink,
    face: options.face ?? ctx.fonts.body,
    fill: options.fill ?? "#00000000",
    line: options.line ?? { fill: "#00000000", width: 0, style: "solid" },
    insets: options.insets ?? createInsets(0, 0, 0, 0),
  });
}

function addInfoBox(slide, ctx, text, options = {}) {
  return addTextBox(slide, ctx, {
    left: options.left ?? 160,
    top: options.top ?? 300,
    width: options.width ?? 1000,
    height: options.height ?? 120,
    text,
    fontSize: options.fontSize ?? 18,
    color: options.color ?? COLORS.ink,
    face: options.face ?? ctx.fonts.body,
    fill: options.fill ?? COLORS.cream,
    line: options.line ?? { fill: COLORS.gold, width: 1.5, style: "solid" },
    insets: options.insets ?? createInsets(16, 16, 14, 14),
    borderRadius: options.borderRadius ?? 16,
  });
}

function addCodeBox(slide, ctx, code, { left = 160, top = 270, height = 170, width = 1000 } = {}) {
  const box = addTextBox(slide, ctx, {
    left,
    top,
    width,
    height,
    text: code,
    fontSize: code.length > 260 ? 15 : 17,
    color: COLORS.ink,
    face: ctx.fonts.mono,
    fill: COLORS.softGray,
    line: { fill: COLORS.black, width: 1.5, style: "solid" },
    insets: createInsets(18, 18, 16, 16),
    borderRadius: 16,
  });
  box.text.wrap = false;
  return box;
}

function addNavButtons(slide, ctx, buttons) {
  for (const button of buttons) {
    addButton(slide, ctx, button);
  }
}

function addRoundPreviewDots(slide, ctx, labels, top) {
  let left = 84;
  for (const label of labels) {
    addRoundedRect(slide, ctx, {
      left,
      top,
      width: 86,
      height: 86,
      fill: COLORS.black,
      line: { fill: COLORS.black, width: 0, style: "solid" },
      borderRadius: 43,
    });
    addTextBox(slide, ctx, {
      left,
      top: top + 24,
      width: 86,
      height: 40,
      text: label,
      fontSize: 30,
      bold: true,
      color: COLORS.gold,
      face: ctx.fonts.title,
      align: "center",
      insets: createInsets(0, 0, 0, 0),
    });
    left += 108;
  }
}

function buildCover(slide, ctx) {
  addCanvas(slide, ctx, COLORS.gold);

  addRoundedRect(slide, ctx, {
    left: 462,
    top: 70,
    width: 356,
    height: 38,
    fill: COLORS.black,
    line: { fill: COLORS.black, width: 0, style: "solid" },
    borderRadius: 8,
  });

  addTextBox(slide, ctx, {
    left: 470,
    top: 79,
    width: 340,
    height: 22,
    text: "AP COMPUTER SCIENCE PRINCIPLES",
    fontSize: 14,
    bold: true,
    color: COLORS.gold,
    align: "center",
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  addTextBox(slide, ctx, {
    left: 260,
    top: 170,
    width: 760,
    height: 160,
    text: "CSP\nRelay\nRace",
    fontSize: 58,
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    align: "center",
    insets: createInsets(0, 0, 0, 0),
  });

  addRoundedRect(slide, ctx, {
    left: 596,
    top: 356,
    width: 88,
    height: 6,
    fill: COLORS.black,
    line: { fill: COLORS.black, width: 0, style: "solid" },
    borderRadius: 3,
  });

  addTextBox(slide, ctx, {
    left: 250,
    top: 390,
    width: 780,
    height: 42,
    text: "Team Review Game - Classroom Display Deck",
    fontSize: 24,
    bold: true,
    color: COLORS.black,
    align: "center",
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  addTextBox(slide, ctx, {
    left: 250,
    top: 452,
    width: 780,
    height: 74,
    text: "5 rounds - 20 core questions - lightning tiebreaker\nOpen-book study guide allowed - Built from the relay-race packet",
    fontSize: 18,
    color: COLORS.charcoal,
    align: "center",
    insets: createInsets(0, 0, 0, 0),
  });

  addButton(slide, ctx, {
    name: "btn-start",
    label: "Start Game",
    left: 525,
    top: 572,
    width: 230,
    fill: COLORS.black,
    color: COLORS.gold,
  });
}

function buildHowTo(slide, ctx) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, ROUND_META[0], "HOW TO PLAY", "Relay Rules", "Everything students need to know before Round 1");

  addRoundedRect(slide, ctx, {
    left: 48,
    top: 144,
    width: 1184,
    height: 500,
    fill: COLORS.white,
    line: { fill: COLORS.gold, width: 2, style: "solid" },
    borderRadius: 22,
  });

  const steps = [
    {
      num: "1",
      title: "Form teams",
      body: "Teams of 3-5 share one study guide. Pick a new runner each round.",
    },
    {
      num: "2",
      title: "Solve fast",
      body: "Talk quietly, decide your answer, and send your runner with the response.",
    },
    {
      num: "3",
      title: "Explain why",
      body: "Correct answers score points. Strong reasoning can earn the bonus point.",
    },
  ];

  let left = 92;
  for (const step of steps) {
    addRoundedRect(slide, ctx, {
      left,
      top: 210,
      width: 330,
      height: 250,
      fill: COLORS.cream,
      line: { fill: COLORS.black, width: 1.5, style: "solid" },
      borderRadius: 18,
    });
    addRoundedRect(slide, ctx, {
      left: left + 24,
      top: 234,
      width: 54,
      height: 54,
      fill: COLORS.black,
      line: { fill: COLORS.black, width: 0, style: "solid" },
      borderRadius: 27,
    });
    addTextBox(slide, ctx, {
      left: left + 24,
      top: 246,
      width: 54,
      height: 26,
      text: step.num,
      fontSize: 24,
      bold: true,
      color: COLORS.gold,
      face: ctx.fonts.title,
      align: "center",
      insets: createInsets(0, 0, 0, 0),
    });
    addTextBox(slide, ctx, {
      left: left + 98,
      top: 236,
      width: 190,
      height: 38,
      text: step.title,
      fontSize: 25,
      bold: true,
      color: COLORS.black,
      face: ctx.fonts.title,
      insets: createInsets(0, 0, 0, 0),
    });
    addParagraphBox(slide, ctx, step.body, {
      left: left + 24,
      top: 314,
      width: 280,
      height: 110,
      fontSize: 19,
    });
    left += 378;
  }

  addInfoBox(slide, ctx, "Open-book format: teams may use the AP CSP study guide while they race through each question.", {
    top: 500,
    left: 92,
    width: 1096,
    height: 72,
    fill: COLORS.greenBg,
    color: COLORS.greenText,
    line: { fill: COLORS.greenText, width: 1.5, style: "solid" },
    fontSize: 20,
  });

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 930, top: 594, width: 124, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-next", label: "Scoreboard", left: 1064, top: 594, width: 124, fill: COLORS.gold, color: COLORS.black, lineFill: COLORS.black },
  ]);
}

function buildScoreboard(slide, ctx) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, ROUND_META[1], "LIVE SCOREBOARD", "Team Totals", "Track every round and the lightning tiebreaker");

  addRoundedRect(slide, ctx, {
    left: 48,
    top: 144,
    width: 1184,
    height: 500,
    fill: COLORS.white,
    line: { fill: COLORS.gold, width: 2, style: "solid" },
    borderRadius: 22,
  });

  const columns = [
    { label: "Team", width: 240 },
    { label: "R1", width: 108 },
    { label: "R2", width: 108 },
    { label: "R3", width: 108 },
    { label: "R4", width: 108 },
    { label: "R5", width: 108 },
    { label: "LT", width: 108 },
    { label: "Total", width: 164 },
  ];

  let x = 86;
  for (const column of columns) {
    addTextBox(slide, ctx, {
      left: x,
      top: 188,
      width: column.width,
      height: 44,
      text: column.label,
      fontSize: 18,
      bold: true,
      color: COLORS.gold,
      align: "center",
      valign: "middle",
      fill: COLORS.black,
      line: { fill: COLORS.black, width: 1, style: "solid" },
      insets: createInsets(8, 8, 10, 10),
      borderRadius: 0,
    });
    x += column.width;
  }

  for (let row = 0; row < 6; row += 1) {
    const top = 232 + row * 56;
    let left = 86;
    for (let columnIndex = 0; columnIndex < columns.length; columnIndex += 1) {
      const column = columns[columnIndex];
      addTextBox(slide, ctx, {
        left,
        top,
        width: column.width,
        height: 56,
        text: columnIndex === 0 ? `Team ${row + 1}` : "",
        fontSize: 17,
        color: COLORS.ink,
        align: columnIndex === 0 ? "left" : "center",
        valign: "middle",
        fill: row % 2 === 0 ? COLORS.cream : COLORS.white,
        line: { fill: COLORS.midGray, width: 1, style: "solid" },
        insets: columnIndex === 0 ? createInsets(14, 14, 14, 14) : createInsets(8, 8, 14, 14),
        borderRadius: 0,
      });
      left += column.width;
    }
  }

  addInfoBox(slide, ctx, "Lightning round scoring: correct = +2, wrong = -1.", {
    top: 586,
    left: 86,
    width: 420,
    height: 40,
    fill: COLORS.yellowBg,
    color: COLORS.yellowText,
    line: { fill: COLORS.yellowText, width: 1.2, style: "solid" },
    fontSize: 16,
  });

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 930, top: 586, width: 124, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-next", label: "Round 1", left: 1064, top: 586, width: 124, fill: COLORS.gold, color: COLORS.black, lineFill: COLORS.black },
  ]);
}

function buildMenu(slide, ctx) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, ROUND_META[2], "ROUND SELECT", "Main Menu", "Jump anywhere in the game while keeping the relay-race style");

  addRoundedRect(slide, ctx, {
    left: 48,
    top: 144,
    width: 1184,
    height: 500,
    fill: COLORS.white,
    line: { fill: COLORS.gold, width: 2, style: "solid" },
    borderRadius: 22,
  });

  const menuItems = [
    { key: "menu-score", label: "Scoreboard", note: "Track points live", pillBg: COLORS.gold, pillText: COLORS.black },
    ...ROUND_META.map((round, index) => ({
      key: `menu-r${index + 1}`,
      label: `Round ${index + 1}: ${round.id}`,
      note: round.title,
      pillBg: round.pillBg,
      pillText: round.pillText,
    })),
    { key: "menu-lightning", label: "Lightning", note: "Tiebreaker finish", pillBg: COLORS.black, pillText: COLORS.gold },
  ];

  let itemIndex = 0;
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 2; col += 1) {
      if (itemIndex >= menuItems.length) break;
      const item = menuItems[itemIndex];
      const left = 92 + col * 546;
      const top = 184 + row * 102;
      addTextBox(slide, ctx, {
        name: item.key,
        left,
        top,
        width: 500,
        height: 84,
        text: `${item.label}\n${item.note}`,
        fontSize: 22,
        bold: true,
        color: COLORS.black,
        face: ctx.fonts.title,
        fill: COLORS.cream,
        line: { fill: COLORS.black, width: 1.5, style: "solid" },
        insets: createInsets(14, 14, 14, 14),
        borderRadius: 18,
      });
      addPill(slide, ctx, {
        text: item.label,
        left: left + 302,
        top: top + 12,
        width: 170,
        bg: item.pillBg,
        color: item.pillText,
      });
      itemIndex += 1;
    }
  }

  addFooterNote(slide, ctx, "Tip: every answer slide can jump back to the question, forward to the next one, or return here.");
}

function buildRoundIntro(slide, ctx, roundMeta, roundQuestions) {
  addCanvas(slide, ctx, COLORS.gold);
  addTextBox(slide, ctx, {
    left: 70,
    top: 54,
    width: 260,
    height: 22,
    text: `ROUND ${roundQuestions[0].roundIndex + 1}`,
    fontSize: 16,
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });
  addTextBox(slide, ctx, {
    left: 70,
    top: 88,
    width: 640,
    height: 76,
    text: roundMeta.title,
    fontSize: 44,
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });
  addTextBox(slide, ctx, {
    left: 70,
    top: 184,
    width: 760,
    height: 52,
    text: roundMeta.subtitle,
    fontSize: 22,
    color: COLORS.charcoal,
    insets: createInsets(0, 0, 0, 0),
  });

  addInfoBox(slide, ctx, roundMeta.hint, {
    left: 70,
    top: 260,
    width: 660,
    height: 88,
    fill: COLORS.white,
    line: { fill: COLORS.black, width: 1.5, style: "solid" },
    color: COLORS.ink,
    fontSize: 19,
  });

  addRoundPreviewDots(slide, ctx, roundQuestions.map((q) => `Q${q.number}`), 402);

  addRoundedRect(slide, ctx, {
    left: 842,
    top: 94,
    width: 350,
    height: 450,
    fill: COLORS.black,
    line: { fill: COLORS.black, width: 0, style: "solid" },
    borderRadius: 24,
  });

  addTextBox(slide, ctx, {
    left: 886,
    top: 134,
    width: 260,
    height: 56,
    text: roundMeta.id,
    fontSize: 54,
    bold: true,
    color: COLORS.gold,
    align: "center",
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });
  addTextBox(slide, ctx, {
    left: 888,
    top: 222,
    width: 258,
    height: 118,
    text: "Each question is followed by a reveal slide so you can pause, score, and explain.",
    fontSize: 22,
    color: COLORS.white,
    align: "center",
    insets: createInsets(0, 0, 0, 0),
  });

  addPill(slide, ctx, {
    text: roundMeta.tag,
    left: 900,
    top: 382,
    width: 236,
    bg: roundMeta.pillBg,
    color: roundMeta.pillText,
  });

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 70, top: 602, width: 140, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-start", label: "Start Round", left: 1030, top: 602, width: 160, fill: COLORS.black, color: COLORS.gold },
  ]);
}

function buildQuestionSlide(slide, ctx, roundMeta, question) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, roundMeta, roundMeta.longTitle.toUpperCase(), `Question ${question.number}`, question.type, false);
  addContentCard(slide, ctx);
  addQuestionNumber(slide, ctx, question.number);

  if (question.code) {
    addPromptBox(slide, ctx, question.questionText, 156, 86);
    addCodeBox(slide, ctx, question.code, { top: 252, height: 170 });

    const lowerBlocks = [...question.extraPrompts];
    if (question.choices.length) lowerBlocks.push(question.choices.join("\n"));
    const lowerText = lowerBlocks.join("\n\n");
    if (lowerText) {
      addInfoBox(slide, ctx, lowerText, {
        top: 442,
        left: 160,
        width: 1000,
        height: 150,
        fill: COLORS.cream,
        color: COLORS.ink,
        line: { fill: COLORS.gold, width: 1.5, style: "solid" },
        fontSize: lowerText.length > 260 ? 17 : 19,
      });
    }
  } else if (question.choices.length) {
    addPromptBox(slide, ctx, question.questionText, 158, 118);
    addInfoBox(slide, ctx, question.choices.join("\n"), {
      top: 308,
      left: 160,
      width: 1000,
      height: 250,
      fill: COLORS.softGray,
      color: COLORS.ink,
      line: { fill: COLORS.black, width: 1.2, style: "solid" },
      fontSize: question.choices.join(" ").length > 320 ? 18 : 20,
    });
  } else {
    addPromptBox(slide, ctx, question.questionText, 158, 148);
    const extraText = question.extraPrompts.join("\n\n");
    if (extraText) {
      addInfoBox(slide, ctx, extraText, {
        top: 360,
        left: 160,
        width: 1000,
        height: 150,
        fill: COLORS.softGray,
        color: COLORS.ink,
        line: { fill: COLORS.black, width: 1.2, style: "solid" },
        fontSize: extraText.length > 200 ? 17 : 19,
      });
    } else {
      addParagraphBox(slide, ctx, "Talk with your team, find the best evidence, and be ready to explain why.", {
        top: 392,
        left: 160,
        width: 860,
        height: 90,
        fontSize: 21,
        color: COLORS.charcoal,
      });
    }
  }

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 794, top: 600, width: 126, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-round", label: "Round", left: 932, top: 600, width: 112, fill: COLORS.white, color: COLORS.black, lineFill: COLORS.black },
    { name: "btn-reveal", label: "Reveal Answer", left: 1054, top: 600, width: 136, fill: COLORS.gold, color: COLORS.black, lineFill: COLORS.black },
  ]);

  addFooterNote(slide, ctx, "Players see this slide first. Use the reveal button when teams are ready to score.");
}

function buildAnswerSlide(slide, ctx, roundMeta, question) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, roundMeta, roundMeta.longTitle.toUpperCase(), `Answer ${question.number}`, question.type, true);
  addContentCard(slide, ctx);
  addQuestionNumber(slide, ctx, question.number);

  addInfoBox(slide, ctx, question.questionText, {
    top: 154,
    left: 160,
    width: question.code ? 500 : 1000,
    height: question.code ? 158 : 108,
    fill: COLORS.softGray,
    line: { fill: COLORS.black, width: 1.2, style: "solid" },
    fontSize: dynamicSize(question.questionText, 20, 18, 16),
  });

  if (question.code) {
    addCodeBox(slide, ctx, question.code, {
      top: 154,
      left: 678,
      width: 482,
      height: 158,
    });
  }

  addInfoBox(slide, ctx, question.answer, {
    top: question.code ? 334 : 292,
    left: 160,
    width: 1000,
    height: question.code ? 246 : 290,
    fill: COLORS.greenBg,
    color: COLORS.greenText,
    line: { fill: COLORS.greenText, width: 1.5, style: "solid" },
    fontSize: question.answer.length > 360 ? 16 : 18,
  });

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 794, top: 600, width: 126, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-back", label: "Back", left: 932, top: 600, width: 112, fill: COLORS.white, color: COLORS.black, lineFill: COLORS.black },
    { name: "btn-next", label: "Next", left: 1054, top: 600, width: 136, fill: COLORS.gold, color: COLORS.black, lineFill: COLORS.black },
  ]);

  addFooterNote(slide, ctx, "Use this slide to score the point and model the reasoning out loud.");
}

function buildLightningIntro(slide, ctx, lightningQuestions) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, ROUND_META[4], "LIGHTNING ROUND", "Tiebreaker", "First buzz wins. No conferring.");

  addRoundedRect(slide, ctx, {
    left: 58,
    top: 156,
    width: 1164,
    height: 466,
    fill: COLORS.white,
    line: { fill: COLORS.gold, width: 2, style: "solid" },
    borderRadius: 22,
  });

  addTextBox(slide, ctx, {
    left: 90,
    top: 194,
    width: 500,
    height: 54,
    text: "Quick rules",
    fontSize: 34,
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  addParagraphBox(slide, ctx, "Correct answer = +2 points\nWrong answer = -1 point\nFast pace, no team discussion, five total questions", {
    left: 90,
    top: 266,
    width: 520,
    height: 158,
    fontSize: 24,
  });

  addRoundedRect(slide, ctx, {
    left: 678,
    top: 192,
    width: 470,
    height: 320,
    fill: COLORS.cream,
    line: { fill: COLORS.black, width: 1.5, style: "solid" },
    borderRadius: 20,
  });

  addTextBox(slide, ctx, {
    left: 716,
    top: 222,
    width: 392,
    height: 30,
    text: "Lightning lineup",
    fontSize: 24,
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  let top = 274;
  for (const item of lightningQuestions) {
    addInfoBox(slide, ctx, `${item.id}: ${item.question}`, {
      left: 716,
      top,
      width: 392,
      height: 40,
      fill: COLORS.white,
      line: { fill: COLORS.midGray, width: 1, style: "solid" },
      fontSize: 15,
      borderRadius: 10,
    });
    top += 48;
  }

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 890, top: 558, width: 130, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-start", label: "Start Lightning", left: 1034, top: 558, width: 156, fill: COLORS.gold, color: COLORS.black, lineFill: COLORS.black },
  ]);
}

function buildLightningQuestion(slide, ctx, item) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, ROUND_META[4], "LIGHTNING ROUND", `${item.id}`, "Buzz in first. Answer immediately.", false);

  addRoundedRect(slide, ctx, {
    left: 72,
    top: 164,
    width: 1136,
    height: 420,
    fill: COLORS.white,
    line: { fill: COLORS.gold, width: 2, style: "solid" },
    borderRadius: 26,
  });

  addRoundedRect(slide, ctx, {
    left: 108,
    top: 208,
    width: 160,
    height: 160,
    fill: COLORS.black,
    line: { fill: COLORS.black, width: 0, style: "solid" },
    borderRadius: 80,
  });

  addTextBox(slide, ctx, {
    left: 108,
    top: 254,
    width: 160,
    height: 50,
    text: item.id,
    fontSize: 38,
    bold: true,
    color: COLORS.gold,
    align: "center",
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  addTextBox(slide, ctx, {
    left: 320,
    top: 210,
    width: 820,
    height: 220,
    text: item.question,
    fontSize: dynamicSize(item.question, 34, 28, 24),
    bold: true,
    color: COLORS.black,
    face: ctx.fonts.title,
    insets: createInsets(0, 0, 0, 0),
  });

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 904, top: 612, width: 132, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-reveal", label: "Reveal", left: 1052, top: 612, width: 136, fill: COLORS.gold, color: COLORS.black, lineFill: COLORS.black },
  ]);
}

function buildLightningAnswer(slide, ctx, item) {
  addCanvas(slide, ctx, COLORS.black);
  addHeader(slide, ctx, ROUND_META[4], "LIGHTNING ROUND", `${item.id} Answer`, "Quick reveal for scoring and momentum.", true);

  addRoundedRect(slide, ctx, {
    left: 72,
    top: 164,
    width: 1136,
    height: 420,
    fill: COLORS.white,
    line: { fill: COLORS.gold, width: 2, style: "solid" },
    borderRadius: 26,
  });

  addInfoBox(slide, ctx, item.question, {
    left: 116,
    top: 202,
    width: 1048,
    height: 118,
    fill: COLORS.softGray,
    line: { fill: COLORS.black, width: 1.2, style: "solid" },
    fontSize: dynamicSize(item.question, 24, 20, 18),
  });

  addInfoBox(slide, ctx, item.answer, {
    left: 116,
    top: 350,
    width: 1048,
    height: 166,
    fill: COLORS.greenBg,
    color: COLORS.greenText,
    line: { fill: COLORS.greenText, width: 1.5, style: "solid" },
    fontSize: dynamicSize(item.answer, 30, 24, 20),
  });

  addNavButtons(slide, ctx, [
    { name: "btn-menu", label: "Main Menu", left: 790, top: 612, width: 126, fill: COLORS.black, color: COLORS.gold },
    { name: "btn-back", label: "Back", left: 932, top: 612, width: 112, fill: COLORS.white, color: COLORS.black, lineFill: COLORS.black },
    { name: "btn-next", label: "Next", left: 1054, top: 612, width: 136, fill: COLORS.gold, color: COLORS.black, lineFill: COLORS.black },
  ]);
}

function registerLink(navLinks, slideKey, shapeName, targetKey) {
  navLinks.push({ slideKey, shapeName, targetKey });
}

function registerSlide(slideRegistry, key, slide) {
  slideRegistry.set(key, slide.index + 1);
}

async function exportPreviews(presentation, artifact) {
  await fs.mkdir(PREVIEW_DIR, { recursive: true });
  const previewPaths = [];

  for (let index = 0; index < presentation.slides.count; index += 1) {
    const slide = presentation.slides.getItem(index);
    const output = path.join(PREVIEW_DIR, `slide-${String(index + 1).padStart(2, "0")}.png`);
    const blob = await presentation.export({ slide, format: "png", scale: 1 });
    const buffer = blob && typeof blob.arrayBuffer === "function"
      ? Buffer.from(await blob.arrayBuffer())
      : Buffer.from(blob);
    await fs.writeFile(output, buffer);
    previewPaths.push(output);
  }

  await runProcess(PYTHON, [CONTACT_SHEET_SCRIPT, "--output", CONTACT_SHEET, ...previewPaths], BUILD_DIR);
  return previewPaths;
}

function runProcess(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} exited with code ${code}`));
    });
  });
}

async function writePlanningFiles() {
  await fs.mkdir(BUILD_DIR, { recursive: true });
  await fs.writeFile(
    path.join(BUILD_DIR, "profile-plan.txt"),
    [
      "task mode: template-following",
      "primary deck-profile: template-following",
      "secondary profile gates: consumer-retail (classroom display rhythm)",
      "required proof objects: cover, rules, scoreboard, round intros, question slides, answer reveals, lightning round",
      "source requirements: preserve black-and-gold relay-race visual language from csp_relay_race.html/pdf",
      "known missing inputs: no original PPTX template, so deck recreates the style natively for classroom display",
    ].join("\n") + "\n",
    "utf8",
  );

  await fs.writeFile(
    path.join(BUILD_DIR, "template-audit.txt"),
    [
      "preserve: bold black/gold palette, uppercase labels, rounded pills, teacher-game energy, simple scorekeeping",
      "improve: convert teacher packet into player-facing projection deck with reveal flow",
      "do not imitate: dense print layout, answer-key table pages, letter-sized page proportions",
      "brand/assets: no external logos required; use native shapes and typography only",
      "insertion contract: every question becomes a pair of slides (question + answer) with consistent nav controls",
    ].join("\n") + "\n",
    "utf8",
  );

  await fs.writeFile(
    path.join(BUILD_DIR, "source-notes.txt"),
    [
      `source html: ${SOURCE_HTML}`,
      "style source: csp_relay_race packet (gold cover, black headers, colored big-idea tags, strong boxed cards)",
      "content source: all 20 relay-race questions plus lightning round from the teacher packet",
    ].join("\n") + "\n",
    "utf8",
  );

  await fs.writeFile(
    path.join(BUILD_DIR, "claim-spine.txt"),
    [
      "thesis: turn the relay-race packet into a clean classroom-display deck that lets the teacher reveal one answer at a time.",
      "audience: AP CSP teacher projecting the game to students.",
      "arc: intro -> rules -> scoreboard -> round menu -> round intros -> question/reveal pairs -> lightning tiebreaker.",
    ].join("\n") + "\n",
    "utf8",
  );
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await writePlanningFiles();

  const html = await fs.readFile(SOURCE_HTML, "utf8");
  const questions = parseQuestions(html);
  const lightning = parseLightning(html);

  if (questions.length !== 20) {
    throw new Error(`Expected 20 core questions, found ${questions.length}.`);
  }
  if (lightning.length !== 5) {
    throw new Error(`Expected 5 lightning questions, found ${lightning.length}.`);
  }

  await ensureArtifactToolWorkspace(BUILD_DIR);
  const artifact = await importArtifactTool(BUILD_DIR);
  const { Presentation, PresentationFile } = artifact;
  const presentation = Presentation.create({ slideSize: SLIDE_SIZE });
  const ctx = createSlideContext(artifact, {
    slideSize: SLIDE_SIZE,
    workspaceDir: BUILD_DIR,
    outputDir: OUTPUT_DIR,
    assetDir: path.join(BUILD_DIR, "assets"),
  });

  const slideRegistry = new Map();
  const navLinks = [];

  const addSlide = (key, builder) => {
    const slide = presentation.slides.add();
    builder(slide);
    registerSlide(slideRegistry, key, slide);
    return slide;
  };

  addSlide("cover", (slide) => buildCover(slide, ctx));
  addSlide("howto", (slide) => buildHowTo(slide, ctx));
  addSlide("scoreboard", (slide) => buildScoreboard(slide, ctx));
  addSlide("menu", (slide) => buildMenu(slide, ctx));

  for (let roundIndex = 0; roundIndex < ROUND_META.length; roundIndex += 1) {
    const roundMeta = ROUND_META[roundIndex];
    const roundQuestions = questions.filter((question) => question.roundIndex === roundIndex);

    addSlide(`round-${roundIndex + 1}`, (slide) => buildRoundIntro(slide, ctx, roundMeta, roundQuestions));

    for (const question of roundQuestions) {
      addSlide(`q-${question.number}`, (slide) => buildQuestionSlide(slide, ctx, roundMeta, question));
      addSlide(`a-${question.number}`, (slide) => buildAnswerSlide(slide, ctx, roundMeta, question));
    }
  }

  addSlide("lightning-intro", (slide) => buildLightningIntro(slide, ctx, lightning));
  lightning.forEach((item, index) => {
    addSlide(`lq-${index + 1}`, (slide) => buildLightningQuestion(slide, ctx, item));
    addSlide(`la-${index + 1}`, (slide) => buildLightningAnswer(slide, ctx, item));
  });

  registerLink(navLinks, "cover", "btn-start", "howto");
  registerLink(navLinks, "howto", "btn-menu", "menu");
  registerLink(navLinks, "howto", "btn-next", "scoreboard");
  registerLink(navLinks, "scoreboard", "btn-menu", "menu");
  registerLink(navLinks, "scoreboard", "btn-next", "round-1");

  registerLink(navLinks, "menu", "menu-score", "scoreboard");
  ROUND_META.forEach((_, index) => {
    registerLink(navLinks, "menu", `menu-r${index + 1}`, `round-${index + 1}`);
  });
  registerLink(navLinks, "menu", "menu-lightning", "lightning-intro");

  for (let roundIndex = 0; roundIndex < ROUND_META.length; roundIndex += 1) {
    const roundQuestions = questions.filter((question) => question.roundIndex === roundIndex);
    const firstQuestion = roundQuestions[0];
    registerLink(navLinks, `round-${roundIndex + 1}`, "btn-menu", "menu");
    registerLink(navLinks, `round-${roundIndex + 1}`, "btn-start", `q-${firstQuestion.number}`);
  }

  for (const question of questions) {
    const roundKey = `round-${question.roundIndex + 1}`;
    const nextQuestion = questions.find((item) => item.number === question.number + 1);
    const nextTarget = nextQuestion ? `q-${nextQuestion.number}` : "lightning-intro";

    registerLink(navLinks, `q-${question.number}`, "btn-menu", "menu");
    registerLink(navLinks, `q-${question.number}`, "btn-round", roundKey);
    registerLink(navLinks, `q-${question.number}`, "btn-reveal", `a-${question.number}`);

    registerLink(navLinks, `a-${question.number}`, "btn-menu", "menu");
    registerLink(navLinks, `a-${question.number}`, "btn-back", `q-${question.number}`);
    registerLink(navLinks, `a-${question.number}`, "btn-next", nextTarget);
  }

  registerLink(navLinks, "lightning-intro", "btn-menu", "menu");
  registerLink(navLinks, "lightning-intro", "btn-start", "lq-1");

  lightning.forEach((_, index) => {
    const number = index + 1;
    const nextTarget = number < lightning.length ? `lq-${number + 1}` : "scoreboard";
    registerLink(navLinks, `lq-${number}`, "btn-menu", "menu");
    registerLink(navLinks, `lq-${number}`, "btn-reveal", `la-${number}`);
    registerLink(navLinks, `la-${number}`, "btn-menu", "menu");
    registerLink(navLinks, `la-${number}`, "btn-back", `lq-${number}`);
    registerLink(navLinks, `la-${number}`, "btn-next", nextTarget);
  });

  const previewPaths = await exportPreviews(presentation, artifact);
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(OUTPUT_PPTX);

  const manifest = {
    outputPptx: OUTPUT_PPTX,
    contactSheet: CONTACT_SHEET,
    previewPaths,
    slideKeys: Object.fromEntries(slideRegistry.entries()),
    navLinks: navLinks.map((link) => ({
      slideNumber: slideRegistry.get(link.slideKey),
      shapeName: link.shapeName,
      targetSlideNumber: slideRegistry.get(link.targetKey),
    })),
  };

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(JSON.stringify(manifest, null, 2));
}

main().catch((error) => {
  console.error(error.stack || error.message || String(error));
  process.exit(1);
});

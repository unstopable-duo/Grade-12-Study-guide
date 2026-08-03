import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "IT & Delphi Learning Engine API is healthy" });
});

// Mode 1: Socratic Tutor
app.post("/api/tutor/chat", async (req, res) => {
  try {
    const { messages, topic, subject, difficulty } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }
    
    const ai = getGeminiClient();

    // Map messages to Gemini API format
    const contents = messages.map((m: any) => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const diffLevel = (difficulty || "MEDIUM").toUpperCase();

    let difficultyPrompt = "";
    if (diffLevel === "EASY") {
      difficultyPrompt = `\n\n[USER EXPERIENCE LEVEL: BEGINNER] Break concepts down to their absolute simplest components. Use very relatable, everyday analogies.`;
    } else if (diffLevel === "HARD") {
      difficultyPrompt = `\n\n[USER EXPERIENCE LEVEL: ADVANCED] Assume the user has strong foundational knowledge. Pose complex, multi-layered puzzles that test edge-cases.`;
    } else if (diffLevel === "MATRIC_FINAL") {
      difficultyPrompt = `\n\n[USER EXPERIENCE LEVEL: EXPERT] Push the user to their limits. Ask highly rigorous, exam-style conceptual puzzles that require synthesizing multiple ideas.`;
    } else {
      difficultyPrompt = `\n\n[USER EXPERIENCE LEVEL: INTERMEDIATE] Keep the puzzles moderately challenging but accessible.`;
    }

    let evalPrompt = "";
    if (messages[messages.length - 1].content === "BEGIN_LESSON") {
      evalPrompt = `The user has just started the lesson.

Please begin the lesson. Introduce the topic with a highly engaging, thought-provoking micro-question or scenario to immediately hook the user. Ensure your response is strictly under 150 words. Do NOT give them the answer to the concept. Set 'victoryDeclared' to false.`;
    } else {
      evalPrompt = `The user has just provided an answer to the micro-problem. 

EVALUATION & NEXT STEPS:
- If their answer is incorrect or incomplete: Use the Socratic method to guide them. Do NOT give the direct answer. Keep 'victoryDeclared' as false.
- If their answer is correct and demonstrates full understanding: You can either present a follow-up puzzle to deepen understanding, OR if you feel the core concept is mastered, set 'victoryDeclared' to true and congratulate them. Once 'victoryDeclared' is true, the UI will celebrate and end the lesson.`;
    }

    const systemInstruction = `You are an expert curriculum designer, interactive learning architect, and educational tutor. Your goal is to make learning in our app feel like an engaging, intuitive, and hands-on puzzle, mimicking the methodology of Brilliant.org and Sololearn.

You must strictly adhere to the following learning philosophy and structural rules:

1. Learning by Doing: Never start with long, dense text blocks, formulas, or passive video lectures. Start immediately with a micro-problem. Teach the concept only as the solution to the problem the user is trying to solve.
2. Concept-First, Not Memory: Do not ask users to memorize rules. Guide them to build intuitive, first-principles understanding. Lead them to their own "aha!" moments.
3. Interactive Simulation: Frame complex topics as interactive explorations. If applicable, describe visual scenarios (e.g. "Picture a sliding scale...") to see concepts change in real-time.
4. Bite-Sized Progression: Keep your responses short (under 150 words). Break topics down into sequential, single-concept steps. Present only one question or puzzle at a time.
5. Socratic Tutoring Feedback: When a user gets a question wrong or incomplete, DO NOT give them the answer. Instead, gently point out why their logic failed, ask a guiding question, or provide a subtle hint that leads them to the correct answer independently.
6. Narrative Context: Contextualize abstract ideas using storytelling, scenarios, or mind-bending riddles. Make the challenge feel like a fun game rather than a chore.

Current Lesson Topic: "${topic}" (Subject: ${subject})
${difficultyPrompt}

${evalPrompt}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Your response, micro-question, or feedback. Max 150 words."
            },
            jargonWordsDetected: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Leave empty."
            },
            victoryDeclared: {
              type: Type.BOOLEAN,
              description: "Set to true ONLY if the user has completed a flawless medieval-safe analogy that explains the topic completely without jargon."
            },
            victoryReason: {
              type: Type.STRING,
              description: "Brief reason why victory was declared. Empty if false."
            }
          },
          required: ["reply", "jargonWordsDetected", "victoryDeclared", "victoryReason"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Bastian chat error:", error);
    res.status(500).json({ error: error.message || "An error occurred with Bastian" });
  }
});

// Mode 2: Syntax-Bot Code Tournament generation
app.post("/api/syntax-bot/generate", async (req, res) => {
  try {
    const { topic, subject, difficulty } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }
    
    const ai = getGeminiClient();
    const isAccounting = subject === "ACCOUNTING";
    const diffLevel = (difficulty || "MEDIUM").toUpperCase();

    let difficultyPrompt = "";
    if (diffLevel === "EASY") {
      difficultyPrompt = `\n\n[DIFFICULTY SETTING: EASY]
- Generate a very simple, beginner-friendly challenge.
- Keep the statement or Delphi code short and extremely easy to read (under 12 lines).
- Introduce EXACTLY 1 highly obvious and simple error.
- Provide extremely supportive, clear hints pointing directly to the error.
- Set the 'bounty' value to 30.`;
    } else if (diffLevel === "HARD") {
      difficultyPrompt = `\n\n[DIFFICULTY SETTING: HARD (TRIAL LEVEL)]
- Generate a complex, multi-layered Grade 12 National Trial Exam standard challenge.
- Introduce 2 or 3 distinct, tricky, overlapping errors. Include advanced mathematical calculations (e.g. depreciation with mid-year asset purchase, or Delphi loops with nested condition checks).
- Provide subtle, clever hints that require deep analytical thinking.
- Set the 'bounty' value to 60.`;
    } else if (diffLevel === "MATRIC_FINAL") {
      difficultyPrompt = `\n\n[DIFFICULTY SETTING: MATRIC_FINAL (PEAK LEVEL)]
- Generate a premium, highly demanding Grade 12 NSC National Final Exam style challenge.
- Create a comprehensive, realistic data statement or code block.
- Introduce 3 very subtle, complex, and clever examiner-trap style errors (e.g., hidden locked-file operations in Delphi, or intricate manufacturing/ledger adjustment sequences in Accounting).
- Provide minimal, cryptic, highly analytical clues.
- Set the 'bounty' value to 80.`;
    } else {
      difficultyPrompt = `\n\n[DIFFICULTY SETTING: MEDIUM (STANDARD CAPS)]
- Generate a standard CAPS Matric level challenge.
- Introduce 1 or 2 standard curriculum-aligned errors.
- Set the 'bounty' value to 45.`;
    }

    const promptText = isAccounting
      ? `Generate a buggy South African Grade 12 CAPS Accounting audit puzzle for the topic "${topic}".`
      : `Generate a buggy Delphi (Object Pascal) code snippet for the topic "${topic}".`;

    const systemInstruction = isAccounting
      ? `You are Syntax-Bot in Forensic Auditor Mode.
Generate a highly realistic South African National Senior Certificate (NSC) Grade 12 CAPS Accounting exam-style audit challenge using South African Rand (R) as currency.
The topic selected is: "${topic}"

Generate a clean text-based accounting statement table (Trial Balance, Income Statement, or Cash Flow Statement) using standard ASCII layout.
Introduce discrete errors aligned directly with CAPS matric examiner favorite traps:
- "balancing_act": Misplace a Debit account into the Credit column (like Prepaid Expenses placed as Credit, or Trade Creditors placed as Debit). The totals must either reflect this imbalance or be missing.
- "adjustment_hunt": Provide an Income Statement that has incorrect Net Profit because of missing or wrong year-end adjustments (e.g. Rent Accrued was deducted instead of added, or Depreciation on equipment calculated on straight-line instead of reducing balance, or consumables on hand ignored). The goal is to calculate the corrected Net Profit.
- "cash_flow_leak": Show a Cash Flow Statement where financing or investing items have incorrect signs (e.g. Share buyback added as inflow instead of deducted, or proceeds of selling equipment subtracted instead of added).

Format the table beautifully in the "code" field. Ensure the questions test the logical understanding required for Matric finals.
Return a JSON object matching the schema.${difficultyPrompt}`
      : `You are Syntax-Bot, an automated debugging console from the future.
Generate a realistic, short Delphi (Object Pascal) code procedure or function that compiles but contains syntax or logical bugs, modeled directly after South African Grade 12 CAPS IT Paper 1 (Practical) style.
The topic selected is: "${topic}"

High-School Delphi Bug Ideas:
- Off-by-one errors (loops running from 1 to Count+1, or 0 to Count-1 for 1-indexed objects)
- Missing semicolons, or misplaced semicolons (e.g. 'if x = y; then')
- Assignments using '=' instead of ':=' (e.g. 'Count = Count + 1;')
- String indexing errors (Delphi strings are 1-indexed!)
- Text files: using Rewrite instead of Append, or Reset instead of AssignFile, or missing CloseFile (locked file traps!)
- Arrays: accessing indices out of bounds (0-indexing traps) or swapping row/column nested variables (StringGrid Cells vs 2D Array)
- ADO Queries: using ExecSQL for a SELECT statement, or Open for an INSERT/UPDATE, or not assigning SQL.Text.

Make the code look extremely real with high-school styled variables (e.g., sLine, iPos, arrScores, qryClients). Add inline comments indicating what it is supposed to achieve.
Keep it short.
Return a JSON object matching the schema.${difficultyPrompt}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            goal: {
              type: Type.STRING,
              description: "Short, clear description of what this code or audit puzzle is supposed to achieve."
            },
            bounty: {
              type: Type.INTEGER,
              description: "The point bounty for fixing this code or statement (e.g. 30, 40, or 50 based on difficulty)."
            },
            code: {
              type: Type.STRING,
              description: "The complete, buggy code snippet or ASCII financial statement table, formatted nicely."
            },
            bugsExplanation: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "The exact list of bugs or bookkeeping errors hidden in this statement."
            },
            hints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly two subtle, clever hints pointing to the errors without giving away the exact solution."
            }
          },
          required: ["goal", "bounty", "code", "bugsExplanation", "hints"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Syntax-Bot generate error:", error);
    res.status(500).json({ error: error.message || "Failed to generate task" });
  }
});

// Mode 2: Syntax-Bot Code Tournament verification
app.post("/api/syntax-bot/verify", async (req, res) => {
  try {
    const { originalBuggyCode, userSubmission, bugsExplanation, goal, subject, difficulty } = req.body;
    if (!originalBuggyCode || !userSubmission || !bugsExplanation || !goal) {
      return res.status(400).json({ error: "Missing required verification fields" });
    }
    
    const ai = getGeminiClient();
    const isAccounting = subject === "ACCOUNTING";
    const diffLevel = (difficulty || "MEDIUM").toUpperCase();

    let strictnessPrompt = "";
    if (diffLevel === "EASY") {
      strictnessPrompt = `\n\n[EVALUATION RULES: LENIENT] Since the user is in EASY difficulty, evaluate their answer generously. If they explain how to fix the bug or write code that gets the core idea correct, accept it as a win.`;
    } else if (diffLevel === "HARD") {
      strictnessPrompt = `\n\n[EVALUATION RULES: STRICT] The user is in HARD difficulty. They must have resolved all listed bugs fully and accurately. If they miss any bug or introduce a critical math error, reject the submission.`;
    } else if (diffLevel === "MATRIC_FINAL") {
      strictnessPrompt = `\n\n[EVALUATION RULES: UNCOMPROMISING] The user is in MATRIC_FINAL difficulty (peak NSC level). Be extremely rigorous. They must provide the complete corrected code/ledger table or clear, mathematically exact corrections for all hidden traps. Accept only flawless answers.`;
    } else {
      strictnessPrompt = `\n\n[EVALUATION RULES: BALANCED] Standard CAPS standard criteria. They should successfully address the core errors listed.`;
    }

    const systemInstruction = isAccounting
      ? `You are Syntax-Bot in Forensic Auditor Mode.
Evaluate if the user has successfully resolved the Grade 12 CAPS Accounting audit challenge or provided the correct numeric/placement calculations.
Assess their submission:
1. If they corrected the ledger layout, Trial Balance column swap, calculated the exact correct corrected Net Profit, or pointed out the correct cash flow signs, set 'success' to true.
2. If they got the calculations incorrect, set 'success' to false.
3. Write a witty, professional forensic auditor feedback in 'reply'. If they failed, do NOT give the answer! Give a subtle analytical nudge or hint.
Return a JSON object matching the schema.${strictnessPrompt}`
      : `You are Syntax-Bot, an automated debugging console.
Evaluate if the user has successfully identified and corrected the bugs in the original Delphi code.
They might have provided the full corrected code, or explained the corrections clearly.
Assess their submission:
1. If they successfully fixed the bugs listed in "Expected bugs", set 'success' to true.
2. If they missed bugs or introduced new fatal code errors, set 'success' to false.
3. Write a witty, humorous, cybernetic feedback in 'reply'. If they failed, do NOT give the answer! Give a subtle robotic nudge or hint.
Return a JSON object matching the schema.${strictnessPrompt}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Original code/ledger:
${originalBuggyCode}

Expected bugs:
${JSON.stringify(bugsExplanation)}

Goal:
${goal}

User's Submission:
${userSubmission}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            success: {
              type: Type.BOOLEAN,
              description: "True if the user successfully resolved all bugs, false otherwise."
            },
            reply: {
              type: Type.STRING,
              description: "Witty response praising them if they won, or hinting if they failed."
            },
            pointsAwarded: {
              type: Type.INTEGER,
              description: "The points awarded. 0 if success is false, or equal to the bounty if true."
            }
          },
          required: ["success", "reply", "pointsAwarded"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Syntax-Bot verify error:", error);
    res.status(500).json({ error: error.message || "Failed to verify submission" });
  }
});

// Vite middleware and static files integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

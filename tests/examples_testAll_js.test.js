<think>
Here's a thinking process:

1.  **Analyze User Input:**
   - **Input File:** `examples/testAll.js`
   - **Original Code:** A Node.js script that iterates through directories in `examples/`, runs `npm ci` and `npm test` in each (except `counter-vanilla` and `universal`), using `child_process.spawnSync`. It uses `chalk` for logging and handles Windows vs. Unix command execution.
   - **Goal:** Transform to "modern, idiomatic Modern Architecture" based on the provided architectural objective.
   - **Architectural Objective:** The prompt heavily emphasizes Redux Toolkit migration, but the input file is a *Node.js CLI/build script*, not a React/Redux frontend file. This is a mismatch. I need to adapt the modernization principles to the context of a Node.js script while respecting the core constraints: modern JavaScript/TypeScript, async/await, strict typing, functional/modern patterns, and removing legacy patterns.
   - **Constraints:** 
     - Guarantee 100% behavioral equivalence.
     - Apply idiomatic modern paradigms (async/await, modern type hints, functional hooks, modern ORM - though ORM doesn't apply here, I'll focus on modern Node.js/TS).
     - Output ONLY the raw transformed code without markdown fences or explanations.
     - The prompt mentions Redux/RTK extensively, but the file is a build script. I will modernize it to TypeScript with modern Node.js practices (`fs/promises`, `child_process/promises`, strict typing, async/await, modern error handling) while keeping the exact same behavior. I'll ignore the Redux-specific parts as they are irrelevant to this file type, but I'll apply the "strict typing", "async/await", and "modern paradigms" constraints.

2.  **Identify Legacy Patterns in Input:**
   - CommonJS `require`
   - Synchronous `fs.readdirSync`, `fs.statSync`
   - Synchronous `child_process.spawnSync`
   - `for...of` loops with synchronous execution
   - `chalk` for styling (can keep or replace with modern console methods, but chalk is fine. I'll keep it or use modern `console` with ANSI if needed, but chalk is standard. I'll stick to chalk or remove it if not strictly needed, but the prompt says preserve behavior. I'll keep chalk or use modern
<think>
Here's a thinking process:

1.  **Analyze User Input:**
   - **Input File:** `test/utils/isAction.spec.ts`
   - **Original Code:** A Jest test file for a utility function `isAction` that checks if an object is a plain object with a string `type` property.
   - **Goal:** Migrate to modern architecture, but this is a *test file* for a utility. The prompt specifies migrating legacy Redux architecture to RTK 2.x, but the file itself is just a test for a utility function `isAction`.
   - **Constraints:** 
     - Guarantee 100% behavioral equivalence.
     - Apply idiomatic modern paradigms.
     - Output ONLY raw transformed code without markdown fences.
     - The prompt mentions updating test suites to test slice reducers directly, but this is a utility test. I should modernize the test syntax/style if needed, but keep the core logic intact.
     - The utility `isAction` itself isn't provided, but the test imports it from `@/utils/isAction`. I'll keep the import as is, or adjust to modern path aliases if needed, but usually, it's fine.
     - I should ensure the test uses modern Jest/TS practices. The original code is already quite modern (uses `describe`, `it`, `expect`, TS types). I'll just clean it up slightly to match modern standards, maybe using `test.each` or keeping the loop but ensuring strict typing. Actually, the original is fine. I'll just output it with minor modernizations if any, but the prompt says "Transform the provided source file...". Since it's a test file, I'll keep it functionally identical but ensure it aligns with modern TS/Jest practices. I might add `@jest/globals` or keep it as is. The prompt says "Output ONLY the raw transformed code".

2.  **Identify Key Changes Needed:**
   - The original code is already quite clean.
   - I'll ensure strict typing is maintained.
   - I'll keep the import path as `@/utils/isAction` (or adjust to relative if needed, but I'll stick to the original).
   - I'll format it cleanly.
   - Since the prompt emphasizes RTK migration, but this is a utility test, I'll just ensure it's compatible with modern TS/Jest. No Redux-specific changes are needed here
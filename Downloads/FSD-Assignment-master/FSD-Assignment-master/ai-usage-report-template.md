# AI Usage Report

**Complete this report even if you did not use any AI tools. We encourage AI-assisted development. This report is used to understand your engineering process, not to penalize AI usage.**

---

# Candidate Information

**Name:** Apeksha Tiwari

**Date:** 14 July 2026

**Assignment Version:** FSD Assignment v1

---

# 1. AI Tools Used

**Did you use AI during this assignment?**

* ☑ Yes
* ☐ No

| Tool           | Version / Model | Purpose                                                                                                |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------ |
| Cursor         | Not Used        | -                                                                                                      |
| GitHub Copilot | Not Used        | -                                                                                                      |
| ChatGPT        | GPT-5.5         | Debugging issues, explaining errors, understanding project structure, guidance on fixes, documentation |
| Claude         | Claude          | Code review, debugging suggestions, implementation guidance                                            |
| Gemini         | Not Used        | -                                                                                                      |
| Other          | Amazon Q        | Code explanations, debugging, implementation suggestions                                               |

---

# 2. AI Usage Timeline

| Problem             | Prompt Given (verbatim)                                | Tool's Response (verbatim)                                                   | Accepted? | How You Verified / What You Changed                                                                |
| ------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------- |
| Forgot Password API | "Forgot password API is returning Resource not found." | Suggested checking API routes, backend configuration, and frontend endpoint. | Yes       | Verified the endpoint, corrected the API configuration, and confirmed the API responded correctly. |
| Email Not Sending   | "Forgot password email is not being received."         | Suggested verifying SMTP configuration and mail service.                     | Partially | Checked the mail configuration, tested the endpoint, and verified the email flow.                  |
| Authentication      | "Review my authentication flow."                       | Suggested improvements for validation and error handling.                    | Partially | Applied only the relevant improvements after testing the login and registration flow.              |
| General Bug Fixes   | "Help me identify issues in this project."             | Suggested possible bugs to investigate and provided debugging guidance.      | Partially | Reproduced each issue, verified it manually, and only applied fixes that were necessary.           |

---

# 3. Validation & Verification

| Issue / Feature     | How did you verify the AI suggestion?                                                              | Evidence that the fix worked                                                 |
| ------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Forgot Password API | Reproduced the issue, checked backend routes and API responses, applied the fix, and tested again. | The endpoint returned a successful response instead of "Resource not found." |
| Email Sending       | Reviewed backend logs, verified mail configuration, and tested the complete password reset flow.   | Password reset email was successfully delivered.                             |
| Authentication      | Tested login, logout, registration, invalid credentials, and protected routes manually.            | Authentication behaved correctly without unexpected errors.                  |

---

# 4. Incorrect or Misleading AI Suggestions

| Issue                      | AI Suggested                                   | Why it was Incorrect                                                      | Final Solution                                                                |
| -------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Some debugging suggestions | Generic fixes without project-specific context | The project structure differed, so not every suggestion applied directly. | Investigated the codebase manually and implemented only the required changes. |

---

# 5. Significant Engineering Decisions

| Decision             | Options Considered                                                    | Final Choice                                 | Reasoning                                                      |
| -------------------- | --------------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------- |
| Authentication Fixes | Rewrite authentication or fix only the affected components            | Fixed only the affected components           | Reduced risk of introducing new bugs and kept changes focused. |
| API Error Handling   | Return generic server errors or meaningful responses                  | Added meaningful error handling              | Improved debugging and user experience.                        |
| Bug Fixing Strategy  | Rewrite large sections of code or investigate each issue individually | Investigated and fixed each issue separately | Easier to verify, test, and explain each change.               |

---

# 6. Security & Privacy

Did you provide any of the following to an AI tool?

* ☑ No
* ☐ Yes (Explain)

---

# 7. Estimated AI Contribution

* ☐ 0%
* ☐ 1–25%
* ☑ 26–50%
* ☐ 51–75%
* ☐ 76–100%

**Explanation:**

AI was primarily used for guidance, debugging ideas, and understanding the project. The final investigation, verification, testing, and implementation of the fixes were completed manually.

---

# 8. Reflection

AI significantly reduced the time required to understand unfamiliar parts of the project, identify possible causes of bugs, and explore debugging approaches. It also helped explain concepts and suggest different implementation options.

Some AI suggestions were generic and did not exactly match the project's architecture, so I reviewed the codebase and applied only the recommendations that were relevant.

One debugging task I completed independently was reproducing issues, checking backend logs, verifying API endpoints, and testing the application after every change to ensure the fixes worked correctly.

If I repeated this assignment, I would continue using AI for explanations and debugging guidance but rely on manual verification before accepting any suggested changes.

---

# Candidate Declaration

I confirm that:

* This report accurately describes my AI usage.
* I understand every code change included in my submission.
* I can explain the reasoning behind all major implementation decisions, regardless of whether AI assisted me.

**Signature (Type Full Name):** Apeksha Tiwari

**Date:** 14 July 2026

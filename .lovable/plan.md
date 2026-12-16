# Recruiter-facing portfolio guide

- Add a floating “Talk to Zakeer AI” panel and “Start Portfolio Tour” action using the existing editorial colors, typography, buttons, and Radix dialog behavior; leave current sections and routes unchanged.
- Build a six-stop tour for About, Experience, Projects, Skills, Certifications, and Contact with transcripts, scrolling where a section is present, previous/next, pause/resume, stop, and progress. Experience remains narration-only if its existing section is not rendered; Certifications points to the existing review-pending achievements area without inventing credentials.
- Create a client-side knowledge base from the existing portfolio and project data, with matched answers and explicit unavailable-information responses. Include the requested recruiter prompts and English, Hindi, and Telugu interface/answer copy.
- Add browser speech synthesis with user-initiated playback, voice selection, mute, language fallback notices, and cancellation on close or new narration. Label it clearly as the visitor’s browser voice, not Zakeer’s voice.
- Add an opt-in local Ollama developer-demo setting for `http://localhost:11434/api/chat` and `qwen2.5-coder:7b`, with a clear visitor-localhost explanation, loading and network/CORS error states, and grounded FAQ fallback. Keep the public guide independent of APIs and secrets.
- Verify keyboard interactions, tour controls, grounded answers, language selection, speech cleanup, responsive layouts at 375px, 768px, and 1440px, plus lint/build and preview health. Add focused tests for FAQ grounding and local-AI fallback behavior.

## Technical notes
- No dependencies, backend, paid service, or API keys.
- Preserve `src/data/portfolio.ts` and `src/data/projects.ts`; add separate guide content and components.
- Browser APIs stay inside effects and event handlers; the existing `MotionConfig reducedMotion="user"` remains unchanged.

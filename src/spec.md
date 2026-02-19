# Specification

## Summary
**Goal:** Build a comprehensive MHT-CET mock test platform with full-syllabus and chapter-wise tests, featuring user authentication, test management, result analysis, leaderboards, and admin controls.

**Planned changes:**
- Implement Motoko backend with stable memory for User, Question, Test, Result, and Suggestion data models
- Create backend APIs for user registration, authentication, question management, test creation, result submission, leaderboards, and analytics
- Integrate Internet Identity authentication for student sign-in
- Build student dashboard with available tests filtered by class
- Create test interface with two-section timer system (Section 1: Physics+Chemistry 90min, Section 2: Maths 90min for full-syllabus tests)
- Display questions using 60% height for question content and 2x2 grid layout (15% height each) for four options
- Support text-only, image-only, or text+image questions and options
- Implement result page with score breakdown, question-wise review with explanations, and time analysis
- Add leaderboard displaying top 10 users sorted by score (descending) then time (ascending)
- Create PDF export functionality with Delta logo and clickable YouTube link
- Add social sharing buttons for WhatsApp and Telegram
- Implement YouTube subscription gate popup after first test completion
- Build admin panel with question gallery, test management, user management, analytics dashboard, and suggestions page
- Create admin question creation form supporting optional text and image fields for questions and options
- Apply navy blue (#1e3a8a) color scheme with Inter font family throughout the application
- Make entire application mobile-responsive

**User-visible outcome:** Students can sign in with Internet Identity, take full-syllabus MHT-CET mock tests with automatic section transitions and chapter-wise tests, view detailed results with explanations, compare performance on leaderboards, export results as PDF, and share scores on social media. Admins can create questions with text/image support, manage tests, track analytics, and moderate user suggestions. The platform features a modern, engaging design with the Concept Delta branding.

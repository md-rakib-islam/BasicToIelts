# IELTS Preparation Platform

A comprehensive, modern IELTS preparation platform built with Next.js 14, TypeScript, and Tailwind CSS. Features include course management, mock tests with lockdown browser simulation, essay bank, AI writing checker, and admin dashboard.

## 🚀 Features Implemented

### ✅ Core Infrastructure
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** + **shadcn/ui** for modern UI
- **Zustand** for state management
- **Framer Motion** for animations
- **localStorage** for data persistence (no backend required)
- **Dark mode** support

### ✅ Authentication System (Demo)
- Login/Register pages
- Role-based access (Student/Admin)
- localStorage-based session management
- **Demo Credentials:**
  - Student: `student@test.com` (any password)
  - Admin: `admin@test.com` (any password)

### ✅ Landing Page
- Hero section with CTAs
- Statistics showcase
- Featured courses
- Student testimonials carousel
- Fully responsive design

### ✅ Course System
- Course listing page
- 5 comprehensive courses with mock data
- Course details structure
- Enrollment system foundation
- Progress tracking (data structure ready)

### ✅ Mock Data
- **5 Courses** with full details
- **30 Essays** with band scores, topics, and analysis
- **3 Mock Tests** (Full, Listening, Reading)
- **10 Testimonials**
- **5 Instructors**

### ✅ Lockdown Browser System
- **Critical Feature**: Exam security simulation
- Fullscreen enforcement
- Right-click disabled
- Copy/paste blocking
- Keyboard shortcut prevention
- Tab switching detection
- Violation tracking (max 3 warnings)
- Multi-device support (Desktop, Android, iOS)

### ✅ Type System
- Comprehensive TypeScript interfaces
- User, Course, Test, Essay types
- Type-safe localStorage helpers

### ✅ Utility Functions
- **Band Score Calculator** - Converts test results to IELTS bands
- **AI Feedback Generator** - Creates realistic writing feedback
- **Lockdown Browser** - Security implementation
- **localStorage Manager** - Type-safe storage operations

### ✅ State Management
- Auth Store (login, logout, user session)
- Course Store (enrollments, progress)
- Test Store (answers, violations, timer)

### ✅ Custom Hooks
- `useAuth` - Authentication management
- `useEnrollment` - Course enrollment
- `useTestTimer` - Countdown timer for tests
- `useLockdown` - Violation detection

### ✅ UI Components
- Button, Card, Input, Textarea, Badge, Progress
- Navbar with responsive mobile menu
- Footer with links
- Theme toggle (dark/light mode)

## 📋 Pages to Be Implemented

The following pages have data structures and utilities ready but need UI implementation:

### 1. Course Detail Page (`/courses/[id]`)
- Course overview
- Instructor profile
- Lesson list
- Enrollment modal with payment options (bKash, Nagad, Rocket)
- Video player placeholder
- Progress tracker

### 2. Mock Test Pages
- `/mock-test` - Test selection
- `/mock-test/[testId]` - Test interface with lockdown browser
- `/mock-test/result/[resultId]` - Results with band scores
- Listening, Reading, Writing, Speaking modules
- Question navigator
- Timer component
- Auto-save functionality

### 3. Essay Bank Pages
- `/essay-bank` - Essay list with filters
- `/essay-bank/[id]` - Essay detail with highlights
- Filter by topic, band score, type
- Vocabulary tooltips

### 4. Writing Checker
- `/writing-checker` - Text input interface
- AI feedback display (grammar, vocabulary, coherence)
- Score visualization
- Improvement suggestions

### 5. Student Dashboard
- `/student` - Dashboard overview
- Enrolled courses with progress
- Test history table
- Band score chart (Recharts)
- Performance analytics

### 6. Admin Dashboard
- `/admin` - Admin overview
- `/admin/courses` - Add/manage courses
- `/admin/essays` - Add/manage essays
- `/admin/tests` - Add/manage test questions
- Role protection (admin@test.com only)

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd "/Users/rakibulislammorsalin/Desktop/Dream Project/IELTS"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
ielts-platform/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx ✅
│   │   └── register/page.tsx ✅
│   ├── courses/
│   │   ├── page.tsx ✅
│   │   └── [id]/page.tsx ⏳ (to implement)
│   ├── mock-test/ ⏳
│   ├── essay-bank/ ⏳
│   ├── writing-checker/ ⏳
│   ├── student/ ⏳
│   ├── admin/ ⏳
│   ├── layout.tsx ✅
│   ├── page.tsx ✅ (Landing page)
│   └── globals.css ✅
│
├── components/
│   ├── ui/ ✅ (shadcn components)
│   ├── layout/ ✅ (Navbar, Footer)
│   ├── home/ ✅ (Hero, Stats, Courses, Testimonials)
│   ├── courses/ ⏳
│   ├── mock-test/ ⏳
│   ├── essay-bank/ ⏳
│   ├── dashboard/ ⏳
│   └── shared/ ✅ (ThemeToggle)
│
├── lib/
│   ├── mock-data/ ✅
│   │   ├── courses.ts (5 courses)
│   │   ├── essays.ts (30 essays)
│   │   ├── mock-tests.ts (3 tests)
│   │   ├── testimonials.ts (10 testimonials)
│   │   └── instructors.ts (5 instructors)
│   ├── utils/ ✅
│   │   ├── localStorage.ts
│   │   ├── band-calculator.ts
│   │   ├── lockdown-browser.ts
│   │   └── ai-feedback-generator.ts
│   ├── constants.ts ✅
│   └── utils.ts ✅
│
├── store/ ✅
│   ├── authStore.ts
│   ├── courseStore.ts
│   └── testStore.ts
│
├── hooks/ ✅
│   ├── useAuth.ts
│   ├── useEnrollment.ts
│   ├── useTestTimer.ts
│   └── useLockdown.ts
│
├── types/ ✅
│   ├── user.ts
│   ├── course.ts
│   ├── test.ts
│   ├── essay.ts
│   └── index.ts
│
└── Configuration Files ✅
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.ts
    ├── next.config.js
    └── postcss.config.js
```

## 🎯 How to Complete Remaining Pages

All data structures, utilities, and state management are ready. To implement remaining pages:

### Example: Course Detail Page

```typescript
// app/courses/[id]/page.tsx
'use client'

import { courses } from '@/lib/mock-data/courses'
import { useEnrollment } from '@/hooks/useEnrollment'
import { Button } from '@/components/ui/button'
// ... implement UI using existing data

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = courses.find(c => c.id === params.id)
  const { enrollInCourse, checkEnrollment } = useEnrollment()

  const handleEnroll = () => {
    enrollInCourse(params.id)
    // Show payment modal (demo)
  }

  return (
    // Render course details, lessons, enrollment button
  )
}
```

### Example: Mock Test Page

```typescript
// app/mock-test/[testId]/page.tsx
'use client'

import { LockdownBrowser } from '@/components/mock-test/LockdownBrowser'
import { useTestTimer } from '@/hooks/useTestTimer'
import { useLockdown } from '@/hooks/useLockdown'
// ... implement test interface

export default function MockTestPage({ params }: { params: { testId: string } }) {
  // Use existing hooks and utilities
  const { timeRemaining } = useTestTimer()
  const { violationCount, shouldAutoSubmit } = useLockdown(params.testId)

  // Render test questions, timer, violation warnings
}
```

## 🧪 Testing the Platform

### 1. Landing Page
- Visit `http://localhost:3000`
- Check hero section, stats, courses, testimonials
- Test dark mode toggle
- Verify responsive design (resize browser)

### 2. Authentication
- Click "Login" → Use `student@test.com`
- Check localStorage in DevTools (Application tab)
- Login as `admin@test.com` to test admin role
- Register new account
- Logout and verify session cleared

### 3. Courses
- Navigate to `/courses`
- Browse all 5 courses
- View course cards with details
- Check responsive grid layout

### 4. Data Persistence
- Open DevTools → Application → Local Storage
- Check keys: `ielts_user`, `ielts_enrollments`, etc.
- Data persists across page refreshes

### 5. Lockdown Browser (When Implemented)
Desktop:
- Enter fullscreen automatically
- Try right-click → Blocked
- Try Ctrl+C → Blocked
- Switch tab → Warning
- 3 violations → Auto-submit

Mobile (Android/iOS):
- Test fullscreen behavior
- Verify tab switch detection
- Check violation counting

## 🎨 Design System

### Colors
- **Primary:** Blue (#1E40AF, #3B82F6) - IELTS brand
- **Background:** White (light) / Dark (dark mode)
- **Accent:** Secondary blue
- **Success/Error:** Green/Red for feedback

### Typography
- **Font:** Inter (Google Fonts)
- **Headings:** Bold, large sizes
- **Body:** Regular, readable sizes

### Breakpoints
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 📊 Mock Data Overview

### Courses (5)
1. Complete Preparation (Band 7.0+) - 15,000 BDT
2. Writing Masterclass (Band 8.0+) - 8,000 BDT
3. Speaking Excellence (Band 7.0+) - 6,000 BDT
4. Listening & Reading Pro (Band 8.0+) - 7,000 BDT
5. Fast Track 4 Weeks (Band 7.5+) - 12,000 BDT

### Essays (30)
- Topics: Education, Environment, Technology, Health, Society, Culture, Economy, Government
- Band Scores: 7.0 - 9.0
- Types: Task 1 & Task 2
- Includes vocabulary highlights and analysis

### Mock Tests (3)
1. Full IELTS Academic Test (165 min)
2. Listening Focus (40 min)
3. Reading Focus (60 min)

## 🚀 Deployment (Optional)

### Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Production:**
   ```bash
   vercel --prod
   ```

### Alternative: Netlify, AWS Amplify, etc.
- Build command: `npm run build`
- Output directory: `.next`
- Node version: 18+

## 🔑 Key Features to Highlight

### 1. Lockdown Browser (Unique Feature)
- **Desktop:** Full keyboard/mouse control
- **Mobile:** Best-effort tab detection
- **Violation System:** 3-strike rule with auto-submit
- **APIs Used:**
  - `requestFullscreen()` / `webkitRequestFullscreen()`
  - `visibilitychange` event
  - `fullscreenchange` event
  - Clipboard event blocking

### 2. Band Score Calculator
- Listening/Reading: Based on correct answers
- Writing/Speaking: Random demo scores (5.5-8.5)
- Overall: Average of all 4 modules
- Rounded to nearest 0.5

### 3. AI Writing Feedback
- Random but realistic scores
- Grammar, Vocabulary, Coherence analysis
- Personalized suggestions
- Band score estimation

## 📝 localStorage Schema

```typescript
// Keys and data structures
'ielts_user' -> {
  id: string
  email: string
  name: string
  role: 'student' | 'admin'
  createdAt: string
}

'ielts_enrollments' -> [{
  id: string
  userId: string
  courseId: string
  enrolledAt: string
  progress: number (0-100)
  completedLessons: string[]
}]

'ielts_test_results' -> [{
  id: string
  userId: string
  testId: string
  answers: TestAnswer[]
  score: { listening, reading, writing, speaking, overall }
  bandScore: { ... }
  completedAt: string
  violations: number
}]

'ielts_test_violations' -> {
  [testId]: [{
    id: string
    testId: string
    type: 'tab-switch' | 'fullscreen-exit' | ...
    timestamp: string
  }]
}

'ielts_current_test' -> {
  testId: string
  answers: TestAnswer[]
  timeRemaining: number
}

'ielts_test_answers_{testId}' -> {
  answers: TestAnswer[]
  timeRemaining: number
}
```

## 🐛 Known Limitations

1. **No Real Backend:** All data is localStorage-based (demo only)
2. **Mock Authentication:** Any password works (for demo purposes)
3. **AI Feedback:** Randomized, not real AI analysis
4. **Mobile Lockdown:** Limited fullscreen support on iOS Safari
5. **No Persistence Across Devices:** Data is browser-specific

## 🔮 Future Enhancements

If extending with a real backend:

1. **Backend API:**
   - Next.js API routes or separate backend (Node.js/Python)
   - Database (PostgreSQL, MongoDB)
   - Real authentication (JWT, OAuth)

2. **Advanced Features:**
   - Real AI writing analysis (OpenAI API)
   - Video lesson streaming
   - Live speaking practice with tutors
   - Payment gateway integration (bKash, Nagad, Rocket APIs)
   - Email notifications
   - Progress reports (PDF generation)

3. **Enhanced Security:**
   - Server-side lockdown verification
   - Webcam proctoring
   - Screenshot detection

## 🤝 Contributing

This is a demo project. To extend it:

1. Fork the repository
2. Create feature branch
3. Implement remaining pages using existing data structures
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - Free to use and modify

## 👥 Support

For questions or issues:
- Email: support@ieltsplatform.com (demo)
- GitHub Issues: [Create an issue](https://github.com/yourusername/ielts-platform/issues)

---

**Built with ❤️ for IELTS learners worldwide**

## Quick Start Checklist

- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Visit `http://localhost:3000`
- [ ] Test login (student@test.com)
- [ ] Check dark mode toggle
- [ ] Browse courses page
- [ ] Check localStorage in DevTools
- [ ] Test responsive design (mobile/tablet)
- [ ] Verify all landing page sections load
- [ ] Read through remaining pages to implement

**Estimated Time to Complete All Pages:** 8-12 hours (with data structures ready)

---

🎓 **Start your IELTS preparation journey today!**

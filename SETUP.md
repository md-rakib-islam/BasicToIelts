# 🚀 Quick Setup Guide

## Installation (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to: `http://localhost:3000`

## ✅ What You'll See

### Landing Page
- Modern hero section
- Statistics dashboard
- Featured courses (3 courses)
- Student testimonials
- Fully responsive design

### Login/Register
- Demo credentials work:
  - **Student:** `student@test.com`
  - **Admin:** `admin@test.com`
  - **Password:** anything
- Data saves to localStorage

### Courses Page
- All 5 courses displayed
- Course details, pricing, ratings
- Click "View Details" (page to be implemented)

## 🎨 Test Features

### 1. Dark Mode
Click the sun/moon icon in the navbar to toggle dark mode.

### 2. Responsive Design
Resize your browser to see mobile/tablet layouts:
- **Mobile:** < 768px (hamburger menu)
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

### 3. Authentication
1. Click "Login" in navbar
2. Use `student@test.com` (any password)
3. Click "Login" button
4. You'll be redirected to homepage
5. Navbar now shows "Dashboard" and "Logout"

### 4. localStorage
Open DevTools → Application → Local Storage → `http://localhost:3000`

You should see:
- `ielts_user` - Your logged-in user data

After enrolling in courses (when implemented):
- `ielts_enrollments`
- `ielts_test_results`
- etc.

## 📁 Core Files Created

### Configuration (8 files)
- `package.json` - Dependencies
- `tsconfig.json` - TypeScript config
- `tailwind.config.ts` - Tailwind + theme
- `next.config.js` - Next.js config
- `postcss.config.js` - PostCSS config
- `components.json` - shadcn/ui config
- `.gitignore` - Git ignore rules
- `README.md` - Full documentation

### App Structure (3 pages live)
- `app/page.tsx` - Landing page ✅
- `app/(auth)/login/page.tsx` - Login ✅
- `app/(auth)/register/page.tsx` - Register ✅
- `app/courses/page.tsx` - Course list ✅
- `app/layout.tsx` - Root layout ✅

### Components (12 components)
- **UI:** Button, Card, Input, Textarea, Badge, Progress
- **Layout:** Navbar, Footer
- **Home:** Hero, Stats, CourseHighlights, Testimonials
- **Shared:** ThemeToggle

### Data Layer (Complete)
- **Mock Data:** 5 courses, 30 essays, 3 tests, 10 testimonials, 5 instructors
- **Types:** User, Course, Test, Essay (full TypeScript)
- **Stores:** Auth, Course, Test (Zustand)
- **Hooks:** useAuth, useEnrollment, useTestTimer, useLockdown
- **Utils:** localStorage, band calculator, AI feedback, lockdown browser

## 🔧 Common Issues

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### TypeScript Errors
```bash
# Clear cache and restart
rm -rf .next
npm run dev
```

### Missing Dependencies
```bash
# Reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📊 Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 🎯 Next Steps

### Implement Remaining Pages (8-12 hours)

All data structures and utilities are ready. You just need to create the UI:

#### Priority 1: Course Detail
**File:** `app/courses/[id]/page.tsx`
- Use `courses.find(c => c.id === params.id)`
- Display course info, lessons, instructor
- Add enrollment modal
- Show payment options (demo buttons)

#### Priority 2: Mock Test
**Files:**
- `app/mock-test/page.tsx` - Test selection
- `app/mock-test/[testId]/page.tsx` - Test interface
- `app/mock-test/result/[resultId]/page.tsx` - Results

**Components to create:**
- `LockdownBrowser` - Wraps test interface
- `TestTimer` - Shows countdown
- `QuestionNavigator` - Question grid
- Listening, Reading, Writing, Speaking modules

**Key implementations:**
```typescript
// Start lockdown mode
useEffect(() => {
  lockdownBrowser.initializeLockdown()
  lockdownBrowser.enterFullscreen()

  return () => {
    lockdownBrowser.removeLockdown()
    lockdownBrowser.exitFullscreen()
  }
}, [])

// Handle violations
const { violationCount, shouldAutoSubmit } = useLockdown(testId)

if (shouldAutoSubmit) {
  // Auto-submit test
  submitTest()
}
```

#### Priority 3: Essay Bank
**Files:**
- `app/essay-bank/page.tsx` - List with filters
- `app/essay-bank/[id]/page.tsx` - Essay detail

Use: `allEssays` from `@/lib/mock-data/essays`

#### Priority 4: Writing Checker
**File:** `app/writing-checker/page.tsx`

```typescript
import { generateAIFeedback } from '@/lib/utils/ai-feedback-generator'

const handleCheck = () => {
  const feedback = generateAIFeedback(text, wordCount)
  setResult(feedback)
}
```

#### Priority 5: Dashboards
**Files:**
- `app/student/page.tsx` - Student dashboard
- `app/admin/page.tsx` - Admin dashboard

Use Zustand stores for data:
```typescript
const { enrollments } = useCourseStore()
const { user } = useAuth()

const myEnrollments = enrollments.filter(e => e.userId === user?.id)
```

## 🎨 Component Examples

### Create a Loading Skeleton
```tsx
// components/shared/LoadingSkeleton.tsx
export function LoadingSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-muted rounded w-1/2"></div>
    </div>
  )
}
```

### Create a Dialog Modal
```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Enroll in Course</DialogTitle>
    </DialogHeader>
    {/* Payment options */}
  </DialogContent>
</Dialog>
```

## 📚 Resources

### Documentation
- [Next.js 14 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Zustand](https://zustand-demo.pmnd.rs)
- [Framer Motion](https://www.framer.com/motion)

### Icons
- [Lucide React](https://lucide.dev) - Already installed
- Usage: `import { Icon } from 'lucide-react'`

### Forms
- [React Hook Form](https://react-hook-form.com) - Already installed
- [Zod](https://zod.dev) - Already installed

## 🐛 Debugging Tips

### Check localStorage
```javascript
// DevTools Console
localStorage.getItem('ielts_user')
localStorage.getItem('ielts_enrollments')

// Clear all data
localStorage.clear()
```

### Check Zustand State
```typescript
// In any component
const { user } = useAuth()
console.log('Current user:', user)

const { enrollments } = useCourseStore()
console.log('Enrollments:', enrollments)
```

### Network Tab
- Next.js uses server components by default
- Use `'use client'` directive for client components
- Client components needed for: hooks, events, state

## ✨ Quick Wins

Want to see immediate progress?

### 1. Add a Course Detail Page (30 min)
Copy the structure from `courses/page.tsx` and adapt for single course.

### 2. Create Essay List Page (20 min)
Map over `allEssays` and display in cards with filters.

### 3. Add Writing Checker (15 min)
Just a textarea + button that calls `generateAIFeedback()`.

---

**You're all set! Start building** 🚀

For questions, check the full `README.md` file.

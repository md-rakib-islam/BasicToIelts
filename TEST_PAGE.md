# Testing Instructions

## Server Status
The development server has been restarted cleanly and is now running on:
- **URL:** http://localhost:3000
- **Status:** ✅ Running and compiling successfully

## To Test:

### 1. Clear Browser Cache
- Press `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows/Linux)
- This forces a fresh reload without cache

### 2. Check Home Page
Visit: http://localhost:3000

You should see these sections in order:
1. Hero Section (with "Achieve Your Dream IELTS Band Score")
2. Stats Section
3. Features Section (6 cards: Lockdown Browser, AI Feedback, etc.)
4. How It Works (4 steps)
5. Course Highlights
6. Success Stories
7. Testimonials
8. CTA (Call to Action banner)

### 3. Check Free Resources Dropdown

**Desktop:**
- Look for "Free Resources" menu item (first position, before "Courses")
- Click it to open dropdown
- Should show 4 items:
  - 📖 Reading
  - 🎧 Listening
  - ✍️ Writing
  - 🎤 Speaking

**Mobile:**
- Click hamburger menu
- "Free Resources" section should appear first
- Shows all 4 resource links

### 4. Test Resource Pages

Click each dropdown item to visit:
- /resources/reading
- /resources/listening
- /resources/writing
- /resources/speaking

Each should show:
- Hero section with icon
- Tips/strategies section (4 cards)
- Practice materials section
- CTA button

## If Still Not Working:

### Check Browser Console
1. Open Developer Tools (F12 or Cmd+Option+I)
2. Go to Console tab
3. Look for any red error messages
4. Share the error messages

### Check Network Tab
1. Open Developer Tools
2. Go to Network tab
3. Refresh page (Cmd+R)
4. Look for any failed requests (red items)
5. Check if JavaScript files are loading

## Common Issues:

**Empty Page:**
- Browser caching old version → Hard refresh
- JavaScript error → Check console
- Multiple servers running → Already fixed

**Dropdown Not Showing:**
- Need to click on "Free Resources" text
- Make sure you're on desktop (md breakpoint)
- Check if dropdown-menu component loaded

**Items Not Appearing:**
- Check browser console for errors
- Verify all imports are correct
- Check network tab for failed requests

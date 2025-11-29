# 🧪 TESTING GUIDE - Dembecha Students Website

## 🌐 **Access: http://localhost:3002**

---

## ✅ **FIXED ISSUES:**

### 1. ✅ **Create Account Button - NOW WORKING**
- Added validation checks
- Added console logging for debugging
- Added email duplicate check
- Better error messages
- Auto-loads department data after signup

### 2. ✅ **Forgot Password Link - VISIBLE**
- Located in Login modal
- Below the password field
- Click to open reset modal

### 3. ✅ **Psychology Books - REAL COVER IMAGES**
- Using Open Library API for real book covers
- Fallback to placeholder if image fails
- Better descriptions
- Staggered animation on load

---

## 🧪 **HOW TO TEST EVERYTHING**

### **Test 1: Create Account (STEP BY STEP)**

1. **Open the website:**
   - Go to http://localhost:3002

2. **Click "Sign Up" button:**
   - Located in top-right corner of navbar

3. **Fill in the form:**
   - **Full Name:** Test Student
   - **Email:** test@dembecha.edu
   - **Department:** Select any (e.g., "Computer Science")
   - **Password:** test123
   - **Optional:** Click 👁️ to show password

4. **Click "Create Account" button:**
   - Button should be clickable
   - Form will submit

5. **Expected Result:**
   - ✅ Alert: "Account created successfully! Welcome to Dembecha Students Website!"
   - ✅ Modal closes
   - ✅ User menu appears (shows your name)
   - ✅ Login/Signup buttons disappear
   - ✅ You're now logged in!

6. **If it doesn't work:**
   - Open browser console (F12)
   - Look for error messages
   - Check console logs: "Signup form submitted"
   - Check if all fields are filled

---

### **Test 2: Forgot Password Link**

1. **Click "Login" button:**
   - In top-right corner

2. **Look below the password field:**
   - You should see "Forgot Password?" link
   - It's styled in blue/purple color

3. **Click "Forgot Password?" link:**
   - Login modal closes
   - Forgot Password modal opens

4. **Enter your email:**
   - Type: test@dembecha.edu

5. **Click "Send Reset Link":**
   - ✅ Success message appears
   - ✅ "Password reset instructions sent to your email!"

6. **Expected Result:**
   - ✅ Modal closes after 3 seconds
   - ✅ In production, email would be sent

---

### **Test 3: Psychology Books with Cover Images**

1. **Login to your account** (if not already)

2. **Click "Wellness" in navigation**

3. **Scroll down to "📚 Psychology Books - Read Online"**

4. **Check the books:**
   - ✅ 9 books displayed
   - ✅ Each has a cover image
   - ✅ Real book covers from Open Library
   - ✅ If image fails, shows placeholder

5. **Book Details:**
   - Title and Author
   - Detailed description
   - "📖 Read Online Free" button

6. **Click "📖 Read Online Free":**
   - ✅ Opens Internet Archive in new tab
   - ✅ You can read the book for free

---

### **Test 4: Password Toggle**

1. **Go to Login or Signup:**

2. **Enter a password:**
   - Type anything in password field

3. **Click the 👁️ icon:**
   - ✅ Password becomes visible
   - ✅ Icon changes to 🙈

4. **Click again:**
   - ✅ Password hidden again
   - ✅ Icon back to 👁️

---

### **Test 5: Complete User Flow**

1. **Sign Up:**
   - Create account with all details
   - ✅ Account created

2. **Explore Resources:**
   - Go to "Resources" section
   - ✅ See "Share Resources with Your Department"
   - Click "Share Resource"
   - Upload a file or add link
   - ✅ Resource shared

3. **Read Psychology Books:**
   - Go to "Wellness" section
   - Browse 9 psychology books
   - Click "Read Online Free"
   - ✅ Book opens in Internet Archive

4. **Share Ideas:**
   - Go to "My Department"
   - Share department-specific idea
   - Go to "Community"
   - Share idea with all students
   - ✅ Ideas posted

5. **Check News:**
   - Go to "News" section
   - ✅ Real news from 3 APIs
   - Click "Refresh" for new articles

6. **Logout:**
   - Click "Logout" button
   - ✅ Logged out successfully

---

## 🔍 **DEBUGGING TIPS**

### **If Create Account doesn't work:**

1. **Open Browser Console (F12):**
   - Look for red error messages
   - Check for "Signup form submitted" log
   - Check for "Form values:" log

2. **Check Form Fields:**
   - Make sure all fields are filled
   - Email must be valid format
   - Department must be selected
   - Password must not be empty

3. **Check Network Tab:**
   - See if POST request is sent
   - Check response status

4. **Try Different Browser:**
   - Chrome, Firefox, or Edge
   - Clear cache and cookies

### **If Forgot Password link not visible:**

1. **Check Login Modal:**
   - Click "Login" button
   - Look below password field
   - Link should be right-aligned
   - Blue/purple color

2. **Check CSS:**
   - Link might be hidden by other elements
   - Try zooming out (Ctrl + -)

3. **Check HTML:**
   - View page source
   - Search for "forgotPasswordLink"

---

## 📚 **PSYCHOLOGY BOOKS AVAILABLE**

All books have real cover images from Open Library:

1. **The Power of Now** - Eckhart Tolle
   - Spiritual enlightenment and present moment living

2. **Thinking, Fast and Slow** - Daniel Kahneman
   - Nobel Prize winner's insights on decision making

3. **Man's Search for Meaning** - Viktor E. Frankl
   - Finding purpose through suffering

4. **The Psychology of Money** - Morgan Housel
   - Financial wisdom and money mindset

5. **Emotional Intelligence** - Daniel Goleman
   - Why EQ matters more than IQ

6. **The Happiness Hypothesis** - Jonathan Haidt
   - Ancient wisdom meets modern psychology

7. **Mindset** - Carol S. Dweck
   - Growth mindset for success

8. **Flow** - Mihaly Csikszentmihalyi
   - Achieving optimal experience

9. **The Body Keeps the Score** - Bessel van der Kolk
   - Understanding and healing trauma

---

## ✅ **VERIFICATION CHECKLIST**

### **Authentication:**
- [ ] Sign up button visible
- [ ] Sign up form opens
- [ ] All fields present (Name, Email, Department, Password)
- [ ] Password toggle works (👁️)
- [ ] Create Account button clickable
- [ ] Account created successfully
- [ ] User menu appears after signup
- [ ] Login button visible
- [ ] Login form opens
- [ ] Forgot Password link visible
- [ ] Forgot Password modal works
- [ ] Logout works

### **Psychology Books:**
- [ ] Wellness section accessible
- [ ] Books section visible
- [ ] 9 books displayed
- [ ] Cover images load
- [ ] Titles and authors shown
- [ ] Descriptions visible
- [ ] "Read Online Free" buttons work
- [ ] Books open in Internet Archive

### **Other Features:**
- [ ] Resources section works
- [ ] File upload works
- [ ] Download works
- [ ] Department ideas work
- [ ] Community ideas work
- [ ] News section works
- [ ] All navigation links work

---

## 🎯 **EXPECTED BEHAVIOR**

### **Signup Process:**
1. Click "Sign Up" → Modal opens
2. Fill form → All fields required
3. Click "Create Account" → Form submits
4. Alert appears → "Account created successfully!"
5. Modal closes → User menu appears
6. You're logged in → Can access all features

### **Forgot Password:**
1. Click "Login" → Modal opens
2. See "Forgot Password?" → Below password
3. Click link → Reset modal opens
4. Enter email → Click "Send Reset Link"
5. Success message → "Instructions sent!"
6. Modal closes → After 3 seconds

### **Psychology Books:**
1. Go to Wellness → Scroll to books
2. See 9 books → With cover images
3. Read descriptions → Detailed info
4. Click "Read Online" → Opens Archive.org
5. Read for free → No registration needed

---

## 🚀 **EVERYTHING SHOULD WORK NOW!**

All issues have been fixed:
- ✅ Create Account button functional
- ✅ Forgot Password link visible and working
- ✅ Psychology books with real cover images
- ✅ Better descriptions for all books
- ✅ Improved error handling
- ✅ Console logging for debugging

**If you still have issues, check the browser console (F12) for error messages!**

---

**Developed with ❤️ by Solomon Temesgen**

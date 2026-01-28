# 🚀 Intelligent Registration System - Complete Guide

## 📋 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation & Running

1. **Install Dependencies**
```bash
npm install
```

2. **Install Playwright Browsers**
```bash
npx playwright install chromium
```

3. **Open the Registration Form**
   - Simply open `index.html` in your browser
   - Or use Live Server extension in VS Code

4. **Run Automation Tests**

**Run all tests (headless mode):**
```bash
npm test
```

**Run tests with browser visible:**
```bash
npm run test:headed
```

**Run tests with UI mode (interactive):**
```bash
npm run test:ui
```

**View test report:**
```bash
npm run test:report
```

---

## 🎯 Test Scenarios

### ✅ Flow A: Negative Scenario
**File:** `tests/negative-scenario.spec.js`

**What it tests:**
- Missing required field (Last Name)
- Error message display
- Field highlighting
- Form validation

**Expected Result:**
- ❌ Error message: "Last name is required"
- 🔴 Last Name field highlighted in red
- 📸 Screenshot: `screenshots/error-state.png`

---

### ✅ Flow B: Positive Scenario
**File:** `tests/positive-scenario.spec.js`

**What it tests:**
- Complete form submission
- All fields filled correctly
- Password matching
- Success message
- Form reset

**Expected Result:**
- ✅ Success message: "Registration Successful!"
- 🔄 Form fields cleared
- 💾 Data saved to localStorage
- 📸 Screenshot: `screenshots/success-state.png`

---

### ✅ Flow C: Form Logic Validation
**File:** `tests/logic-validation.spec.js`

**What it tests:**
1. **Cascading Dropdowns**
   - Country selection enables States
   - State selection enables Cities
   - Changing Country resets State & City

2. **Password Strength**
   - Weak: "weak" → Red indicator
   - Medium: "Medium123" → Orange indicator
   - Strong: "Strong@Pass123!" → Green indicator

3. **Password Mismatch**
   - Different passwords → Error message
   - Matching passwords → Error cleared

4. **Submit Button Logic**
   - Disabled when required fields empty
   - Enabled when all required fields filled
   - Disabled when Terms unchecked

**Expected Result:**
- ✅ All dynamic behaviors work correctly
- 📸 Screenshot: `screenshots/logic-validation.png`

---

## 📁 Project Structure

```
Frugal Testing/
├── index.html              # Main registration form
├── styles.css              # Premium dark theme styling
├── script.js               # Form validation & logic
├── package.json            # Dependencies
├── playwright.config.js    # Test configuration
├── tests/
│   ├── negative-scenario.spec.js
│   ├── positive-scenario.spec.js
│   └── logic-validation.spec.js
├── screenshots/            # Auto-generated screenshots
│   ├── error-state.png
│   ├── success-state.png
│   └── logic-validation.png
└── playwright-report/      # Test reports (auto-generated)
```

---

## 🎨 Features Implemented

### ✨ UI/UX Features
- 🌙 Modern dark theme with glassmorphism
- 🎨 Gradient accents and smooth animations
- 📱 Fully responsive design
- ⚡ Real-time validation feedback
- 🔒 Password strength meter
- 👁️ Password visibility toggle
- ✅ Inline error messages
- 🎯 Global error/success notifications

### 🔐 Validation Features
- ✅ Required field validation
- 📧 Email format validation
- 🚫 Disposable email blocking
- 📞 Phone number validation
- 🌍 Country code validation
- 🔑 Password strength checking
- 🔄 Password match validation
- 📜 Terms & Conditions requirement

### 🌍 Location Features
- 🗺️ Cascading Country → State → City dropdowns
- 🌎 5 countries with states/cities
- 🔄 Dynamic dropdown updates
- ✅ Proper enable/disable logic

---

## 🧪 How Automation Works

### Step-by-Step Explanation

#### 1. **Test Setup**
```javascript
const filePath = 'file://' + path.join(process.cwd(), 'index.html');
await page.goto(filePath);
```
- Opens the HTML file in a browser
- Playwright controls the browser programmatically

#### 2. **Page Verification**
```javascript
const url = page.url();
const title = await page.title();
console.log(`Page URL: ${url}`);
console.log(`Page Title: ${title}`);
```
- Captures and logs page information
- Verifies page loaded correctly

#### 3. **Form Interaction**
```javascript
await page.fill('#firstName', 'John');
await page.check('input[name="gender"][value="male"]');
await page.selectOption('#country', 'United States');
```
- Fills text inputs
- Checks radio buttons/checkboxes
- Selects dropdown options

#### 4. **Validation Checks**
```javascript
const errorMessage = await page.locator('#lastNameError').textContent();
expect(errorMessage).toContain('Last name is required');
```
- Reads error messages
- Asserts expected values
- Validates UI state

#### 5. **Screenshot Capture**
```javascript
await page.screenshot({ 
  path: 'screenshots/error-state.png',
  fullPage: true 
});
```
- Captures full page screenshot
- Saves to screenshots folder
- Documents test state

---

## 📸 Screenshots

After running tests, check the `screenshots/` folder:

1. **error-state.png** - Shows validation errors
2. **success-state.png** - Shows success message
3. **logic-validation.png** - Shows form logic testing

---

## 🎥 Video Recording

Playwright automatically records videos for failed tests:
- Location: `test-results/`
- Format: WebM
- Includes full test execution

---

## 📊 Test Reports

After running tests:
```bash
npm run test:report
```

Opens an interactive HTML report showing:
- ✅ Passed tests
- ❌ Failed tests
- ⏱️ Execution time
- 📸 Screenshots
- 🎥 Videos (for failures)
- 📝 Detailed logs

---

## 🔍 Validation Rules Reference

### Required Fields
- First Name ✅
- Last Name ✅
- Email ✅
- Phone Number ✅
- Gender ✅
- Terms & Conditions ✅

### Optional Fields
- Age
- Address
- Country
- State
- City
- Password
- Confirm Password

### Email Validation
- Must be valid format
- Cannot use disposable domains:
  - tempmail.com
  - throwaway.email
  - 10minutemail.com
  - guerrillamail.com
  - mailinator.com
  - And more...

### Phone Validation
- Minimum 10 digits
- Must match country code if country selected:
  - 🇺🇸 United States: +1
  - 🇮🇳 India: +91
  - 🇬🇧 United Kingdom: +44
  - 🇨🇦 Canada: +1
  - 🇦🇺 Australia: +61

### Password Strength
- **Weak:** < 8 chars, no complexity
- **Medium:** 8+ chars, some complexity
- **Strong:** 12+ chars, uppercase, lowercase, numbers, symbols

---

## 🐛 Troubleshooting

### Tests failing?
1. Make sure `index.html` exists in the project root
2. Run `npm install` to install dependencies
3. Run `npx playwright install chromium` to install browser

### Form not loading?
1. Check browser console for errors
2. Ensure all files (HTML, CSS, JS) are in the same folder
3. Try opening in a different browser

### Screenshots not appearing?
1. Tests create `screenshots/` folder automatically
2. Check `test-results/` for additional artifacts
3. Run tests with `--headed` flag to see what's happening

---

## 💡 Tips for Testing

1. **Watch tests run:**
   ```bash
   npm run test:headed
   ```

2. **Debug specific test:**
   ```bash
   npx playwright test negative-scenario --headed --debug
   ```

3. **Run single test file:**
   ```bash
   npx playwright test positive-scenario
   ```

4. **Generate code:**
   ```bash
   npx playwright codegen file://$(pwd)/index.html
   ```

---

## 🎓 Learning Resources

- [Playwright Documentation](https://playwright.dev)
- [HTML Forms Guide](https://developer.mozilla.org/en-US/docs/Learn/Forms)
- [JavaScript Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)

---

## ✅ Checklist

- [x] Registration form with all required fields
- [x] Client-side validation
- [x] Password strength meter
- [x] Cascading dropdowns
- [x] Disposable email blocking
- [x] Country code validation
- [x] Premium UI/UX design
- [x] Responsive layout
- [x] Automation Flow A (Negative)
- [x] Automation Flow B (Positive)
- [x] Automation Flow C (Logic)
- [x] Screenshot capture
- [x] Detailed logging
- [x] Test reports

---

**Built with ❤️ for Frugal Testing**

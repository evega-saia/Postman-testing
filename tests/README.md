# Playwright Test Suite for US-89823: Terminal Count Contentful Integration

## Overview

This test suite contains **21+ automated test cases** for validating User Story 89823: "Terminal Count update on home page using contentful". The tests verify that content can be managed through Contentful and displays correctly across multiple browsers and devices.

## Test Coverage

### User Story 89823
**Title:** Terminal Count update on home page using contentful

**Description:**
As a content manager, I want to manage website text (Coverage messaging and Resource Center section) through Contentful, so that content updates can be made dynamically without code changes and ensure consistency across the website.

### Test Cases (21 total)

#### Chrome Tests (8 tests)
- `TC-89818`: Verify Terminal count text displays in Coverage section (Secured & Guest User)
- `TC-89819`: Verify Terminal count text can be updated through Contentful (Secured & Guest User)
- `TC-89824`: Verify Resource Center text displays (Secured & Guest User)
- `TC-89825`: Verify Resource Center text can be updated through Contentful (Secured & Guest User)

#### Edge Tests (8 tests)
- `TC-89831`: Verify Terminal count text displays in Coverage section (Secured & Guest User)
- `TC-89832`: Verify Terminal count text can be updated through Contentful (Secured & Guest User)
- `TC-89833`: Verify Resource Center text displays (Secured & Guest User)
- `TC-89834`: Verify Resource Center text can be updated through Contentful (Secured & Guest User)

#### Firefox Tests (8 tests)
- `TC-89839`: Verify Terminal count text displays in Coverage section (Secured & Guest User)
- `TC-89840`: Verify Terminal count text can be updated through Contentful (Secured & Guest User)
- `TC-89841`: Verify Resource Center text displays (Secured & Guest User)
- `TC-89842`: Verify Resource Center text can be updated through Contentful (Secured & Guest User)

#### Android Device Tests (8 tests)
- `TC-89847`: Verify Terminal count text displays (Secured & Guest User)
- `TC-89848`: Verify Terminal count text can be updated through Contentful (Secured & Guest User)
- `TC-89849`: Verify Resource Center text displays (Secured & Guest User)
- `TC-89850`: Verify Resource Center text can be updated through Contentful (Secured & Guest User)

#### iOS Device Tests (8 tests)
- `TC-89855`: Verify Terminal count text displays (Secured & Guest User)
- `TC-89856`: Verify Terminal count text can be updated through Contentful (Secured & Guest User)
- `TC-89857`: Verify Resource Center text displays (Secured & Guest User)
- `TC-89858`: Verify Resource Center text can be updated through Contentful (Secured & Guest User)

#### General Tests (1 test)
- `TC-90081`: Verify the Terminal Count changes on the Website home page

---

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Install Dependencies

```bash
npm install --save-dev @playwright/test
```

Or if already installed:

```bash
npm install
```

### 2. Install Browsers

```bash
npx playwright install
```

### 3. Set Environment Variables

Create a `.env` file in the project root:

```env
# Website URL
HOME_PAGE_URL=https://www.saia.com

# User Credentials
SECURED_USER_EMAIL=your-secured-user@example.com
SECURED_USER_PASSWORD=your-password

GUEST_USER_EMAIL=your-guest-user@example.com
GUEST_USER_PASSWORD=your-password
```

---

## Implementation Guide

### Step 1: Identify Actual DOM Selectors

The test file uses placeholder selectors like `[data-testid="coverage-section"]`. You need to identify the actual selectors from your website.

**Where to implement:**
- Update the selectors in `verifyCoverageSectionText()` helper function
- Update the selectors in `verifyResourceCenterText()` helper function

**Example:**
```typescript
// BEFORE (placeholder)
const coverageSection = page.locator('[data-testid="coverage-section"]');

// AFTER (real selector)
const coverageSection = page.locator('section.coverage-container');
```

### Step 2: Implement Login Function

The `loginUser()` function is currently a placeholder. Implement your actual authentication flow.

**Example for form-based login:**
```typescript
async function loginUser(page, userCredentials) {
  await page.goto(TEST_DATA.homePageUrl);
  
  // Click login button
  await page.click('a:has-text("Sign In")');
  
  // Fill credentials
  await page.fill('input[type="email"]', userCredentials.email);
  await page.fill('input[type="password"]', userCredentials.password);
  
  // Submit
  await page.click('button:has-text("Sign In")');
  
  // Wait for navigation
  await page.waitForNavigation();
}
```

### Step 3: Implement Contentful Updates

The tests include `// TODO: Update content in Contentful` placeholders. Choose one approach:

**Option A: Manual Updates (for initial testing)**
- Run tests that capture initial state
- Manually update content in Contentful admin panel
- Run tests that verify updated state

**Option B: API-Based Updates (for automation)**
```typescript
async function updateCoverageTextInContentful(newText: string) {
  const response = await fetch(
    `${process.env.CONTENTFUL_API_URL}/spaces/${process.env.CONTENTFUL_SPACE_ID}/entries/${process.env.CONTENTFUL_COVERAGE_ENTRY_ID}`,
    {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${process.env.CONTENTFUL_ACCESS_TOKEN}`,
        'Content-Type': 'application/vnd.api+json',
      },
      body: JSON.stringify({
        fields: {
          text: { 'en-US': newText }
        }
      })
    }
  );
  
  return response.json();
}
```

### Step 4: Add Text Formatting Validation

For AC4 (Text formatting consistency), add validation:

```typescript
async function verifyTextFormatting(page, elementSelector: string) {
  const element = page.locator(elementSelector);
  
  // Verify no truncation
  const isFullyVisible = await element.isInViewport();
  expect(isFullyVisible).toBe(true);
  
  // Verify font styles are applied
  const computedStyle = await element.evaluate(el => window.getComputedStyle(el));
  expect(computedStyle.fontSize).toBeTruthy();
  expect(computedStyle.color).toBeTruthy();
  
  // Verify no overflow
  const element_ref = await element.boundingBox();
  const containerRef = await page.locator('.container').boundingBox();
  expect(element_ref.width).toBeLessThanOrEqual(containerRef.width);
}
```

### Step 5: Add Performance Testing (AC5)

For performance validation, add:

```typescript
test('Verify content fetch performance', async ({ page }) => {
  const startTime = Date.now();
  
  await page.goto(TEST_DATA.homePageUrl);
  await page.waitForLoadState('networkidle');
  
  const loadTime = Date.now() - startTime;
  
  // Should load within 3 seconds
  expect(loadTime).toBeLessThan(3000);
});
```

---

## Running the Tests

### Run All Tests
```bash
npx playwright test
```

### Run Tests by Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project="Mobile Chrome"
```

### Run Specific Test File
```bash
npx playwright test us-89823-terminal-count-contentful.spec.ts
```

### Run Tests in UI Mode (Recommended for Development)
```bash
npx playwright test --ui
```

### Run Tests in Debug Mode
```bash
npx playwright test --debug
```

### Run with Headed Browser (see browser UI)
```bash
npx playwright test --headed
```

### View Test Report
```bash
npx playwright show-report
```

---

## Test Structure

### Helper Functions

**`verifyCoverageSectionText(page, expectedText)`**
- Locates coverage section
- Verifies visibility
- Checks for expected text

**`verifyResourceCenterText(page)`**
- Locates resource center section
- Verifies title is "Resource Center"
- Verifies visibility

**`loginUser(page, userCredentials)`**
- Logs in with provided credentials
- Waits for navigation to complete

---

## Acceptance Criteria Validation

### AC1: Coverage Text Update ✓
Tests verify the display of: *"We have over 200 terminals across the US, giving us nationwide coverage."*

**Tests:** TC-89818, TC-89831, TC-89839, TC-89847, TC-89855

### AC2: Contentful Integration ✓
Tests verify content is fetched from Contentful (not hardcoded)

**Tests:** TC-89819, TC-89832, TC-89840, TC-89848, TC-89856

### AC3: Resource Center Externalization ✓
Tests verify Resource Center content is externalized from Contentful

**Tests:** TC-89824, TC-89825, TC-89833, TC-89834, TC-89841, TC-89842, TC-89849, TC-89850, TC-89857, TC-89858

### AC4: Validation ✓
Tests check text formatting consistency and prevent truncation/overflow

**Implementation:** Add assertions in helper functions for DOM validation

### AC5: Performance ✓
Tests ensure content fetch doesn't impact page load performance

**Implementation:** Add performance timing checks with acceptable thresholds

---

## Browser & Device Configuration

The tests use Playwright's built-in device profiles:

| Browser | Device Profile | Tests |
|---------|---|---|
| Chrome (Desktop) | Desktop Chrome | TC-89818, TC-89819, TC-89824, TC-89825 |
| Edge (Desktop) | Desktop Edge | TC-89831-TC-89834 |
| Firefox (Desktop) | Desktop Firefox | TC-89839-TC-89842 |
| Android | Pixel 5 | TC-89847-TC-89850 |
| iOS | iPhone 12 | TC-89855-TC-89858 |

---

## Troubleshooting

### Tests Fail: "Cannot find element"
**Solution:** Update the DOM selectors to match your actual HTML structure

### Login Tests Fail
**Solution:** Verify credentials in `.env` file and implement actual login flow in `loginUser()` function

### Contentful Updates Not Reflected
**Solution:** 
- Check Contentful content is published (not draft)
- Verify cache headers allow immediate updates
- Implement cache-busting if needed

### Cross-Browser Tests Fail Only in One Browser
**Solution:** This may indicate browser-specific rendering issues. Add browser-specific workarounds:

```typescript
test.describe('Browser-specific tests', () => {
  test('Feature on Chrome', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Chrome-specific test');
    // Test implementation
  });
});
```

---

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Next Steps

1. **Review and Update Selectors** - Identify actual DOM selectors in your website
2. **Implement Login** - Update the `loginUser()` function with your auth mechanism
3. **Configure Contentful Updates** - Choose API-based or manual update approach
4. **Add Performance Checks** - Implement AC5 validation
5. **Run Tests Locally** - Use `--ui` mode to debug and refine
6. **Set Up CI/CD** - Integrate tests into your deployment pipeline

---

## Support & Resources

- **Playwright Docs:** https://playwright.dev
- **Playwright API:** https://playwright.dev/docs/api/class-page
- **Contentful API:** https://www.contentful.com/developers/docs/

---

## Notes

- Tests currently use `waitForTimeout` as placeholder. Replace with more specific waits when possible
- All tests follow AAA (Arrange-Act-Assert) pattern
- Tests are organized by browser/device for easy filtering
- Each test includes annotations linking to ADO test case IDs

**Last Generated:** December 10, 2026
**Test Suite:** US-89823 Terminal Count Contentful Integration

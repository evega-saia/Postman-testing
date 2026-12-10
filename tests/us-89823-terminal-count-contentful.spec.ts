import { test, expect, devices } from '@playwright/test';

/**
 * User Story 89823: Terminal Count update on home page using contentful
 * 
 * Description:
 * As a content manager, I want to manage website text (Coverage messaging and Resource 
 * Center section) through Contentful, so that content updates can be made dynamically 
 * without code changes and ensure consistency across the website.
 * 
 * Acceptance Criteria:
 * - AC1: Coverage Text displays "We have over 200 terminals across the US, giving us nationwide coverage."
 * - AC2: Contentful Integration retrieves coverage text from Contentful entry
 * - AC3: Resource Center content is externalized from Contentful (Title, Description)
 * - AC4: Text formatting remains consistent with UI design, no truncation/overflow
 * - AC5: Content fetch from Contentful doesn't impact page load performance
 */

// Shared test data
const TEST_DATA = {
  homePageUrl: process.env.HOME_PAGE_URL || 'https://www.saia.com',
  expectedCoverageText: 'We have over 200 terminals across the US, giving us nationwide coverage.',
  expectedResourceCenterTitle: 'Resource Center',
  contentfulTimeout: 5000,
};

// Shared user credentials
const USERS = {
  securedUser: {
    email: process.env.SECURED_USER_EMAIL || 'secured@example.com',
    password: process.env.SECURED_USER_PASSWORD || 'password123',
  },
  guestUser: {
    email: process.env.GUEST_USER_EMAIL || 'guest@example.com',
    password: process.env.GUEST_USER_PASSWORD || 'password123',
  },
};

// Helper function to verify coverage section text
async function verifyCoverageSectionText(page, expectedText: string) {
  // TODO: Implement selector based on actual DOM structure
  const coverageSection = page.locator('[data-testid="coverage-section"]');
  const coverageText = page.locator('[data-testid="coverage-text"]');
  
  await expect(coverageSection).toBeVisible();
  await expect(coverageText).toContainText(expectedText);
}

// Helper function to verify resource center section text
async function verifyResourceCenterText(page) {
  // TODO: Implement selector based on actual DOM structure
  const resourceCenterSection = page.locator('[data-testid="resource-center-section"]');
  const resourceCenterTitle = page.locator('[data-testid="resource-center-title"]');
  
  await expect(resourceCenterSection).toBeVisible();
  await expect(resourceCenterTitle).toContainText(TEST_DATA.expectedResourceCenterTitle);
}

// Helper function to login user
async function loginUser(page, userCredentials) {
  // TODO: Implement actual login flow
  // This is a placeholder that should be updated with actual login mechanism
  await page.goto(TEST_DATA.homePageUrl);
  
  // Example implementation (update based on actual authentication)
  // const loginButton = page.locator('[data-testid="login-button"]');
  // await loginButton.click();
  // const emailInput = page.locator('input[type="email"]');
  // const passwordInput = page.locator('input[type="password"]');
  // await emailInput.fill(userCredentials.email);
  // await passwordInput.fill(userCredentials.password);
  // await page.locator('button:has-text("Sign In")').click();
}

// ============================================================================
// CHROME TESTS
// ============================================================================

test.describe('US-89823 Chrome Tests', () => {
  test.use({ ...devices['Desktop Chrome'] });

  test('[TC-89818] (Chrome) Verify Terminal count text displays in Coverage section - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89818
    // Verify on Home page Terminal count text should get display under Coverage section (Secured and Guest User)
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89818',
    });
    
    // Arrange
    await loginUser(page, USERS.securedUser);
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    
    // Wait for content to load from Contentful
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
    
    // Additional assertions
    // TODO: Add assertions for text formatting consistency
    // TODO: Add assertions for no truncation/overflow
  });

  test('[TC-89818] (Chrome) Verify Terminal count text displays in Coverage section - Guest User', async ({ page }) => {
    // User Story 89823, Test Case 89818
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89818',
    });
    
    // Arrange - Guest user (no login)
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    
    // Wait for content to load from Contentful
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89819] (Chrome) Verify Terminal count text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89819
    // Verify on Home page Terminal count text can be updated through contentful under Coverage section
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89819',
    });
    
    // Arrange
    await loginUser(page, USERS.securedUser);
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    
    // Wait for initial content load
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Store initial text
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful admin panel (this may be manual or via API)
    // For automation, consider updating via Contentful API or admin panel automation
    
    // Refresh page to fetch updated content
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert - Verify content was updated
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
    
    // TODO: Add more specific assertion on what the updated content should be
  });

  test('[TC-89819] (Chrome) Verify Terminal count text can be updated through Contentful - Guest User', async ({ page }) => {
    // User Story 89823, Test Case 89819
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89819',
    });
    
    // Arrange - Guest user (no login)
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Store initial text
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    // Refresh page
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89824] (Chrome) Verify Resource Center text displays - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89824
    // Verify on Home page Resource Center text should get display (Secured and Guest User)
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89824',
    });
    
    // Arrange
    await loginUser(page, USERS.securedUser);
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    await verifyResourceCenterText(page);
  });

  test('[TC-89824] (Chrome) Verify Resource Center text displays - Guest User', async ({ page }) => {
    // User Story 89823, Test Case 89824
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89824',
    });
    
    // Arrange - Guest user (no login)
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    await verifyResourceCenterText(page);
  });

  test('[TC-89825] (Chrome) Verify Resource Center text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89825
    // Verify on Home page Resource Center text can be updated through contentful (Secured and Guest User)
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89825',
    });
    
    // Arrange
    await loginUser(page, USERS.securedUser);
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Store initial text
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    // Refresh page
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89825] (Chrome) Verify Resource Center text can be updated through Contentful - Guest User', async ({ page }) => {
    // User Story 89823, Test Case 89825
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89825',
    });
    
    // Arrange - Guest user (no login)
    
    // Act
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Store initial text
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    // Refresh page
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });
});

// ============================================================================
// EDGE TESTS
// ============================================================================

test.describe('US-89823 Edge Tests', () => {
  test.use({ ...devices['Desktop Edge'] });

  test('[TC-89831] (Edge) Verify Terminal count text displays in Coverage section - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89831
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89831',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89831] (Edge) Verify Terminal count text displays in Coverage section - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89831',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89832] (Edge) Verify Terminal count text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89832
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89832',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89832] (Edge) Verify Terminal count text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89832',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89833] (Edge) Verify Resource Center text displays - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89833
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89833',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89833] (Edge) Verify Resource Center text displays - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89833',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89834] (Edge) Verify Resource Center text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89834
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89834',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89834] (Edge) Verify Resource Center text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89834',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });
});

// ============================================================================
// FIREFOX TESTS
// ============================================================================

test.describe('US-89823 Firefox Tests', () => {
  test.use({ ...devices['Desktop Firefox'] });

  test('[TC-89839] (Firefox) Verify Terminal count text displays in Coverage section - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89839
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89839',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89839] (Firefox) Verify Terminal count text displays in Coverage section - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89839',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89840] (Firefox) Verify Terminal count text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89840
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89840',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89840] (Firefox) Verify Terminal count text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89840',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89841] (Firefox) Verify Resource Center text displays - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89841
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89841',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89841] (Firefox) Verify Resource Center text displays - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89841',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89842] (Firefox) Verify Resource Center text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89842
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89842',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89842] (Firefox) Verify Resource Center text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89842',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });
});

// ============================================================================
// ANDROID DEVICE TESTS
// ============================================================================

test.describe('US-89823 Android Device Tests', () => {
  test.use({ ...devices['Pixel 5'] });

  test('[TC-89847] (Android Device) Verify Terminal count text displays - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89847
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89847',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89847] (Android Device) Verify Terminal count text displays - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89847',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89848] (Android Device) Verify Terminal count text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89848
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89848',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89848] (Android Device) Verify Terminal count text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89848',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89849] (Android Device) Verify Resource Center text displays - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89849
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89849',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89849] (Android Device) Verify Resource Center text displays - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89849',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89850] (Android Device) Verify Resource Center text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89850
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89850',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89850] (Android Device) Verify Resource Center text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89850',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });
});

// ============================================================================
// IOS DEVICE TESTS
// ============================================================================

test.describe('US-89823 iOS Device Tests', () => {
  test.use({ ...devices['iPhone 12'] });

  test('[TC-89855] (iOS Device) Verify Terminal count text displays - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89855
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89855',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89855] (iOS Device) Verify Terminal count text displays - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89855',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyCoverageSectionText(page, TEST_DATA.expectedCoverageText);
  });

  test('[TC-89856] (iOS Device) Verify Terminal count text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89856
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89856',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89856] (iOS Device) Verify Terminal count text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89856',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialText = await coverageText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await coverageText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89857] (iOS Device) Verify Resource Center text displays - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89857
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89857',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89857] (iOS Device) Verify Resource Center text displays - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89857',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    await verifyResourceCenterText(page);
  });

  test('[TC-89858] (iOS Device) Verify Resource Center text can be updated through Contentful - Secured User', async ({ page }) => {
    // User Story 89823, Test Case 89858
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89858',
    });
    
    await loginUser(page, USERS.securedUser);
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });

  test('[TC-89858] (iOS Device) Verify Resource Center text can be updated through Contentful - Guest User', async ({ page }) => {
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-89858',
    });
    
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const resourceCenterText = page.locator('[data-testid="resource-center-text"]');
    const initialText = await resourceCenterText.textContent();
    
    // TODO: Update content in Contentful
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    const updatedText = await resourceCenterText.textContent();
    expect(updatedText).not.toBe(initialText);
  });
});

// ============================================================================
// GENERAL TESTS
// ============================================================================

test.describe('US-89823 General Tests', () => {
  test('[TC-90081] Verify the Terminal Count changes on the Website home page', async ({ page }) => {
    // User Story 89823, Test Case 90081
    // General verification that terminal count changes are reflected on the website home page
    
    test.info().annotations.push({
      type: 'test-case',
      description: 'TC-90081',
    });
    
    // Arrange
    await page.goto(TEST_DATA.homePageUrl);
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Store initial coverage text
    const coverageText = page.locator('[data-testid="coverage-text"]');
    const initialTerminalCountText = await coverageText.textContent();
    
    // Act
    // TODO: Trigger terminal count update (via Contentful or backend)
    // TODO: Wait for content refresh or manually refresh page
    
    await page.reload();
    await page.waitForTimeout(TEST_DATA.contentfulTimeout);
    
    // Assert
    const updatedTerminalCountText = await coverageText.textContent();
    
    // Verify that the coverage text is displayed
    expect(updatedTerminalCountText).toBeTruthy();
    expect(updatedTerminalCountText).toContain('terminal');
    
    // TODO: Add more specific assertions based on expected changes
  });
});

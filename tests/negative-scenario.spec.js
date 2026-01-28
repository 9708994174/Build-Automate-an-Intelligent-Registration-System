import { test, expect } from '@playwright/test';
import path from 'path';

/**
 * AUTOMATION FLOW A - NEGATIVE SCENARIO
 * 
 * This test validates that the form properly handles missing required fields
 * and displays appropriate error messages.
 * 
 * Steps:
 * 1. Launch the web page
 * 2. Print Page URL + Page Title
 * 3. Fill the form with First Name filled but Last Name skipped
 * 4. Fill all other required fields
 * 5. Click Submit
 * 6. Validate error message for missing Last Name
 * 7. Validate error fields are highlighted
 * 8. Capture screenshot: error-state.png
 */

test.describe('Registration Form - Negative Scenario', () => {
    test('should show error when Last Name is missing', async ({ page }) => {
        // Step 1: Launch the web page
        const filePath = 'file://' + path.join(process.cwd(), 'index.html').replace(/\\/g, '/');
        await page.goto(filePath);

        // Step 2: Print Page URL + Page Title
        const url = page.url();
        const title = await page.title();
        console.log('═══════════════════════════════════════════════════════');
        console.log('AUTOMATION FLOW A - NEGATIVE SCENARIO');
        console.log('═══════════════════════════════════════════════════════');
        console.log(`Page URL: ${url}`);
        console.log(`Page Title: ${title}`);
        console.log('═══════════════════════════════════════════════════════\n');

        // Verify page loaded correctly
        await expect(page.locator('h1')).toContainText('Create Account');

        // Step 3 & 4: Fill the form with Last Name skipped
        console.log('Filling form fields...');

        // First Name - filled
        await page.fill('#firstName', 'Rahul');
        console.log('✓ First Name: Rahul');

        // Last Name - SKIPPED (this is the negative test case)
        console.log('✗ Last Name: SKIPPED (intentionally)');

        // Email - valid
        await page.fill('#email', 'rahulkr@gmail.com');
        console.log('✓ Email: rahulkr@gmail.com');

        // Phone Number - valid
        await page.fill('#phone', '+91 9876543210');
        console.log('✓ Phone: +91 9876543210');

        // Gender - checked (manually trigger to ensure change event fires)
        await page.evaluate(() => {
            const radio = document.querySelector('input[name="gender"][value="male"]');
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForTimeout(200); // Wait for validation
        console.log('✓ Gender: Male');

        // Age (optional but filling)
        await page.fill('#age', '25');
        console.log('✓ Age: 25');

        // Address (optional but filling)
        await page.fill('#address', 'Jalandhar, Punjab, India');
        console.log('✓ Address: Jalandhar, Punjab, India');

        // Country, State, City
        await page.selectOption('#country', 'India');
        console.log('✓ Country: India');
        await page.waitForTimeout(500); // Wait for states to populate

        await page.selectOption('#state', 'Delhi');
        console.log('✓ State: Delhi');
        await page.waitForTimeout(500); // Wait for cities to populate

        await page.selectOption('#city', 'New Delhi');
        console.log('✓ City: New Delhi');

        // Password
        await page.fill('#password', 'SecurePass123!');
        console.log('✓ Password: SecurePass123!');

        // Confirm Password
        await page.fill('#confirmPassword', 'SecurePass123!');
        console.log('✓ Confirm Password: SecurePass123!');

        // Terms & Conditions (manually trigger to ensure change event fires)
        await page.evaluate(() => {
            const terms = document.querySelector('#terms');
            terms.checked = true;
            terms.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForTimeout(200); // Wait for validation
        console.log('✓ Terms & Conditions: Checked');

        console.log('\n═══════════════════════════════════════════════════════');

        // Step 5: Verify submit button is disabled due to validation errors
        console.log('\nValidating form state...');
        const submitBtn = page.locator('#submitBtn');
        const isDisabled = await submitBtn.isDisabled();
        console.log(`Submit button state: ${isDisabled ? 'DISABLED' : 'ENABLED'}`);
        expect(isDisabled).toBeTruthy();
        console.log('✓ Submit button correctly disabled due to missing Last Name');

        // Trigger validation by blurring the Last Name field
        await page.locator('#lastName').focus();
        await page.locator('#lastName').blur();
        await page.waitForTimeout(300);

        // Step 6: Validate error message for missing Last Name
        console.log('\nValidating error messages...');
        const lastNameError = await page.locator('#lastNameError').textContent();
        console.log(`Last Name Error Message: "${lastNameError}"`);

        expect(lastNameError).toBeTruthy();
        expect(lastNameError).toContain('Last name is required');
        console.log('✓ Error message validation PASSED');

        // Step 7: Validate error fields are highlighted
        console.log('\nValidating field highlighting...');
        const lastNameField = page.locator('#lastName');
        const hasErrorClass = await lastNameField.evaluate((el) => el.classList.contains('error'));

        expect(hasErrorClass).toBeTruthy();
        console.log('✓ Last Name field is highlighted with error class');

        // Verify global error message appears
        const globalError = page.locator('#globalError');
        const isGlobalErrorVisible = await globalError.isVisible();

        if (isGlobalErrorVisible) {
            const globalErrorText = await page.locator('#globalErrorText').textContent();
            console.log(`✓ Global error message displayed: "${globalErrorText}"`);
        }

        // Step 8: Capture screenshot
        console.log('\nCapturing screenshot...');
        await page.screenshot({
            path: 'screenshots/error-state.png',
            fullPage: true
        });
        console.log('✓ Screenshot saved: screenshots/error-state.png');

        console.log('\n═══════════════════════════════════════════════════════');
        console.log('NEGATIVE SCENARIO TEST COMPLETED SUCCESSFULLY');
        console.log('═══════════════════════════════════════════════════════\n');
    });
});

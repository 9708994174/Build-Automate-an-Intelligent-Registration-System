import { test, expect } from '@playwright/test';
import path from 'path';

/**
 * AUTOMATION FLOW C - FORM LOGIC VALIDATION
 * 
 * This test validates complex form interactions and logic:
 * 1. Country/State/City cascading dropdowns
 * 2. Password strength validation
 * 3. Password mismatch error
 * 4. Submit button disable/enable logic
 * 
 * This is the most interesting test as it validates dynamic behavior.
 */

test.describe('Registration Form - Form Logic Validation', () => {
    test('should validate cascading dropdowns and dynamic form logic', async ({ page }) => {
        const filePath = 'file://' + path.join(process.cwd(), 'index.html').replace(/\\/g, '/');
        await page.goto(filePath);

        const url = page.url();
        const title = await page.title();
        console.log('═══════════════════════════════════════════════════════');
        console.log('AUTOMATION FLOW C - FORM LOGIC VALIDATION');
        console.log('═══════════════════════════════════════════════════════');
        console.log(`Page URL: ${url}`);
        console.log(`Page Title: ${title}`);
        console.log('═══════════════════════════════════════════════════════\n');

        // Test 1: Cascading Dropdowns - Country → States
        console.log('TEST 1: Cascading Dropdowns - Country → States');
        console.log('─────────────────────────────────────────────────────\n');

        // Initially, state and city should be disabled
        let stateDisabled = await page.locator('#state').isDisabled();
        let cityDisabled = await page.locator('#city').isDisabled();

        console.log(`Initial State - State dropdown: ${stateDisabled ? 'DISABLED' : 'ENABLED'}`);
        console.log(`Initial State - City dropdown: ${cityDisabled ? 'DISABLED' : 'ENABLED'}`);
        expect(stateDisabled).toBeTruthy();
        expect(cityDisabled).toBeTruthy();
        console.log('✓ Initial state validation PASSED\n');

        // Select United States
        console.log('Selecting Country: United States');
        await page.selectOption('#country', 'United States');
        await page.waitForTimeout(500);

        // State should now be enabled
        stateDisabled = await page.locator('#state').isDisabled();
        console.log(`After country selection - State dropdown: ${stateDisabled ? 'DISABLED' : 'ENABLED'}`);
        expect(stateDisabled).toBeFalsy();

        // Get available states
        const stateOptions = await page.locator('#state option').allTextContents();
        console.log(`Available states: ${stateOptions.filter(s => s !== 'Select State').join(', ')}`);
        console.log('✓ State dropdown populated correctly\n');

        // Test 2: Cascading Dropdowns - State → Cities
        console.log('TEST 2: Cascading Dropdowns - State → Cities');
        console.log('─────────────────────────────────────────────────────\n');

        console.log('Selecting State: California');
        await page.selectOption('#state', 'California');
        await page.waitForTimeout(500);

        // City should now be enabled
        cityDisabled = await page.locator('#city').isDisabled();
        console.log(`After state selection - City dropdown: ${cityDisabled ? 'DISABLED' : 'ENABLED'}`);
        expect(cityDisabled).toBeFalsy();

        // Get available cities
        const cityOptions = await page.locator('#city option').allTextContents();
        console.log(`Available cities: ${cityOptions.filter(c => c !== 'Select City').join(', ')}`);
        console.log('✓ City dropdown populated correctly\n');

        // Test changing country resets state and city
        console.log('Changing Country to India (should reset State and City)');
        await page.selectOption('#country', 'India');
        await page.waitForTimeout(500);

        const stateValue = await page.inputValue('#state');
        const cityValue = await page.inputValue('#city');
        cityDisabled = await page.locator('#city').isDisabled();

        console.log(`State value after country change: "${stateValue}"`);
        console.log(`City value after country change: "${cityValue}"`);
        console.log(`City dropdown: ${cityDisabled ? 'DISABLED' : 'ENABLED'}`);

        expect(stateValue).toBe('');
        expect(cityValue).toBe('');
        expect(cityDisabled).toBeTruthy();
        console.log('✓ Dropdown reset logic PASSED\n');

        // Test 3: Password Strength Validation
        console.log('TEST 3: Password Strength Validation');
        console.log('─────────────────────────────────────────────────────\n');

        // Test weak password
        console.log('Testing weak password: "weak"');
        await page.fill('#password', 'weak');
        await page.waitForTimeout(300);

        let strengthText = await page.locator('#strengthText').textContent();
        let strengthClass = await page.locator('#strengthText').getAttribute('class');
        console.log(`Password Strength: ${strengthText}`);
        console.log(`Strength Class: ${strengthClass}`);
        expect(strengthText).toBe('Weak');
        expect(strengthClass).toContain('weak');
        console.log('✓ Weak password detection PASSED\n');

        // Test medium password
        console.log('Testing medium password: "Medium123"');
        await page.fill('#password', 'Medium123');
        await page.waitForTimeout(300);

        strengthText = await page.locator('#strengthText').textContent();
        strengthClass = await page.locator('#strengthText').getAttribute('class');
        console.log(`Password Strength: ${strengthText}`);
        console.log(`Strength Class: ${strengthClass}`);
        expect(strengthText).toBe('Medium');
        expect(strengthClass).toContain('medium');
        console.log('✓ Medium password detection PASSED\n');

        // Test strong password
        console.log('Testing strong password: "Strong@Pass123!"');
        await page.fill('#password', 'Strong@Pass123!');
        await page.waitForTimeout(300);

        strengthText = await page.locator('#strengthText').textContent();
        strengthClass = await page.locator('#strengthText').getAttribute('class');
        console.log(`Password Strength: ${strengthText}`);
        console.log(`Strength Class: ${strengthClass}`);
        expect(strengthText).toBe('Strong');
        expect(strengthClass).toContain('strong');
        console.log('✓ Strong password detection PASSED\n');

        // Test 4: Wrong Confirm Password
        console.log('TEST 4: Password Mismatch Validation');
        console.log('─────────────────────────────────────────────────────\n');

        console.log('Password: "Strong@Pass123!"');
        console.log('Confirm Password: "DifferentPassword"');
        await page.fill('#confirmPassword', 'DifferentPassword');
        await page.waitForTimeout(300);

        // Trigger validation by blurring
        await page.locator('#confirmPassword').blur();
        await page.waitForTimeout(300);

        const confirmPasswordError = await page.locator('#confirmPasswordError').textContent();
        const hasErrorClass = await page.locator('#confirmPassword').evaluate((el) =>
            el.classList.contains('error')
        );

        console.log(`Error Message: "${confirmPasswordError}"`);
        console.log(`Error Class Applied: ${hasErrorClass ? 'YES' : 'NO'}`);

        expect(confirmPasswordError).toContain('Passwords do not match');
        expect(hasErrorClass).toBeTruthy();
        console.log('✓ Password mismatch validation PASSED\n');

        // Fix the password mismatch
        console.log('Fixing password mismatch...');
        await page.fill('#confirmPassword', 'Strong@Pass123!');
        await page.waitForTimeout(300);
        await page.locator('#confirmPassword').blur();
        await page.waitForTimeout(300);

        const confirmPasswordErrorAfter = await page.locator('#confirmPasswordError').textContent();
        console.log(`Error Message After Fix: "${confirmPasswordErrorAfter}"`);
        expect(confirmPasswordErrorAfter).toBe('');
        console.log('✓ Password match validation PASSED\n');

        // Test 5: Submit Button Enable/Disable Logic
        console.log('TEST 5: Submit Button Enable/Disable Logic');
        console.log('─────────────────────────────────────────────────────\n');

        // Initially button should be disabled
        let submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`Submit button (empty form): ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);
        expect(submitDisabled).toBeTruthy();
        console.log('✓ Button disabled with empty form\n');

        // Reset country to avoid phone validation errors from previous tests
        await page.selectOption('#country', '');
        await page.waitForTimeout(300);

        // Fill required fields one by one and check button state
        console.log('Filling required fields...');

        await page.fill('#firstName', 'Test');
        console.log('✓ First Name filled');
        submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`  Submit button: ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);

        await page.fill('#lastName', 'User');
        console.log('✓ Last Name filled');
        submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`  Submit button: ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);

        await page.fill('#email', 'test@example.com');
        console.log('✓ Email filled');
        submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`  Submit button: ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);

        await page.fill('#phone', '+1 234 567 8900');
        console.log('✓ Phone filled');
        submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`  Submit button: ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);

        // Gender (manually trigger)
        await page.evaluate(() => {
            const radio = document.querySelector('input[name="gender"][value="male"]');
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForTimeout(200); // Wait for validation
        console.log('✓ Gender selected');
        submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`  Submit button: ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);

        // Still disabled because terms not checked
        expect(submitDisabled).toBeTruthy();
        console.log('\n✓ Button still disabled (Terms not checked)');

        // Terms (manually trigger)
        await page.evaluate(() => {
            const terms = document.querySelector('#terms');
            terms.checked = true;
            terms.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForTimeout(200); // Wait for validation
        console.log('✓ Terms checked');
        await page.waitForTimeout(300);

        submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`  Submit button: ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);

        // Now button should be enabled
        expect(submitDisabled).toBeFalsy();
        console.log('\n✓ Button ENABLED after all required fields filled\n');

        // Uncheck terms - button should disable again
        console.log('Unchecking terms...');
        await page.evaluate(() => {
            const terms = document.querySelector('#terms');
            terms.checked = false;
            terms.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForTimeout(200); // Wait for validation
        await page.waitForTimeout(300);

        submitDisabled = await page.locator('#submitBtn').isDisabled();
        console.log(`Submit button: ${submitDisabled ? 'DISABLED' : 'ENABLED'}`);
        expect(submitDisabled).toBeTruthy();
        console.log('✓ Button disabled when terms unchecked\n');

        // Capture final screenshot
        console.log('Capturing screenshot...');
        await page.screenshot({
            path: 'screenshots/logic-validation.png',
            fullPage: true
        });
        console.log('✓ Screenshot saved: screenshots/logic-validation.png');

        console.log('\n═══════════════════════════════════════════════════════');
        console.log('FORM LOGIC VALIDATION TEST COMPLETED SUCCESSFULLY');
        console.log('═══════════════════════════════════════════════════════\n');
    });
});

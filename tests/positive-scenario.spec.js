import { test, expect } from '@playwright/test';
import path from 'path';

/**
 * AUTOMATION FLOW B - POSITIVE SCENARIO
 * 
 * This test validates successful form submission with all valid fields.
 * 
 * Steps:
 * 1. Launch the web page
 * 2. Fill the form with all valid fields
 * 3. Ensure Password & Confirm Password match
 * 4. Ensure Terms & Conditions is checked
 * 5. Submit the form
 * 6. Validate success message appears
 * 7. Validate form fields reset
 * 8. Capture screenshot: success-state.png
 */

test.describe('Registration Form - Positive Scenario', () => {
    test('should successfully submit form with all valid fields', async ({ page }) => {
        // Step 1: Launch the web page
        const filePath = 'file://' + path.join(process.cwd(), 'index.html').replace(/\\/g, '/');
        await page.goto(filePath);

        const url = page.url();
        const title = await page.title();
        console.log('═══════════════════════════════════════════════════════');
        console.log('AUTOMATION FLOW B - POSITIVE SCENARIO');
        console.log('═══════════════════════════════════════════════════════');
        console.log(`Page URL: ${url}`);
        console.log(`Page Title: ${title}`);
        console.log('═══════════════════════════════════════════════════════\n');

        // Verify page loaded correctly
        await expect(page.locator('h1')).toContainText('Create Account');

        // Step 2: Fill the form with all valid fields
        console.log('Filling form with all valid fields...\n');

        // Personal Information
        await page.fill('#firstName', 'Rahul');
        console.log('✓ First Name: Rahul');

        await page.fill('#lastName', 'Kumar');
        console.log('✓ Last Name: Kumar');

        await page.fill('#email', 'rahulkr@gmail.com');
        console.log('✓ Email: rahulkr@gmail.com');

        await page.fill('#phone', '+91 9876543210');
        console.log('✓ Phone: +91 9876543210');

        await page.fill('#age', '28');
        console.log('✓ Age: 28');

        // Gender (manually trigger to ensure change event fires)
        await page.evaluate(() => {
            const radio = document.querySelector('input[name="gender"][value="female"]');
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForTimeout(200); // Wait for validation
        console.log('✓ Gender: Female');

        // Address Details
        await page.fill('#address', '456 Park Avenue, Apartment 12B');
        console.log('✓ Address: 456 Park Avenue, Apartment 12B');

        await page.selectOption('#country', 'India');
        console.log('✓ Country: India');
        await page.waitForTimeout(500);

        await page.selectOption('#state', 'Maharashtra');
        console.log('✓ State: Maharashtra');
        await page.waitForTimeout(500);

        await page.selectOption('#city', 'Mumbai');
        console.log('✓ City: Mumbai');

        // Step 3: Password & Confirm Password must match
        const passwordValue = 'StrongPassword123!@#';
        await page.fill('#password', passwordValue);
        console.log('✓ Password: StrongPassword123!@#');

        // Wait for password strength meter to update
        await page.waitForTimeout(300);

        // Verify password strength
        const strengthText = await page.locator('#strengthText').textContent();
        console.log(`  → Password Strength: ${strengthText}`);

        await page.fill('#confirmPassword', passwordValue);
        console.log('✓ Confirm Password: StrongPassword123!@# (matches)');

        // Step 4: Ensure Terms & Conditions is checked (manually trigger)
        await page.evaluate(() => {
            const terms = document.querySelector('#terms');
            terms.checked = true;
            terms.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForTimeout(200); // Wait for validation
        console.log('✓ Terms & Conditions: Checked');

        console.log('\n═══════════════════════════════════════════════════════');

        // Verify submit button is enabled
        const submitBtn = page.locator('#submitBtn');
        const isEnabled = await submitBtn.isEnabled();
        console.log(`\nSubmit Button Status: ${isEnabled ? 'ENABLED' : 'DISABLED'}`);
        expect(isEnabled).toBeTruthy();

        // Step 5: Submit the form
        console.log('\nSubmitting form...');
        await submitBtn.click();

        // Wait for form processing (simulated API call)
        await page.waitForTimeout(2000);

        // Step 6: Validate success message appears
        console.log('\nValidating success message...');
        const successMessage = page.locator('#successMessage');
        await expect(successMessage).toBeVisible();

        const successText = await successMessage.textContent();
        console.log(`✓ Success message displayed: "${successText.trim()}"`);

        expect(successText).toContain('Registration Successful');
        expect(successText).toContain('Your profile has been submitted successfully');
        console.log('✓ Success message validation PASSED');

        // Step 7: Validate form fields reset
        console.log('\nValidating form reset...');

        const firstNameValue = await page.inputValue('#firstName');
        const lastNameValue = await page.inputValue('#lastName');
        const emailValue = await page.inputValue('#email');
        const phoneValue = await page.inputValue('#phone');
        const passwordValueAfter = await page.inputValue('#password');
        const termsChecked = await page.isChecked('#terms');

        expect(firstNameValue).toBe('');
        expect(lastNameValue).toBe('');
        expect(emailValue).toBe('');
        expect(phoneValue).toBe('');
        expect(passwordValueAfter).toBe('');
        expect(termsChecked).toBe(false);

        console.log('✓ First Name: CLEARED');
        console.log('✓ Last Name: CLEARED');
        console.log('✓ Email: CLEARED');
        console.log('✓ Phone: CLEARED');
        console.log('✓ Password: CLEARED');
        console.log('✓ Terms: UNCHECKED');
        console.log('✓ Form reset validation PASSED');

        // Step 8: Capture screenshot
        console.log('\nCapturing screenshot...');
        await page.screenshot({
            path: 'screenshots/success-state.png',
            fullPage: true
        });
        console.log('✓ Screenshot saved: screenshots/success-state.png');

        // Verify data was stored in localStorage
        const storedData = await page.evaluate(() => {
            return localStorage.getItem('lastRegistration');
        });

        if (storedData) {
            const data = JSON.parse(storedData);
            console.log('\n✓ Registration data stored in localStorage:');
            console.log(JSON.stringify(data, null, 2));
        }

        console.log('\n═══════════════════════════════════════════════════════');
        console.log('POSITIVE SCENARIO TEST COMPLETED SUCCESSFULLY');
        console.log('═══════════════════════════════════════════════════════\n');
    });
});

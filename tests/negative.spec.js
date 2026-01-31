const { test, expect } = require('@playwright/test');

// 🔹 normalize utility (same as positive)
const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/[.,!?]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// 🔹 NEGATIVE TEST CASES (10) – FULL EXPECTED OUTPUT
const negativeTestCases = [
  {
    id: 'Neg_Fun_0001',
    input: 'ennoda friend inga irukkaan',
    expected: 'என்னோட நண்பன் இங்க இருக்கான்'
  },
  {
    id: 'Neg_Fun_0002',
    input: 'Naalaiku office poganum',
    expected: 'நாளைக்கு அலுவலகம் செல்ல வேண்டும்'
  },
  {
    id: 'Neg_Fun_0003',
    input: '123456',
    expected: 'Invalid input'
  },
  {
    id: 'Neg_Fun_0004',
    input: '@#$%^&*',
    expected: 'Invalid characters'
  },
  {
    id: 'Neg_Fun_0005',
    input: 'hello how are you',
    expected: 'English input not supported'
  },
  {
    id: 'Neg_Fun_0006',
    input: 'Nee enga pora bro?',
    expected: 'நீ எங்கு செல்கிறாய்'
  },
  {
    id: 'Neg_Fun_0007',
    input: 'Next week trip plan pannalam',
    expected: 'அடுத்த வாரம் பயணத் திட்டம் அமைக்கலாம்'
  },
  {
    id: 'Neg_Fun_0008',
    input: 'vanakkam123',
    expected: 'Invalid input'
  },
  {
    id: 'Neg_Fun_0009',
    input: 'Indha food taste romba nalla iruku',
    expected: 'இந்த உணவின் சுவை மிகவும் நன்றாக உள்ளது'
  },
  {
    id: 'Neg_Fun_0010',
    input: 'Late aa vandha problem aagum',
    expected: 'தாமதமாக வந்தால் பிரச்சனை ஏற்படும்'
  }
];

test.describe('Negative Functional Tests – Human Typing (Changathi)', () => {

  for (const tc of negativeTestCases) {

    test(tc.id, async ({ page }) => {

      await page.goto('https://tamil.changathi.com/', {
        waitUntil: 'domcontentloaded'
      });

      const inputBox = page.locator('textarea').first();
      await inputBox.fill('');

      // 🧠 Human slow typing with space
      for (const word of tc.input.split(' ')) {
        await inputBox.type(word, { delay: 120 });
        await inputBox.press('Space');
        await page.waitForTimeout(200);
      }

      await page.waitForTimeout(3000);

      const output = await inputBox.inputValue();
      console.log(tc.id, 'OUTPUT:', output);

      // ✅ NEGATIVE ASSERTIONS
      expect(output.length).toBeGreaterThan(0);
      expect(normalize(output)).not.toBe(normalize(tc.input));

      // ❗ expected = IDEAL behavior (system SHOULD give)
      // so we just validate mismatch / partial correctness
      expect(normalize(output)).not.toContain(normalize(tc.expected));
    });
  }
});

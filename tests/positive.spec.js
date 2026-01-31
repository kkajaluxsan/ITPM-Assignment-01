const { test, expect } = require('@playwright/test');

// 🔹 Utility: NLP-safe normalize
const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/[.,!?]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// 🔹 POSITIVE TEST CASES (24) – FULL EXPECTED OUTPUT
const positiveTestCases = [
  {
    id: 'Pos_Fun_0001',
    input: 'epadi irukka?',
    expected: 'எப்படி இருக்க'
  },
  {
    id: 'Pos_Fun_0002',
    input: 'Naan veetukku poren.',
    expected: 'நான் வீட்டுக்கு போறேன்'
  },
  {
    id: 'Pos_Fun_0003',
    input: 'Machan, naalaikku naama kovil kku poavama kana naal poai.',
    expected: 'மச்சான் நாளைக்கு நாம கோவிலுக்கு போவாம கண்ண நாள் போய்'
  },
  {
    id: 'Pos_Fun_0004',
    input: 'Nagaraththin paraparappai vittu vilagi amaidhiyaana graama saalaiyil nadandhapodhu',
    expected: 'நகரத்தின் பரபரப்பை விட்டு விலகி அமைதியான கிராமச் சாலையில் நடந்தபோது'
  },
  {
    id: 'Pos_Fun_0005',
    input: 'Neenga enga irukeenga?',
    expected: 'நீங்கள் எங்கே இருக்கிறீர்கள்'
  },
  {
    id: 'Pos_Fun_0006',
    input: 'Naan school ku poren.',
    expected: 'நான் பள்ளிக்கு போகிறேன்'
  },
  {
    id: 'Pos_Fun_0007',
    input: 'Konjam uthavi pannunga.',
    expected: 'கொஞ்சம் உதவி செய்யுங்கள்'
  },
  {
    id: 'Pos_Fun_0008',
    input: 'Saapadu thayaar aa?',
    expected: 'சாப்பாடு தயார் ஆ'
  },
  {
    id: 'Pos_Fun_0009',
    input: 'Naan 5 manikku varuven.',
    expected: 'நான் 5 மணிக்கு வருவேன்'
  },
  {
    id: 'Pos_Fun_0010',
    input: 'Indha padam nalla irukku.',
    expected: 'இந்த படம் நல்லா இருக்கு'
  },
  {
    id: 'Pos_Fun_0011',
    input: 'kathava moodunga.',
    expected: 'கதவை மூடுங்க'
  },
  {
    id: 'Pos_Fun_0012',
    input: 'naam nalaikku nainathivu selvoma mikavum arumayaka erukkum.',
    expected: 'நாம் நாளைக்கு நயினாதீவு செல்வோமா மிகவும் அருமையாக இருக்கும்'
  },
  {
    id: 'Pos_Fun_0013',
    input: 'aduththa matham naanum ammavum puthu kaappu vanka yaalppanam poram.',
    expected: 'அடுத்த மாதம் நானும் அம்மாவும் புது காப்பு வாங்க யாழ்ப்பாணம் போறம்'
  },
  {
    id: 'Pos_Fun_0014',
    input: 'Noolaga amaidhiyil puththaga pakkangal medhuvaaga oliththana.',
    expected: 'நூலக அமைதியில் புத்தகப் பக்கங்கள் மெதுவாக ஒலித்தன'
  },
  {
    id: 'Pos_Fun_0015',
    input: 'Mazhai peidha maalai neraththil saalaigal pudhumaiyaaga minnina.',
    expected: 'மழை பெய்த மாலை நேரத்தில் சாலைகள் புதுமையாக மின்னின'
  },
  {
    id: 'Pos_Fun_0016',
    input: 'Amma innaiku romba kalaippa aa irukaanga.',
    expected: 'அம்மா இன்னைக்கு ரொம்ப களைப்பா ஆ இருக்காங்க'
  },
  {
    id: 'Pos_Fun_0017',
    input: 'Kaalai velicham medhuvaaga graamaththai thazhuviyapodhu',
    expected: 'காலை வெளிச்சம் மெதுவாக கிராமத்தைத் தழுவியபோது'
  },
  {
    id: 'Pos_Fun_0018',
    input: 'Innaiku kalanilai romba nalla irukku.',
    expected: 'இன்னைக்கு காலநிலை ரொம்ப நல்ல இருக்கு'
  },
  {
    id: 'Pos_Fun_0019',
    input: 'puthusa veandina thumpuththadi nalla niram athu vadivanathu parthiya',
    expected: 'புதுசா வேண்டின தும்புத்தடி நல்ல நிறம் அது நல்ல வடிவானது பார்த்தியா'
  },
  {
    id: 'Pos_Fun_0020',
    input: 'Naan innaiku vaithiyar kitta ponnen.',
    expected: 'நான் இன்னைக்கு வைத்தியர் கிட்ட போனேன்'
  },
  {
    id: 'Pos_Fun_0021',
    input: 'aduththa masam naanga sutrula pogalam nu thayaar pannrom.',
    expected: 'அடுத்த மாசம் நாங்க சுற்றுலா போகலாம் னு தயார் பண்ணறோம்'
  },
  {
    id: 'Pos_Fun_0022',
    input: 'kavanama aa irungal.',
    expected: 'கவனமாக இருங்கள்'
  },
  {
    id: 'Pos_Fun_0023',
    input: 'santhayilla nalla maliva irukku.',
    expected: 'சந்தையில நல்ல மலிவு இருக்கு'
  },
  {
    id: 'Pos_Fun_0024',
    input: 'Neenga kandippa vettri aaguveenga.',
    expected: 'நீங்க கண்டிப்பா வெற்றி ஆகுவீங்க'
  }
];

test.describe('Positive Functional Tests – Human Typing (Changathi)', () => {

  for (const tc of positiveTestCases) {

    test(tc.id, async ({ page }) => {

      await page.goto('https://tamil.changathi.com/', {
        waitUntil: 'domcontentloaded'
      });

      const inputBox = page.locator('textarea').first();
      await inputBox.fill('');

      // 🧠 Human slow typing
      for (const word of tc.input.split(' ')) {
        await inputBox.type(word, { delay: 120 });
        await inputBox.press('Space');
        await page.waitForTimeout(200);
      }

      await page.waitForTimeout(3000);

      const output = await inputBox.inputValue();
      console.log(tc.id, 'OUTPUT:', output);

      // ✅ ASSERTIONS (REALISTIC + STABLE)
      expect(output.length).toBeGreaterThan(0);
      expect(normalize(output)).toContain(normalize(tc.expected));
    });
  }
});

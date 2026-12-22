import test from 'node:test';
import assert from 'node:assert/strict';
import { sameText, isBlank, mark } from '../assets/js/text.js';

test('contracțiile, majusculele, apostrofurile și punctuația nu contează', () => {
  for (const s of ['I have lived here since January.', "I've lived here since January", 'i’ve lived  here since january !']) assert.ok(sameText(s, 'I have lived here since January.'), s);
  assert.ok(sameText("She hasn't slept.", 'She has not slept.'));
  assert.ok(sameText("I can't", 'I cannot'));
  assert.ok(sameText("We won't go", 'We will not go'));
  assert.ok(sameText("I'm late", 'I am late'));
});
test("'s nu se desface singur: poate fi is, has sau posesiv", () => {
  assert.ok(!sameText("She's lived here", 'She has lived here'));
  assert.ok(sameText("She's lived here", ['She has lived here', "She's lived here"]));
});
test('greșelile rămân greșeli', () => {
  assert.ok(!sameText('I have live here since January', 'I have lived here since January'));
  assert.ok(!sameText('two mouses', 'two mice'));
  assert.ok(!sameText('', 'x')); assert.ok(isBlank(' . ')); assert.ok(!isBlank('a'));
});
test('marcajul englezesc', () => assert.equal(mark('Alege *for* sau *since*.'), 'Alege <span lang="en" class="en">for</span> sau <span lang="en" class="en">since</span>.'));

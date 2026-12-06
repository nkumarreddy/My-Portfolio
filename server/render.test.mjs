import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {transform} from 'esbuild';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const source=readFileSync(new URL('../src/components/AnswerText.tsx',import.meta.url),'utf8');
const compiled=await transform(source,{loader:'tsx',format:'esm',jsx:'automatic'});
const code=compiled.code.replaceAll('"react/jsx-runtime"',JSON.stringify(import.meta.resolve('react/jsx-runtime')));
const {default:AnswerText}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const render=text=>renderToStaticMarkup(createElement(AnswerText,{text,onAnchor:()=>{}}));
test('renders structured headings, evidence bullets and safe source links',()=>{
 const html=render('### Relevant evidence\n\n- **Python** APIs\n- [Project](https://example.com)\n\nA concise conclusion.');
 assert.match(html,/<h4>Relevant evidence<\/h4>/);assert.match(html,/<ul>/);assert.match(html,/<strong>Python<\/strong>/);assert.match(html,/href="https:\/\/example.com"/);assert.match(html,/<p>A concise conclusion\.<\/p>/);
});
test('model tables become readable evidence cards',()=>{
 const html=render('### Evidence\n| Area | Details |\n| --- | --- |\n| Skills | Python and APIs |\n| Experience | Internship contributions |');
 assert.match(html,/<dl/);assert.match(html,/<dt>Skills<\/dt>/);assert.match(html,/<dd>Python and APIs<\/dd>/);assert.doesNotMatch(html,/\|/);
});
test('does not execute HTML or unsafe model-generated links',()=>{
 const html=render('<script>alert(1)</script>\n\n[unsafe](javascript:evil)');
 assert.doesNotMatch(html,/<script|href="javascript:/);assert.match(html,/&lt;script&gt;/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { elName, fixedBreakers } from '../layout-diagnostics.js';

test('formats the element name used in the report', () => {
    assert.equal(elName(null), 'null');
    assert.equal(elName({ tagName: 'DIV', id: 'cb_root', className: ' one  two three four ' }), 'div#cb_root.one.two.three');
    assert.equal(elName({ tagName: 'svg', className: { baseVal: 'icon' } }), 'svg');
});

test('reports fixed-position and visibility styles from nearest to farthest ancestor', () => {
    const outer = { tagName: 'HTML', style: { perspective: '1000px', willChange: 'transform' } };
    const neutral = {
        tagName: 'BODY',
        parentElement: outer,
        style: { transform: 'none', filter: 'none', backdropFilter: '', contain: 'none', willChange: 'auto', display: 'block', visibility: 'visible', opacity: '1' },
    };
    const inner = {
        tagName: 'MAIN',
        id: 'host',
        parentElement: neutral,
        style: { transform: 'matrix(1, 0, 0, 1, 0, 0)', filter: 'blur(2px)', display: 'block', visibility: 'hidden', opacity: '0' },
    };
    const panel = { tagName: 'DIV', parentElement: inner, style: { display: 'none' } };
    assert.deepEqual(fixedBreakers(panel, element => element.style), [
        'main#host {transform:matrix(1, 0, 0, 1, 0, 0); filter:blur(2px); display:block visibility:hidden opacity:0}',
        'html {perspective:1000px; willChange:transform}',
    ]);
    assert.deepEqual(fixedBreakers(null, () => assert.fail('No ancestors to inspect')), []);
});

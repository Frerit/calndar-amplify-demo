import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fixtures,assess} from '../site/engine.mjs';
test('señal ascendente con respaldo: propone ventana y explica la alerta',()=>{const o=assess(fixtures[0]);assert.equal(o.kind,'risk');assert.equal(o.canPlan,true);assert.match(o.reason,/49%/);});
test('retirar respaldo: impide la propuesta de ventana',()=>{const o=assess({...fixtures[0],backup:false});assert.equal(o.canPlan,false);assert.match(o.next,/Sin ventana/);});
test('calibración próxima: no cambia el calendario',()=>{const o=assess(fixtures[1]);assert.equal(o.kind,'cal');assert.match(o.reason,/2 días/);assert.equal(o.canPlan,false);});
test('historial incompleto: no estima desgaste',()=>{const o=assess(fixtures[2]);assert.equal(o.kind,'gap');assert.equal(o.canPlan,false);});
test('umbral de horas evita que toda subida sea una señal',()=>{assert.equal(assess({...fixtures[0],hours:100}).kind,'ok');});

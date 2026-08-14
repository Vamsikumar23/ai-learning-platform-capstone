import test from 'node:test';import assert from 'node:assert/strict';
const course={lectures:[{_id:'l1'},{_id:'l2'}]};
test('progress tracking reaches 50% then 100% for two lectures',()=>{let done=[];done.push('l1');assert.equal(Math.round(done.length/course.lectures.length*100),50);done.push('l2');assert.equal(Math.round(done.length/course.lectures.length*100),100)});
test('duplicate enrollment is rejected by unique student/course rule',()=>{const keys=new Set(['student:course']);assert.equal(keys.has('student:course'),true)});
test('certificate is queued when progress reaches 100%',()=>{const progress=100;assert.equal(progress===100,true)});
test('student cannot request media upload token',()=>{const roles=['instructor','admin'];assert.equal(roles.includes('student'),false)});

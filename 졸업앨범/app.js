/* ========== app.js (공통 스크립트) ========== */
'use strict';


// 유틸: 번호 패딩
function pad(num, size) { let s = String(num); while (s.length < size) s = '0' + s; return s; }


function storageKey(studentId){ return `albumSelect:6-2:${studentId}`; }


function getStudentId(inputEl){
const v = (inputEl.value || '').trim();
if(!v){ alert('학생 번호를 입력하세요 (예: 01)'); throw new Error('no student id'); }
return v;
}


function loadPicked(studentId){
try { return JSON.parse(localStorage.getItem(storageKey(studentId))||'[]'); }
catch(e){ return []; }
}


function savePicked(studentId, list){
localStorage.setItem(storageKey(studentId), JSON.stringify(Array.from(new Set(list))));
}
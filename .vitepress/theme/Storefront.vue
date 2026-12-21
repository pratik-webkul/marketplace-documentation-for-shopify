<template>
  <svg viewBox="0 0 300 200" aria-hidden="true" fill="none" stroke="#1e3777" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">
    <ellipse cx="150" cy="173" rx="139" ry="10" fill="#aec6ff" stroke="none"/>
    <path d="M30 50h16m-8-8v16m192-30h14m-7-7v14M260 61h10m-5-5v10"/>
    <g v-for="(color,i) in ['#ffba77','#567cff']" :key="color" :transform="i ? 'translate(40 36)' : 'translate(151 68) scale(.78)'">
      <rect x="7" y="8" width="123" height="125" rx="5" fill="#fafbff"/>
      <path d="M19 133V73h33v60M65 73h52v44H65z" fill="#d9e6ff"/>
      <path d="M0 45 12 5h114l12 40" :fill="color"/>
      <path d="M33 5 23 45h23l6-40m32 0 8 40h23L105 5" fill="white"/>
      <path v-for="n in 6" :key="n" :transform="'translate('+23*(n-1)+' 45)'" d="M0 0h23v5a11.5 11.5 0 0 1-23 0Z" :fill="n%2 ? color : '#fff'"/>
      <path d="M74 115V96h17v19m6 0V87h13v28" fill="#ffe39e"/>
      <circle cx="45" cy="103" r="2" fill="#1e3777"/>
    </g>
    <path d="M15 172l4-42h36l4 42Z" fill="#ffab83"/>
    <path d="M28 137v-12a9 9 0 0 1 18 0v12"/>
    <path d="M214 145l34-13 33 13v28l-33 12-34-12Z" fill="#ffcf87"/>
    <path d="M214 145l34 12 33-12m-33 12v28m-17-46 34 12v12"/>
    <circle cx="162" cy="37" r="20" fill="#fff"/>
    <path d="m153 37 6 6 12-13" stroke="#365BEB" stroke-width="4"/>
  </svg>
</template>

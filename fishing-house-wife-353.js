/* Home departure — Run to the boat and narrow parallel standing legs for Theo. House exterior only. Supplied character art; shared reunion sprites and independent foreground masks. */
(()=>{
'use strict';
const art={"theoWalk":[66,100,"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"],"wifeIdle":[50,100,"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"],"wifeWalk":[57,100,"UklGRqYHAABXRUJQVlA4WAoAAAAQAAAAOAAAYwAAQUxQSCwDAAARZ6CgbRsWD8Lti4iojn0PAgBobdtmSJKX9GWW5yhn1s5ee3OtsdGoq4/W9o5te9bG2LYnjhrVlRnvv4rv+yI6ov8TQPor/5dpGHPsjocFTw9DC5hN6ahQB4Ddn9489UaIjkc6NgOnc2B3GnktLHAT/Ol/l8cezRza3d886bGkUMG8o0u3wXOVLrvmc/qfN1S5D4CqYmQRoFMa/4UNsDMSetsIuLIkbETI78vCr0F2lIRPgvwfCakNgXeFrAiys8IkbQRdXWc+QdjdNebX4VlkA1WYhXmYVREzPlCN+INBzN1c0j4e4rSQrW6GWK1ICi+D7WWOrtQuef1wcgaJ2X1Z4bPqdpIXVGmh1ZltkeJzIuq1AP772zF295Ok7CCi+QAw6+EcwI6JUyKNe8C5j7JNu5dPJ/9fnfcjSpYsK/stvOngLSKKyHu8BWsqFPISxM4QSSGZOEATylqAA5pnAgxqZvslheZ05PUJ1FWfNNfNjjwOwLOua+Y+s3WDUBoHsSa1mqcLp6ppwrXM3S3nKc1454ecuQXXxFLH785blhGrwqcWAMxE6O/lkjbcH36RTA7gHu4TsHf3S+8PAahwBwB8v/nbqC093Q/gHq4PQIkotdLpSRaYrXifiD6BclZHC+Z25gB2x0R0QIPyfMA84WS2k4hoQNWZtAETExH13uHkKhNfBNBw2Az6xgUAoxXrNaeBEQcAdCouat4uTOkTAKMVLc2I/lmUFCdwr5QUmlqzRPT7ItSl8dDeQ+7405G0XtXJ0KMk/6I6HTHarNCg5kWfqmb7jVeh6rWeWWWZ2V4XmcoAg0d9BpzT0SecqXi0nU6iIQb36VLrNIg2cJ2q5CjcClHSZkxJMx6uiYhoA4OGZj7zAxHR+AAHmE7nE66uGWLudTJutiKxzDMOtRhUJcqZ0cwBrlMYKdzDzOdQYzaeegeuiZnkOveBk1rwPxCfWua0swHiaIFazA/OoLC7Ig0wbzuFcC+JWc5UdBXpIgCYd8gd4EwstZwfiG1ypyOp7czm6BDzA8m5M1pIjjijpaRwagLRZQD3SXQNMO+SMsuBuiJ9+eVHSD3huikp9FZQOCBUBAAA8BYAnQEqOQBkAD7taqxQKaYkIqt5mjkwHYlsAMAl2leeN/7TmEe9vxh3Nu1zwGnL7zlP1iwpy+d2OpFbfeToiAV+avJV9hXDNbVt6hztSvnmmX1b24s2xTIG7byDOdseXCXNTa9X3VSKnGYdL6e+Cewl+hf2oTdGm2hHmWKZIlXNGTfnqLlIACZNzgVftIEHO6ZMWikTL9LtNQ+TwbirxcUzaf/Yn8NNkPv86tru+K4MtZEIPSTZN+wj+3wJgGAAAP79mgb581uhLXGS3KZoiFNigkb0Gnvq4MOd2qX4gBZaw9RtczWKF9QiOm+12YwsW6eV63y2qUuerVNGe+cMgiX6ddqZxS+uIQVh/zVPvzdW8GIewKikYV31hzRbps+X9BE+N/H/LHKkJamBQwu/Vv3Su8565aMh/kw/Dw//bLbYnTCZM+bF6e8b+7xBQr2QiuiLfgWuqZchVMNvKZ5+29t/tDxTVqCk4BhEK8T8bEhu9/aDvTyZ2er7mUNFpWa9OmoqsN1yhmaEEKS2iwv51KxAjzU8MvM55Gy/nNHtHFlsl8hts6AUKa85esvsEwtfelLxR1sTM+mobIEgWHN9NZ6q4d21FSqqjvppvtq0goZKcvyEmB9MRjWtfy609WDzfmkrd18j+Xt/V6zbDX2NoIUh8JhT+llgZA+nsmsg3oFLZbXMgcVaPCIZAM5ZABaI8PbIQsTzfUVjKEeo46jjTwbIhEDS6UuFP85Q+vSduylu300TH32wZCYRMRzaJ74MGIyjuCLDr+qtRXQ0JD+6n55rFvnhUzZyWFWRGtjf23SOg0LHG4cqwwZwmz847/sZ8Un/+Gx+LH+tMg5MFKxj0IFHVwjshWbZX6b2WFlnPLndHqPLzpuJKi3QbHE7VK0BOyIdeM5jSrxfJRp3DC8CBQLLtVg8uNGu6rSm9lFYghzWAwDkeJ530CkTcRZECgzwNCKZ8xbZARUFhE0AzwuCQrt/PBlymFfe9DZv5r3Ot4GERr9U7RKw6xpO5PuYuOTe1pvJu902c/pOw2eRfCuif/SajG63lGd3Vq12733Z8iNSH0Ef59o1PuE3zH/oE5ldwaUSQUSdLuZMSLB7VtKtOKuI+HwLfHm3QFPaNuc2kgjjoDVmq1c4u6mf3uWUbPQVWV63lvs1OziqbhVrnAVGt43oqpsptd6aT8PCt1zPZdf4bffVOOBoY2QMBYc3Hl651eIIEReIOcKTxfD47jDtHiFjxxy8ZUwjCaHgd3v4G5vWvXo3QTiKUpmVyNwjErlrxMDODoOInyx9jFoeJaNaiYa1OO5jiNJqdceUfFri6WT5PnREkx1+vP2PzY3NcE2US9pq1lYMLkHnHeJxmcJe7U7CXIMwIX7cEHMwV3l6Sxad2kOAZ/uaOrh2rKwGn5tnNwJYRLGojR2hGGf3fisCWxW/M59P6fxnBnjTF/Grrln4r3G82OsN0+jpqwJuP80PZI7gAA=="],"hug":[71,100,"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"],"hands":[99,100,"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"],"kiss":[80,100,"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"],"highfive":[112,100,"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"]};
const legacy={"sit":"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","water":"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"};
// Shared, unchanged character sources for all cruise vignettes.
window.houseTravelSprites442=Object.freeze({theoWalk:art.theoWalk,wifeIdle:art.wifeIdle,wifeWalk:art.wifeWalk});
const H={wife:98,theo:100};
const img=(name,h=100,x=0)=>{const a=art[name],w=h*a[0]/a[1];return '<image href="data:image/webp;base64,'+a[2]+'" x="'+(x-w/2)+'" y="'+(-h)+'" width="'+w+'" height="'+h+'" pointer-events="none"/>'};
const oldImg=(name,x,y,w,h)=>'<image href="data:image/webp;base64,'+legacy[name]+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
const bgImage=(bg,clip)=>'<image href="'+bg+'" width="800" height="400" preserveAspectRatio="none" clip-path="url(#'+clip+')" pointer-events="none"/>';
const shadow='<ellipse cy="0" rx="14" ry="2.4" fill="#38291f" opacity=".17"/>';
const water=oldImg('water',-42,-105,109,109);
const clip=(id,d)=>'<clipPath id="'+id+'"><path d="'+d+'"/></clipPath>';
const srcScale='scale(0.45095828636)';
const sourcePath=d=>'<path transform="'+srcScale+'" d="'+d+'"/>';
// Each piece is independently clipped against the original 1774 × 887 background.
// Open water and open air between the veranda posts are deliberately excluded.
const roof=[
'M0 0H120L142 275L365 112L391 112L600 151L602 94L677 94L674 170L937 243L981 259L983 591L953 596L938 648L920 773L920 887H0Z',
'M921 249L1411 318L1411 336L1371 342L1341 374L1042 387L1019 361L994 342L938 303Z',
'M995 307L1028 310L1028 589L993 590Z',
'M1110 362L1139 363L1139 587L1110 589Z',
'M1338 335L1369 338L1368 500L1337 501Z',
'M942 294L961 298L1008 359L1008 382L994 370Z',
'M1058 309L1084 313L1025 380L1012 359Z',
'M1070 379L1090 375L1126 415L1126 438Z',
'M1162 373L1180 373L1138 425L1125 414Z',
'M1294 350L1314 352L1352 397L1352 415Z'
];
const hammock=[
'M1135 407L1140 408L1195 485L1190 487Z',
'M1140 419L1144 418L1179 465L1174 467Z',
'M1335 408L1340 410L1289 486L1283 485Z',
'M1332 420L1336 422L1305 465L1300 464Z',
'M1148 463Q1194 506 1232 496Q1273 481 1311 449L1309 460Q1277 502 1234 509Q1190 517 1147 476Z',
'M1151 477Q1191 525 1234 515Q1276 503 1307 464L1302 482Q1266 529 1237 529Q1190 532 1150 492Z',
'M1161 494Q1197 535 1238 526Q1274 517 1298 485L1292 500Q1267 539 1237 541Q1194 541 1161 505Z'
];
const rail=[
'M665 535L1524 539L1526 550L665 548Z',
'M667 520L692 520L692 600L668 600Z',
'M873 519L900 519L899 606L873 606Z',
'M1042 521L1074 521L1074 602L1042 601Z',
'M1161 525L1187 525L1187 602L1162 602Z',
'M1265 523L1293 525L1293 602L1265 602Z',
'M1494 523L1520 525L1520 605L1494 604Z',
'M1289 594L1295 540Q1304 495 1346 492L1432 494Q1477 497 1485 542L1484 597Z'
];
const deck=[
'M635 591L1533 592L1527 635L646 650Z',
'M863 637L914 640L918 803L904 812L878 806L875 676Z',
'M1059 635L1106 635L1103 789L1083 794L1060 782Z',
'M1248 635L1301 634L1297 809L1277 816L1250 809Z',
'M1336 637L1365 638L1366 773L1346 779L1337 773Z',
'M1427 633L1480 632L1477 788L1450 797L1431 788Z',
'M983 637L1009 637L1074 716L1072 745L1053 732Z',
'M1102 641L1126 641L1098 681L1098 748L1078 724Z',
'M1173 639L1198 641L1263 715L1261 742L1247 732Z',
'M1300 641L1321 641L1299 672L1295 718L1278 739L1278 711Z',
'M1366 639L1390 638L1450 726L1445 751L1429 740Z',
'M1399 639L1426 641L1362 720L1351 734L1351 706Z',
'M1488 601L1500 598L1513 614L1525 613L1538 638L1544 663L1540 683L1529 696L1518 697L1521 729L1512 731L1509 698L1494 695L1484 684L1480 663L1484 640Z'
];
const lightCoords=[[1082,347,12],[1128,365,8],[1177,377,9],[1212,375,7],[1252,367,7],[1290,367,10]];
const lightMask=lightCoords.map(([x,y,r])=>'<ellipse transform="'+srcScale+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+(r+1)+'"/>').join('');
const shore='M0 400H800V383L785 377L769 377L760 373L746 370L730 369L713 371L700 380L684 378L672 369L659 367L644 366L637 361L624 360L612 363L606 368L594 368L580 365L566 360L554 357L541 357L530 352L517 351L510 355L501 350L485 352L469 359L457 369L443 372L429 380L407 384L391 386L376 392L350 398Z';
const boatMask=[...roof,...hammock,...rail,...deck].map(sourcePath).join('')+lightMask+'<path d="'+shore+'"/>';
const defs='<defs>'+
clip('houseTheoUpper358','M-45 -105H45V-32H-45Z')+
clip('houseTheoLeft358','M-45 -37H1L3 -18L-1 5H-45Z')+
clip('houseTheoRight358','M-2 -37H45V5H-1L1 -18Z')+
clip('houseWifeUpper358','M-42 -105H42V-25H-42Z')+
clip('houseWifeLeft358','M-42 -30H1L2 -16L-1 5H-42Z')+
clip('houseWifeRight358','M-2 -30H42V5H-1L0 -16Z')+
clip('houseHandsUpper358','M-58 -105H58V-27H-58Z')+
clip('houseHandsLeg0358','M-54 -32H-28V5H-54Z')+
clip('houseHandsLeg1358','M-30 -32H-3V5H-30Z')+
clip('houseHandsLeg2358','M-2 -32H25V5H-2Z')+
clip('houseHandsLeg3358','M23 -32H54V5H23Z')+
clip('wifeWaterBody358','M-45 -108H26V-48L22 -37L23 5H-45Z')+
clip('wifePot358','M25 -40L30 -48L45 -48L70 -47V5H24V-20Z')+
clip('houseOpenings358','M154 148L206 147V208H154Z M298 149L371 155V265H298Z')+
 clip('housePairDoor434','M298 149L371 155V265H298Z')+
'<clipPath id="housePairOutside359" clipPathUnits="userSpaceOnUse"><rect x="-1000" y="-200" width="2000" height="400"/></clipPath>'+
'<clipPath id="housePairInside359" clipPathUnits="userSpaceOnUse"><rect x="-1000" y="-200" width="0" height="400"/></clipPath>'+
'<clipPath id="houseWall358"><path clip-rule="evenodd" d="M112 98H420V271H112Z M154 148L206 147V208H154Z M298 149L371 155V265H298Z"/></clipPath>'+
clip('housePlants358','M146 193L167 193L177 191L198 194L221 191L229 207L212 219L185 218L164 215L146 213Z')+
'<clipPath id="houseRail358">'+rail.map(sourcePath).join('')+'</clipPath></defs>';
const activityDefs='<defs>'+clip('homeLower360','M-45 -34H45V6H-45Z')+clip('homeBody360','M-45 -105H45V-34H-45Z')+clip('homeArm360','M10 -68H40V-43H10Z')+'<clipPath id="homeCore360"><path clip-rule="evenodd" d="M-45 -105H45V-34H-45Z M10 -68H40V-43H10Z"/></clipPath></defs>';
// Standing lower body, separate from the wide walking sprite.
// Match the charcoal trousers, grey seams and ochre boot soles of the supplied art.
const theoStandingLegs361='<g stroke-linejoin="round" stroke-linecap="round">'+
 '<path d="M-15 -38Q-2 -40 13 -37L12 -23L11 -7H2L1 -24H-1L-2 -7H-11L-13 -23Z" fill="#343738" stroke="#262829" stroke-width="1"/>'+
 '<path d="M-12 -34L-4 -33L-4 -9H-10L-11 -24Z" fill="#505253"/>'+
 '<path d="M3 -33L10 -34L9 -9H4Z" fill="#474a4a"/>'+
 '<path d="M0 -30V-24M-10 -14H-4M4 -14H10" fill="none" stroke="#747472" stroke-width=".8" opacity=".8"/>'+
 '<path d="M-11 -10H-3V-5L0 -3V0H-14Q-16 -1 -14 -5Z" fill="#303232" stroke="#292827" stroke-width=".9"/>'+
 '<path d="M3 -10H11V-5L14 -3V0H2V-4Z" fill="#3c3d3b" stroke="#292827" stroke-width=".9"/>'+
 '<path d="M-14 -1.4H0M2 -1.4H14" stroke="#c99b35" stroke-width="1.4"/></g>';
const activePose=(person,pose)=>{
 const sprite=img(person==='theo'?'theoWalk':'wifeIdle',H[person]);
 const upper=(pose==='throw'||pose==='repair')&&person==='theo'?'<g clip-path="url(#homeCore360)">'+sprite+'</g><g data-swing360 clip-path="url(#homeArm360)">'+sprite+'</g>':'<g clip-path="url(#homeBody360)">'+sprite+'</g>';
 const prop=pose==='tea'?'<g data-home-prop394 transform="translate(22 -45)"><path d="M-5 -5H5L4 3H-4Z" fill="#eee2c9" stroke="#796a50" stroke-width=".8"/><path d="M5 -3q6 -1 4 3q-1 2 -5 1" fill="none" stroke="#eee2c9" stroke-width="1.5"/><path d="M-1 -8q-2 -3 1 -5" fill="none" stroke="#fff1d2" stroke-width=".8" opacity=".7"/></g>':pose==='read'?'<g transform="translate(20 -44)"><path d="M-9 -5L0 -3 9 -5V5L0 7 -9 5Z" fill="#f3e5c4" stroke="#825b38" stroke-width="1.1"/><path d="M0 -3V7M-6 -2l4 1m4 0 4 -1" stroke="#ac9473" stroke-width=".8"/></g>':pose==='repair'?'<g data-home-prop394 transform="translate(25 -52) rotate(25)"><path d="M0 5V-10" stroke="#9b663d" stroke-width="2.5"/><path d="M-5 -11H5" stroke="#64696c" stroke-width="4" stroke-linecap="round"/></g>':'';
 return (person==='theo'?theoStandingLegs361:'<g clip-path="url(#homeLower360)">'+sprite+'</g>')+'<g data-upper360>'+upper+prop+'</g>';
};
const walking=(person)=>{const who=person==='wife'?'Wife':'Theo',name=person==='wife'?'wifeWalk':'theoWalk',sprite=img(name,H[person]);return '<g data-leg="left" clip-path="url(#house'+who+'Left358)">'+sprite+'</g><g data-leg="right" clip-path="url(#house'+who+'Right358)">'+sprite+'</g><g clip-path="url(#house'+who+'Upper358)">'+sprite+'</g>'};
const actor=person=>'<g data-actor358="'+person+'" display="none"><g data-shadow>'+shadow+'</g><g data-face><g data-pose="walk">'+walking(person)+'</g>'+
(person==='wife'?'<g data-pose="idle" display="none">'+img('wifeIdle',H.wife)+'</g><g data-pose="sit" display="none">'+oldImg('sit',-38,-77,83,77)+'</g><g data-pose="water" display="none"><g data-pour clip-path="url(#wifeWaterBody358)">'+water+'</g><g data-drops fill="#a5dcee"><ellipse cx="25" cy="-35" rx=".8" ry="2"/><ellipse cx="30" cy="-30" rx=".8" ry="1.8"/><ellipse cx="34" cy="-27" rx=".7" ry="1.6"/></g></g>':'<g data-pose="idle" display="none">'+activePose('theo','idle')+'</g>'+['weed','lean','talk','throw','watch','tea','repair'].map(p=>'<g data-pose="'+p+'" display="none">'+activePose(person,p)+'</g>').join(''))+(person==='wife'?'<g data-pose="throw" display="none">'+activePose(person,'throw')+'</g><g data-pose="watch" display="none">'+img('wifeIdle',H.wife)+'</g>'+['tea','read'].map(p=>'<g data-pose="'+p+'" display="none">'+activePose(person,p)+'</g>').join(''):'')+'</g></g>';
const pairHands=()=>{const sprite=img('hands',100);return [0,1,2,3].map(i=>'<g data-hand-leg="'+i+'" clip-path="url(#houseHandsLeg'+i+'358)">'+sprite+'</g>').join('')+'<g clip-path="url(#houseHandsUpper358)">'+sprite+'</g>'};
const pair=where=>'<g data-pair358="'+where+'" display="none"><g data-pair-shadow><ellipse cy="0" rx="25" ry="2.8" fill="#38291f" opacity=".17"/></g><g data-pair-face>'+
['hug','kiss','highfive','hands'].map(p=>'<g data-pair-pose="'+p+'" display="none">'+(p==='hands'?pairHands():img(p,100))+'</g>').join('')+'</g></g>';
const key=(t,x,y,inside=false,pose='walk',dir=1)=>({t,x,y,inside,pose,dir});
// Shared routine with continuous stair and doorway paths.
const duration360=96;
 // The entrance spans x=298–371. Theo's sprite can reach ~45 units from its centre.
 // He must finish behind the wall, not at x=280 where his arm still overlaps the doorway.
 const homeRestTheo434=244;
const stairsDown360=t=>[key(t,263,266,false,'walk',-1),...[[255,278],[245,290],[235,302],[225,314],[215,326],[205,340]].map(([x,y],i)=>key(t+(i+1)*.7,x,y,false,'walk',-1))];
const stairsUp360=t=>[key(t,205,340,false,'walk',1),...[[215,326],[225,314],[235,302],[245,290],[255,278],[263,266]].map(([x,y],i)=>key(t+(i+1)*.7,x,y,false,'walk',1))];
const exit360=[key(8,333,264,true,'walk',1),key(8.4,333,264,false,'walk',1)];
const home360=(x,t=91)=>[key(t,333,264,false,'walk',1),key(t+.4,333,264,true,'walk',-1),key(t+2.4,x,264,true,'idle',1),key(96,x,264,true,'idle',1)];
const room=[
 key(0,250,264,true,'walk',-1),key(2,178,264,true,'idle',1),key(5,178,264,true,'walk',1),...exit360,
 key(12,448,269,false,'sit',1),key(25,448,269,false,'walk',-1),...stairsDown360(30),key(36,218,368,false,'water',1),
 key(44,218,368,false,'walk',1),key(48,275,382,false,'walk',1),key(52,390,387,false,'walk',1),key(55,465,391,false,'watch',1),
 key(60,465,391,false,'throw',1),key(63,465,391,false,'watch',1),key(70,465,391,false,'throw',1),key(73,465,391,false,'watch',1),
 key(78,465,391,false,'walk',-1),key(82,390,387,false,'walk',-1),key(85,275,382,false,'walk',-1),...stairsUp360(87),...home360(250,93)];
const theoRoom360=[
 key(0,homeRestTheo434,264,true,'walk',-1),key(3,215,264,true,'idle',1),key(4,215,264,true,'walk',1),key(6,333,264,true,'walk',1),key(6.4,333,264,false,'walk',1),
 key(12,510,266,false,'lean',1),key(16,510,266,false,'walk',-1),key(17.5,505,266,false,'talk',-1),key(24,505,266,false,'walk',-1),
 ...stairsDown360(28),key(36,150,356,false,'weed',-1),
 key(43,150,356,false,'walk',1),key(46,275,382,false,'walk',1),key(49,390,387,false,'walk',1),key(54,515,391,false,'watch',1),
 key(56,515,391,false,'throw',1),key(59,515,391,false,'watch',1),key(65,515,391,false,'throw',1),key(68,515,391,false,'watch',1),key(73,515,391,false,'throw',1),key(76,515,391,false,'walk',-1),
 key(79,390,387,false,'walk',-1),key(82,275,382,false,'walk',-1),...stairsUp360(84),...home360(homeRestTheo434,90)];
// V394 — alternate a second, non-identical day with terrace tea, reading,
 // maintenance and a walk to the shore; all tracks reuse the original depth masks.
 const wifeDay394=[
 key(0,250,264,true,'idle',1),key(3,250,264,true,'walk',1),key(7,333,264,true,'walk',1),key(7.4,333,264,false,'walk',1),
 key(12,450,266,false,'tea',1),key(22,450,266,false,'walk',1),key(25,510,266,false,'read',1),key(36,510,266,false,'walk',-1),
 ...stairsDown360(43),key(52,310,380,false,'walk',1),key(57,440,387,false,'watch',1),key(69,440,387,false,'walk',-1),key(77,205,340,false,'walk',1),...stairsUp360(77),...home360(250,91)];
 const theoDay394=[
 key(0,homeRestTheo434,264,true,'idle',1),key(3,homeRestTheo434,264,true,'walk',1),key(6,333,264,true,'walk',1),key(6.4,333,264,false,'walk',1),
 key(12,487,266,false,'tea',-1),key(22,487,266,false,'walk',1),key(27,605,264,false,'repair',1),key(36,605,264,false,'walk',-1),
 ...stairsDown360(42),key(51,345,382,false,'walk',1),key(57,487,388,false,'watch',1),key(69,487,388,false,'walk',-1),key(78,205,340,false,'walk',1),...stairsUp360(78),...home360(homeRestTheo434,92)];
 const throws360=[{t:56.75,x:515},{t:60.75,x:465},{t:65.75,x:515},{t:70.75,x:465},{t:73.75,x:515}];
const skipFx360='<g data-skip360 display="none"><circle data-stone360 r="1.7" fill="#d2c3a5" stroke="#67594c" stroke-width=".5"/>'+[0,1,2].map(i=>'<g data-ring360="'+i+'" display="none"><ellipse fill="none" stroke="#e0f1ee" stroke-width=".85"/><ellipse fill="none" stroke="#c0e0df" stroke-width=".55"/></g>').join('')+'</g>';
const gardenFx360='<g data-weeds360 display="none" transform="translate(126 358)" stroke="#668048" fill="none" stroke-width="1.2" stroke-linecap="round"><path d="M0 0q-4 -5 -5 -7M0 0q4 -7 5 -9M0 0q0 -6 -1 -10"/><path d="M8 1q-3 -5 -3 -7M8 1q4 -5 5 -6"/></g>';
const welcome=[key(0,333,264,false,'idle',1),key(6.6,333,264,false,'walk',1),key(7.5,343,264,false,'walk',1)];
const returning=[key(0,651,264,false,'hidden',-1),key(4.5,651,264,false,'walk',-1),key(5.3,590,264,false,'walk',-1),key(7.5,374,264,false,'walk',-1)];
// Choose one arrival story per visit; never reroll during animation.
const welcomeSit369=[key(0,448,269,false,'sit',1),key(4.5,448,269,false,'sit',1),key(4.8,448,269,false,'walk',-1),key(6.6,343,264,false,'idle',1),key(7.5,343,264,false,'idle',1)];
const welcomeGarden369=[key(0,218,368,false,'water',1),key(2.4,218,368,false,'walk',-1),key(3.0,205,340,false,'walk',1),...[[215,326],[225,314],[235,302],[245,290],[255,278],[263,266]].map(([x,y],i)=>key(3.0+(i+1)*.52,x,y,false,'walk',1)),key(7.5,343,264,false,'idle',1)];
const returningInside369=[...returning,key(8.15,333,264,false,'walk',-1),key(8.5,333,264,true,'walk',-1),key(10.0,homeRestTheo434,264,true,'idle',-1)];
function sample(track,t){let i=0;while(i+1<track.length&&t>=track[i+1].t)i++;const a=track[i],b=track[i+1]||a,u=b.t===a.t?0:Math.min(1,Math.max(0,(t-a.t)/(b.t-a.t)));return {...a,x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}}
const clamp=x=>Math.min(1,Math.max(0,x));
const lerp=(a,b,u)=>a+(b-a)*clamp(u);
const show=(el,yes)=>{const v=yes?'inline':'none';if(el.getAttribute('display')!==v)el.setAttribute('display',v)};
const set=(el,v)=>{if(el.getAttribute('transform')!==v)el.setAttribute('transform',v)};
const rotate=(el,deg,x,y)=>{if(el)set(el,'rotate('+deg+' '+x+' '+y+')')};
let serial=0,greetings=0,departureHandler=null,cruiseDepartureHandler441=null,activityHandler432=null;
// Test playback is local to the mounted scene; never touches saved progress.
const clips432={tea:[true,12,21],read:[true,25,35],repair:[true,27,35],shore:[true,56,68],sit:[false,12,24],water:[false,36,43],weed:[false,36,43],lean:[false,12,16],talk:[false,18,24],walk:[false,44,55],skip:[false,56,75],return:[false,84,96],entry:[null,10.5,13.8]};
window.houseActivity432=id=>activityHandler432?activityHandler432(id):false;
window.houseDepart362=done=>departureHandler?departureHandler(done):false;
window.houseCruiseDepart441=done=>cruiseDepartureHandler441?cruiseDepartureHandler441(done):false;
function activate(id,arrive,celebration){
 const root=document.querySelector('[data-house-life358="'+id+'"]');if(!root)return;
 const selectors432=new Map(),q=s=>{if(!selectors432.has(s))selectors432.set(s,root.querySelector(s));return selectors432.get(s)},svg=root.ownerSVGElement;
 const indoor=q('[data-indoor358]'),outdoor=q('[data-outdoor358]'),ground=q('[data-ground360]'),w=q('[data-actor358="wife"]'),t=q('[data-actor358="theo"]'),po=q('[data-pair358="outside"]'),pi=q('[data-pair358="inside"]');
 const pairOutsideClip=q('#housePairOutside359 rect'),pairInsideClip=q('#housePairInside359 rect');
 po.setAttribute('clip-path','url(#housePairOutside359)');pi.setAttribute('clip-path','url(#housePairInside359)');
 const mask=svg?.querySelector('#houseForeground351');if(mask)mask.innerHTML=boatMask;
 const dock=svg?.querySelector('.houseDock351'),boat=dock?.querySelector('[data-port-boat]'),wake=dock?.querySelector('.houseWake351');
 const boatW=440,boatH=boatW*225/340;
 if(boat){boat.setAttribute('x','0');boat.setAttribute('y',String(-boatH));boat.setAttribute('width',String(boatW));boat.setAttribute('height',String(boatH))}
 if(dock){dock.style.animation='none';dock.style.opacity='0'}
 const reduced=!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const arrivalNight369=svg?.dataset.homeNight364==='true';
 const cruiseWelcome449=svg?.closest('.coastFrame90')?.dataset.cruiseHug449==='true';let cruiseHugShown449=false;
 const arrivalMode369=!arrive?'none':cruiseWelcome449?'door':Math.random()<.5?'door':arrivalNight369?'inside':Math.random()<.5?'garden':'sit';
 const arrivalWelcome369=arrivalMode369==='garden'?welcomeGarden369:arrivalMode369==='sit'?welcomeSit369:welcome;
 let departure=null,cruiseDeparture441=null,lastTheo=null,lastWife=null,nightMode=null,nightStart=0,nightTracks=null,dayStart=arrive?13.8:0;
 let manual432=null,skipArrival432=false,virtual432=0,lastReal432=performance.now();
 function playActivity432(id){
  if(!root.isConnected||departure||cruiseDeparture441)return false;
  if(id!=='auto'&&!Object.prototype.hasOwnProperty.call(clips432,id))return false;
  skipArrival432=true;nightMode=null;nightTracks=null;dayStart=virtual432;
  manual432=id==='auto'?null:{clip:clips432[id],start:virtual432};
  return true;
 }
 activityHandler432=playActivity432;
 const hearts=q('[data-hearts364]'),doorGlow=q('[data-door-glow365]');
  let doorLevel=0,lastLightFrame=performance.now();
  const lightNight=()=>clamp(Number(svg?.dataset.homeGlow365)||0);
  const nearDoor=(x,y)=>Math.exp(-(((x-333)/42)**2+((y-264)/14)**2));
  function lightActor(el,x,y,inside){const n=lightNight(),local=inside?1:nearDoor(x,y),amount=n*local;el.style.filter=(inside?'':'url(#homeActorGrade362) ')+'brightness('+(1+amount*(inside ? .10 : .68)).toFixed(3)+') sepia('+(amount*.16).toFixed(3)+') saturate('+(1+amount*.14).toFixed(3)+')'}
  function lightDoor(now){const dt=Math.min(.1,Math.max(0,(now-lastLightFrame)/1000));lastLightFrame=now;const approach=Math.max(...[lastTheo,lastWife].filter(Boolean).map(s=>nearDoor(s.x,s.y)),0);const goal=lightNight()*(.30+.48*approach);doorLevel=reduced?goal:lerp(doorLevel,goal,1-Math.exp(-dt*3.4));doorGlow?.setAttribute('opacity',doorLevel.toFixed(3))}
 function startDeparture(done){
  if(!root.isConnected||!boat||!dock)return false;
  if(cruiseDeparture441)return false;
  if(departure)return true;
  if(reduced){queueMicrotask(done);return true}
  const origin=lastTheo||key(0,333,264,true,'idle',1),wife=lastWife||key(0,356,264,false,'idle',1);
  const points=[{...origin,t:0,pose:'run'}];
  let elapsed=0;
  function add(x,y,inside){const prev=points[points.length-1],distance=Math.hypot(x-prev.x,y-prev.y);prev.dir=x<prev.x?-1:x>prev.x?1:prev.dir;elapsed+=Math.max(.09,distance/200);points.push(key(elapsed,x,y,inside,'run',prev.dir))}
  if(origin.inside){add(333,264,true);add(333,264,false)}
  else if(origin.y>274){add(205,340,false);for(const [x,y] of [[215,326],[225,314],[235,302],[245,290],[255,278],[263,266]])add(x,y,false)}
  add(590,264,false);add(651,264,false);
  const now=performance.now(),sceneAge=skipArrival432?13.8:virtual432;
  const boardAt=Math.max(elapsed,arrive?4.5-sceneAge:0);
  departure={now,points,boardAt,end:boardAt+1.65,wife:{...wife,pose:wife.pose==='sit'?'sit':'idle'},done,completed:false};
  return true;
 }
 departureHandler=startDeparture;
 function tripBag441(actor,person){
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('data-cruise-bag441',person);g.setAttribute('display','none');
  const leather=person==='theo'?'#906344':'#7a6268',edge=person==='theo'?'#513f32':'#493e4a';
  g.innerHTML='<ellipse cx="0" cy="27" rx="14" ry="3" fill="#362e29" opacity=".19"/><path d="M-5 -3V-8Q0 -11 5 -8V-3" stroke="'+edge+'" stroke-width="2.3" fill="none" stroke-linecap="round"/><rect x="-13" y="-3" width="26" height="28" rx="3" fill="'+leather+'" stroke="'+edge+'" stroke-width="1.5"/><path d="M-11 0H10V4H-11Z" fill="#e1c4a0" opacity=".45"/><path d="M-7 -2V24M7 -2V24" stroke="'+edge+'" stroke-width="2.2" opacity=".85"/><path d="M-8 9H-5M6 9H9" stroke="#dac493" stroke-width="2" stroke-linecap="round"/><rect x="-11" y="24" width="5" height="4" rx="1" fill="#302d2b"/><rect x="6" y="24" width="5" height="4" rx="1" fill="#302d2b"/>';
  actor.append(g);return g;
 }
 const tripTheo441=tripBag441(t,'theo'),tripWife441=tripBag441(w,'wife');
 function drawTripBag441(el,person,pos,age){
  const yes=pos.pose!=='hidden'&&!pos.inside;show(el,yes);if(!yes)return;
  const offset=person==='theo'?-26:28, bob=reduced?0:Math.sin(age*10)*1.25;
  set(el,'translate('+offset+' '+(-30+bob)+') rotate('+(reduced?0:Math.sin(age*10)*2.1)+')');
 }
 function startCruiseDeparture441(done){
  if(!root.isConnected||departure||cruiseDeparture441||typeof done!=='function')return false;
  if(reduced){queueMicrotask(done);return true}
  const theoOrigin=lastTheo||key(0,244,264,true,'idle',1),wifeOrigin=lastWife||key(0,250,264,true,'idle',1);
  // First follow the existing stair and door paths, so the current routine never teleports.
  const approach=(origin,target)=>nightPath364(origin,target).map(p=>({...p,t:p.t*.63}));
  const a=approach(theoOrigin,232),b=approach(wifeOrigin,250);
  const packAt=Math.max(a.at(-1).t,b.at(-1).t)+.65;
  const walkOut=(track,stagger,person)=>{
   const last=track.at(-1),start=packAt+stagger;
   const exitY=264;
   return [...track,key(start,last.x,exitY,true,'walk',1),key(start+.85,333,exitY,true,'walk',1),key(start+1.05,333,exitY,false,'walk',1),key(start+1.4,380,exitY,false,'walk',1),key(start+3.45,590,exitY,false,'walk',1),key(start+4.0,651,exitY,false,'walk',1),key(start+4.3,654,exitY,false,'hidden',1)];
  };
  const tracks={theo:walkOut(a,.85,'theo'),wife:walkOut(b,0,'wife')};
  cruiseDeparture441={now:performance.now(),tracks,packAt,boardAt:Math.max(tracks.theo.at(-1).t,tracks.wife.at(-1).t),end:Math.max(tracks.theo.at(-1).t,tracks.wife.at(-1).t)+1.65,done,completed:false};
  manual432=null;skipArrival432=true;nightMode=null;return true;
 }
 cruiseDepartureHandler441=startCruiseDeparture441;

 function drawBoat(sec){
  if(!boat||!dock)return;
  let x=478,y=294,scale=.88,dir=-1,opacity=1,wakeOpacity=.12;
  if(arrive&&!reduced){
   if(sec<1.85){const u=clamp(sec/1.85);x=825-340*u;y=249;scale=.23;dir=1;opacity=clamp((1.85-sec)/.26);wakeOpacity=.30}
   else if(sec<2.1){opacity=0;x=-35;y=319}
   else if(sec<4.5){const u=clamp((sec-2.1)/2.4),ease=1-Math.pow(1-u,3);x=lerp(-35,478,ease);y=lerp(319,294,ease);scale=lerp(1,.88,ease);opacity=clamp(u*6);wakeOpacity=lerp(.42,.12,ease)}
  }
  dock.style.opacity=String(opacity);dock.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
  boat.setAttribute('transform',dir<0?'translate('+boatW+' 0) scale(-1 1)':'');
  if(wake){wake.style.animation='none';wake.style.opacity=String(wakeOpacity);set(wake,dir<0?'translate(-85 0)':'translate(70 0)')}
 }
 const actorCache432=new WeakMap();
 function drawActor(el,person,s,sec){
  let cache=actorCache432.get(el);if(!cache){cache=new Map();actorCache432.set(el,cache)}
  const part=k=>{if(!cache.has(k))cache.set(k,el.querySelector(k));return cache.get(k)};
  if(!cache.has('poses'))cache.set('poses',[...el.querySelectorAll('[data-pose]')]);
  if(s.pose!=='hidden'){if(person==='theo')lastTheo={...s};else lastWife={...s}}
  if(s.pose==='hidden'||(person==='theo'&&s.inside&&s.pose==='idle'&&s.x===homeRestTheo434)){show(el,false);return}show(el,true);
  const parent=s.inside?indoor:s.y>274?ground:outdoor;if(el.parentNode!==parent)parent.appendChild(el);
  set(el,'translate('+s.x+' '+s.y+')');lightActor(el,s.x,s.y,s.inside);
  const face=part('[data-face]'),running=s.pose==='run',walk=s.pose==='walk'||running,step=walk&&!reduced?Math.sin(sec*Math.PI*2*(running?3.5:person==='theo'?2.15:1.75)):0;
  const dir=person==='wife'?(s.pose==='walk'||s.pose==='idle'||s.pose==='watch'||s.pose==='throw'||s.pose==='tea'||s.pose==='read'?-s.dir:s.dir):s.dir;
  const shadow=part('[data-shadow]'),shadowOpacity=s.inside?'0':'1';if(shadow.getAttribute('opacity')!==shadowOpacity)shadow.setAttribute('opacity',shadowOpacity);
  for(const p of cache.get('poses'))show(p,p.getAttribute('data-pose')===(running?'walk':s.pose));
  set(face,'scale('+dir+' 1) translate(0 '+(-Math.abs(step)*(running?3:1))+') rotate('+(running?9+step*2:step*.65)+' 0 -3)');
  const upper=part('[data-pose="'+s.pose+'"] [data-upper360]'),swing=part('[data-pose="'+s.pose+'"] [data-swing360]');
  let tilt=0;
  if(s.pose==='weed')tilt=48+Math.sin(sec*3.1)*12;
  if(s.pose==='lean')tilt=10+Math.sin(sec*1.6)*1.3;
  if(s.pose==='talk')tilt=3+Math.sin(sec*3.4)*3;
  if(s.pose==='tea')tilt=-3+Math.sin(sec*1.6)*2;
  if(s.pose==='read')tilt=5+Math.sin(sec*.7)*1.5;
  if(s.pose==='repair'){tilt=9+Math.sin(sec*4)*6;rotate(swing,-22+Math.sin(sec*6)*22,10,-60)}
  if(s.pose==='throw'){const phase=Math.max(0,Math.min(1,(sec-(s.t||0))/1.1));tilt=8*Math.sin(phase*Math.PI*2);rotate(swing,-48*Math.sin(phase*Math.PI),10,-60)}
  rotate(upper,reduced?0:tilt,0,-34);
  const pivot=person==='wife'?-26:-33;
  rotate(part('[data-leg="left"]'),step*(running?22:13),-5,pivot);
  rotate(part('[data-leg="right"]'),-step*(running?22:13),5,pivot);
  const pour=part('[data-pour]'),drops=part('[data-drops]');
  if(pour)rotate(pour,reduced?0:Math.sin(sec*2.5)*1.5,0,-30);
  if(drops){set(drops,'translate(0 '+((sec*18)%8)+')');drops.setAttribute('opacity',String(1-(sec*2%1)*.7))}
 }
 function drawPair(el,pose,x,opacity,sec,inside){
  show(el,opacity>0);if(opacity<=0)return;
  el.setAttribute('opacity',String(opacity));
  el.querySelector('[data-pair-shadow]').setAttribute('opacity',inside?'0':'1');
  set(el,'translate('+x+' 264)');lightActor(el,x,264,inside);
  for(const p of el.querySelectorAll('[data-pair-pose]'))show(p,p.getAttribute('data-pair-pose')===pose);
  const phase=pose==='hands'&&!reduced?Math.sin(sec*Math.PI*3.1):0,breath=pose==='hands'?-Math.abs(phase)*.7:Math.sin(sec*3)*.35;
  set(el.querySelector('[data-pair-face]'),'scale(-1 1) translate(0 '+breath+') rotate('+(phase*.45)+' 0 -4)');
  const pivots=[-38,-16,13,35];pivots.forEach((pivot,i)=>rotate(el.querySelector('[data-hand-leg="'+i+'"]'),(i%2===0?1:-1)*phase*6,pivot,-28));
 }
 function arrivalPair434(sec){
  show(w,false);show(t,false);
  const pose=sec<9.3?'hug':sec<10.5?celebration:'hands';
  // Walk past the whole door jamb: at x=230 the complete pair is behind the facade.
  const x=sec<10.5?356:sec<12.15?lerp(356,333,(sec-10.5)/1.65):lerp(333,230,(sec-12.15)/1.65);
  const entering=pose==='hands'&&sec>=11.4;
  lastTheo=key(sec,x+14,264,x<333,'idle',1);lastWife=key(sec,x-14,264,x<333,'idle',-1);
  const cut=entering?lerp(270,371,(sec-11.4)/.75)-x:-1000;
  pairOutsideClip.setAttribute('x',String(cut));pairOutsideClip.setAttribute('width',String(1000-cut));pairInsideClip.setAttribute('width',String(1000+cut));
  drawPair(po,pose,x,cut<56?1:0,sec,false);drawPair(pi,pose,x,entering&&x>240?1:0,sec,true);
  heart364(x,151,greetings%3!==0?sec-7.85:-1);
 }
 function heart364(x,y,age){
  const visible=!reduced&&age>=0&&age<1.65;show(hearts,visible);if(!visible)return;
  const u=age/1.65;hearts.setAttribute('opacity',String(Math.min(1,u*7)*Math.min(1,(1-u)*3)*.84));
  set(hearts,'translate('+x+' '+(y-u*22)+') scale('+(0.76+.18*Math.sin(u*Math.PI))+')');
 }
 function nightPath364(origin,target){
  const o=origin||key(0,target,264,true,'idle',1),points=[{...o,t:0,pose:'walk'}];let time=0;
  function add(x,y,inside,pose='walk'){
   const prev=points[points.length-1],d=Math.hypot(x-prev.x,y-prev.y);
   prev.dir=x<prev.x?-1:x>prev.x?1:prev.dir;time+=Math.max(.15,d/82);points.push(key(time,x,y,inside,pose,prev.dir));
  }
  if(!o.inside){
   if(o.y>274){
    if(o.x<280&&o.y<340){add(263,266,false)}
    else{add(205,340,false);for(const [x,y] of [[215,326],[225,314],[235,302],[245,290],[255,278],[263,266]])add(x,y,false)}
   }
   add(333,264,false);add(333,264,true);
  }
  add(target,264,true,'idle');return points;
 }
 function nightDraw364(sec){
  if(!nightTracks)return;
  const age=reduced?999:Math.max(0,sec-nightStart);
  drawActor(w,'wife',sample(nightTracks.wife,age),age);drawActor(t,'theo',sample(nightTracks.theo,age),age);
  show(q('[data-skip360]'),false);show(q('[data-weeds360]'),false);show(hearts,false);
 }
 function sortGround364(){if(w.parentNode===ground&&t.parentNode===ground&&ground.lastElementChild!==t)ground.appendChild(t)}
 function drawHomeFx360(tt){
 const fx=q('[data-skip360]'),weeds=q('[data-weeds360]'),stone=fx.querySelector('[data-stone360]');
 show(weeds,tt>=36&&tt<43);if(tt>=36&&tt<43){weeds.setAttribute('opacity',String(1-.55*clamp((tt-36)/8)));set(weeds,'translate(126 '+(358+Math.sin(tt*5)*.8)+')')}
 const event=throws360.filter(e=>tt>=e.t&&tt<e.t+2.35).pop();show(fx,!!event&&!reduced);if(!event||reduced)return;
 const age=tt-event.t,origin=[event.x+20,336],hits=[[585,370],[631,368],[669,366]],times=[.48,.82,1.08];
 let prev=origin,prevTime=0,visible=false;
 for(let i=0;i<3;i++){
  const hit=hits[i],time=times[i];
  if(age>=prevTime&&age<time){const u=(age-prevTime)/(time-prevTime);stone.setAttribute('cx',String(lerp(prev[0],hit[0],u)));stone.setAttribute('cy',String(lerp(prev[1],hit[1],u)-Math.sin(u*Math.PI)*(i===0?19:i===1?10:5)));visible=true}
  const ring=fx.querySelector('[data-ring360="'+i+'"]'),a=age-time;show(ring,a>=0&&a<1.1);if(a>=0&&a<1.1){set(ring,'translate('+hit.join(' ')+')');ring.setAttribute('opacity',String((1-a/1.1)*.8));ring.querySelectorAll('ellipse').forEach((el,j)=>{el.setAttribute('rx',String(2+a*(14-j*4)));el.setAttribute('ry',String(.7+a*(4-j)));})}
  prev=hit;prevTime=time;
 }
 show(stone,visible);
}
const start=performance.now();let lastPaint397=-Infinity;
  const coast=svg?.closest('#coastWidget');
  function frame(now){
   if(!root.isConnected){if(departureHandler===startDeparture)departureHandler=null;if(cruiseDepartureHandler441===startCruiseDeparture441)cruiseDepartureHandler441=null;if(activityHandler432===playActivity432)activityHandler432=null;return}
   if(document.hidden||(!departure&&!cruiseDeparture441&&coast?.classList.contains('paused'))){lastReal432=now;setTimeout(()=>requestAnimationFrame(frame),200);return}
   if(!reduced&&now-lastPaint397<30){requestAnimationFrame(frame);return}
   lastPaint397=now;virtual432+=Math.min(reduced?1:.12,Math.max(0,(now-lastReal432)/1000));lastReal432=now;lightDoor(now);
  if(cruiseDeparture441){
   const d=cruiseDeparture441,age=(now-d.now)/1000;
   show(hearts,false);show(po,false);show(pi,false);show(q('[data-skip360]'),false);show(q('[data-weeds360]'),false);
   if(age<d.boardAt){
    drawBoat(13.8);
    const pTheo=sample(d.tracks.theo,age),pWife=sample(d.tracks.wife,age);
    drawActor(t,'theo',pTheo,age);drawActor(w,'wife',pWife,age);
    if(age>=d.packAt&&w.parentNode===t.parentNode&&w.parentNode&&w.parentNode.lastElementChild!==w)w.parentNode.appendChild(w);
    if(age>=d.packAt){drawTripBag441(tripTheo441,'theo',pTheo,age);drawTripBag441(tripWife441,'wife',pWife,age)}
   }else{
    show(t,false);show(w,false);
    if(dock&&boat){const u=clamp((age-d.boardAt)/1.65),x=lerp(478,840,u*u);dock.style.opacity='1';dock.style.transform='translate('+x+'px,294px) scale(.88)';boat.setAttribute('transform','translate('+boatW+' 0) scale(-1 1)');if(wake){wake.style.opacity=String(lerp(.12,.52,u));set(wake,'translate(-85 0)')}}
   }
   if(age>=d.end){if(!d.completed){d.completed=true;d.done()}return}
   requestAnimationFrame(frame);return;
  }
  if(departure){
   const d=departure,age=(now-d.now)/1000;show(hearts,false);show(po,false);show(pi,false);show(q('[data-skip360]'),false);show(q('[data-weeds360]'),false);
   drawActor(w,'wife',d.wife,age);
   if(age<d.boardAt){
    drawBoat(skipArrival432?13.8:virtual432);
    const pos=sample(d.points,age);if(age>=d.points[d.points.length-1].t)pos.pose='idle';
    drawActor(t,'theo',pos,age);
   }else{
    show(t,false);
    const u=clamp((age-d.boardAt)/1.65),x=lerp(478,840,u*u);
    dock.style.opacity='1';dock.style.transform='translate('+x+'px,294px) scale(.88)';
    boat.setAttribute('transform','translate('+boatW+' 0) scale(-1 1)');
    if(wake){wake.style.opacity=String(lerp(.12,.52,u));set(wake,'translate(-85 0)')}
   }
   if(age>=d.end){if(!d.completed){d.completed=true;d.done()}return}
   requestAnimationFrame(frame);return;
  }
  const sec=virtual432+(reduced&&arrive?13.8:0);drawBoat(skipArrival432?Math.max(sec,13.8):sec);
   if(manual432){
    const [alternate,from,to]=manual432.clip,tt=from+Math.max(0,virtual432-manual432.start);
    show(po,false);show(pi,false);show(hearts,false);
    if(alternate===null){arrivalPair434(Math.min(tt,to));show(q('[data-skip360]'),false);show(q('[data-weeds360]'),false)}else{
     drawActor(w,'wife',sample(alternate?wifeDay394:room,Math.min(tt,to)),tt);
     drawActor(t,'theo',sample(alternate?theoDay394:theoRoom360,Math.min(tt,to)),tt);
     if(alternate){show(q('[data-skip360]'),false);show(q('[data-weeds360]'),false)}else drawHomeFx360(tt);
     sortGround364();
    }
    if(tt>=to){manual432=null;dayStart=sec;nightMode=null;window.dispatchEvent(new CustomEvent('houseactivity432end'))}
   }
  else if(arrive&&!skipArrival432&&arrivalMode369==='inside'&&sec<13.8){
   show(hearts,false);show(po,false);show(pi,false);
   // She is already indoors and does not see him arrive; he walks through the door alone.
   const wifeState=key(sec,250,264,true,'idle',1);
   if(sec<8.5){show(w,false);lastWife=wifeState}else drawActor(w,'wife',wifeState,sec);
   drawActor(t,'theo',sample(returningInside369,sec),sec);
  }
  else if(arrive&&!skipArrival432&&sec<7.5){show(hearts,false);drawActor(w,'wife',sample(arrivalWelcome369,sec),sec);drawActor(t,'theo',sample(returning,sec),sec);show(po,false);show(pi,false)}
   else if(arrive&&!skipArrival432&&sec<13.8){
    arrivalPair434(sec);
    if(cruiseWelcome449&&!cruiseHugShown449){cruiseHugShown449=true;window.dispatchEvent(new CustomEvent('housecruisehug449'))}
  }else{
   show(po,false);show(pi,false);
   const night=svg?.dataset.homeNight364==='true'||svg?.dataset.homeRain394==='true';
   if(night!==nightMode){
    const was=nightMode;nightMode=night;
    if(night){nightStart=sec;nightTracks={wife:nightPath364(lastWife,250),theo:nightPath364(lastTheo,homeRestTheo434)}}
    else if(was===true){dayStart=sec;nightTracks=null}
   }
   if(night)nightDraw364(sec);
   else{
    const elapsed=Math.max(0,sec-dayStart),tt=elapsed%duration360;
    const loop=Math.floor(elapsed/duration360),alternate=loop%2===0;
    drawActor(w,'wife',sample(alternate?wifeDay394:room,tt),tt);
    drawActor(t,'theo',sample(alternate?theoDay394:theoRoom360,tt),tt);
    if(alternate){show(q('[data-skip360]'),false);show(q('[data-weeds360]'),false)}else drawHomeFx360(tt);
    heart364(alternate?470:477,157,alternate?tt-15.5:tt-19.2);
   }
   sortGround364();
  }
  if(!reduced)requestAnimationFrame(frame);else setTimeout(()=>frame(performance.now()),1000);
 }
 frame(start);
}
window.houseWife353=(bg,arrive=false)=>{
 const id=++serial,celebration=arrive&&++greetings%3===0?'highfive':'kiss';
 queueMicrotask(()=>activate(id,arrive,celebration));
 return '<g data-house-life358="'+id+'" pointer-events="none" aria-label="Retour à la maison">'+defs+activityDefs+
 '<g data-indoor358 clip-path="url(#houseOpenings358)"><g clip-path="url(#housePairDoor434)">'+pair('inside')+'</g></g>'+bgImage(bg,'houseWall358')+bgImage(bg,'housePlants358')+
 '<g data-pot364 transform="translate(218 368)" filter="url(#homePropGrade364)"><ellipse cx="46" cy="0" rx="19" ry="3" fill="#392f23" opacity=".18"/><g clip-path="url(#wifePot358)">'+water+'</g></g>'+
 '<defs><radialGradient id="homeDoorPool365"><stop stop-color="#ffe4ae" stop-opacity=".47"/><stop offset=".48" stop-color="#ffd395" stop-opacity=".21"/><stop offset="1" stop-color="#ffbb6c" stop-opacity="0"/></radialGradient><radialGradient id="homeDoorAir365"><stop stop-color="#ffe8b7" stop-opacity=".15"/><stop offset="1" stop-color="#ffbc6b" stop-opacity="0"/></radialGradient></defs><g data-door-glow365 opacity="0" pointer-events="none"><path d="M309 254L361 254L403 277L284 277Z" fill="url(#homeDoorPool365)"/><ellipse cx="342" cy="228" rx="24" ry="36" fill="url(#homeDoorAir365)"/></g><g data-outdoor358>'+actor('wife')+actor('theo')+pair('outside')+'</g>'+bgImage(bg,'houseRail358')+skipFx360+gardenFx360+'<g data-ground360></g><g data-hearts364 display="none" pointer-events="none" fill="#eb8891" stroke="#b95062" stroke-width=".65"><path d="M0 5C-3 2-9-2-9-6C-9-12-3-13 0-8C3-13 9-12 9-6C9-2 3 2 0 5Z"/><path transform="translate(13 -9) scale(.52)" fill="#ffd2cb" d="M0 5C-3 2-9-2-9-6C-9-12-3-13 0-8C3-13 9-12 9-6C9-2 3 2 0 5Z"/></g></g>';
};
})();


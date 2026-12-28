// Online Examination System - logic (JavaScript)
// Developed by Krishna Kumar Bharti (BCA)
// Scratch se seekhne ke liye: data, calculations aur button actions yahin hain.
// Data browser ke LocalStorage me save hota hai, server ki zaroorat nahi.

function toast(m){let t=document.getElementById('toast');t.textContent=m;t.style.opacity=1;
setTimeout(()=>t.style.opacity=0,2600)}
function downloadCSV(name,rows){let csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
a.download=name;a.click();toast('CSV file download ho gayi')}
function barChart(id,labels,vals,color){let c=document.getElementById(id);if(!c)return;
let x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
let max=Math.max(...vals,1),bw=c.width/(labels.length*1.6);
vals.forEach((v,i)=>{let h=v/max*(c.height-55),px=30+i*(bw*1.6);
x.fillStyle=color||'#4f46e5';x.beginPath();x.roundRect(px,c.height-32-h,bw,h,5);x.fill();
x.fillStyle='#1e293b';x.font='bold 13px Arial';x.fillText(v,px,c.height-38-h);
x.font='12px Arial';x.fillText(labels[i],px,c.height-12);});}

const BANK={
cs:[["CPU ka full form?",["Central Processing Unit","Computer Personal Unit","Central Program Unit","Control Unit"],0],
["1 GB = ?",["1000 MB","1024 MB","512 MB","2048 MB"],1],
["Web page style karne ki language?",["HTML","Python","CSS","SQL"],2],
["Binary ka base?",["10","8","16","2"],3],
["DBMS ka example?",["MySQL","Chrome","Photoshop","VLC"],0],
["RAM kaisi memory hai?",["Permanent","Volatile","Optical","Magnetic"],1],
["IP address ka kaam?",["Speed","Storage","Device ki pehchan","Virus rokna"],2],
["OS ka example?",["MS Word","Windows","Chrome","Excel"],1]],
gk:[["Bharat ki rajdhani?",["Mumbai","Kolkata","New Delhi","Chennai"],2],
["Bihar ki rajdhani?",["Patna","Gaya","Muzaffarpur","Bhagalpur"],0],
["Sabse bada grah?",["Mars","Jupiter","Saturn","Earth"],1],
["Taj Mahal kahan hai?",["Delhi","Jaipur","Agra","Lucknow"],2],
["Bharat ka rashtriya pashu?",["Sher","Hathi","Bengal Tiger","Hiran"],2],
["Pani ka formula?",["CO2","H2O","O2","NaCl"],1],
["Olympic kitne saal me hota hai?",["2","3","4","5"],2],
["Sabse lambi nadi (Bharat)?",["Yamuna","Ganga","Godavari","Narmada"],1]],
math:[["15 x 6 = ?",["80","90","75","95"],1],
["144 ka square root?",["11","12","13","14"],1],
["100 ka 25% = ?",["20","25","30","40"],1],
["7 + 8 x 2 = ?",["30","23","24","15"],1],
["Prime number kaunsa hai?",["21","27","29","33"],2],
["Triangle ke kono ka yog?",["90°","180°","270°","360°"],1],
["2^5 = ?",["16","32","64","10"],1],
["45 / 9 + 5 = ?",["10","9","8","14"],0]]};
let Q=[],i=0,score=0,tInt,tLeft,answers=[],lifeUsed=false,cat='';
function start(c){cat=c;Q=BANK[c];i=0;score=0;answers=[];lifeUsed=false;
 home.style.display='none';result.style.display='none';quiz.style.display='block';
 lifeBtn.disabled=false;show()}
function show(){
 if(i>=Q.length)return finish();
 qno.textContent='Question '+(i+1)+' / '+Q.length;
 liveScore.textContent=score;bar.style.width=(i/Q.length*100)+'%';
 ques.textContent=Q[i][0];
 opts.innerHTML=Q[i][1].map((o,j)=>`<button class='gray' onclick='ans(${j},this)'>${o}</button>`).join('');
 tLeft=30;timer.textContent='⏱ 30s';clearInterval(tInt);
 tInt=setInterval(()=>{tLeft--;timer.textContent='⏱ '+tLeft+'s';
  if(tLeft<=0){clearInterval(tInt);answers.push(-1);i++;show()}},1000);}
function ans(j){clearInterval(tInt);answers.push(j);
 if(j===Q[i][2]){score+=4;toast('Sahi jawab! +4')}else{score-=1;toast('Galat! -1 (sahi: '+Q[i][1][Q[i][2]]+')')}
 i++;setTimeout(show,650)}
function lifeline(){if(lifeUsed)return;lifeUsed=true;lifeBtn.disabled=true;
 let wrong=Q[i][1].map((o,j)=>j).filter(j=>j!==Q[i][2]).sort(()=>Math.random()-.5).slice(0,2);
 [...opts.children].forEach((b,j)=>{if(wrong.includes(j))b.style.visibility='hidden'});
 toast('50:50 lifeline use ho gayi')}
function finish(){quiz.style.display='none';result.style.display='block';
 let name=prompt('Leaderboard ke liye apna naam likhein:','Krishna Kumar Bharti')||'Student';
 let lb=JSON.parse(localStorage.getItem('leaderboard')||'[]');
 lb.push({name:name,cat:cat,score:score,date:new Date().toLocaleDateString('en-IN')});
 lb.sort((a,b)=>b.score-a.score);localStorage.setItem('leaderboard',JSON.stringify(lb.slice(0,10)));
 let pct=Math.round(score/(Q.length*4)*100);
 result.innerHTML=`<h3 style='text-align:center'>Result: ${score} / ${Q.length*4} marks (${pct}%)</h3>`+
 Q.map((q,k)=>`<p>${k+1}. ${q[0]}<br><b style='color:${answers[k]===q[2]?'#16a34a':'#dc2626'}'>
 Aapka jawab: ${answers[k]>=0?q[1][answers[k]]:'Time out'} | Sahi: ${q[1][q[2]]}</b></p><br>`).join('')+
 `<button onclick='location.reload()'>Dobara Khelein</button>`;
 renderBoard();}
function renderBoard(){
 let lb=JSON.parse(localStorage.getItem('leaderboard')||'[]');
 board.innerHTML=lb.length?'<table><tr><th>Rank</th><th>Name</th><th>Category</th><th>Score</th><th>Date</th></tr>'+
 lb.map((x,i)=>`<tr><td>${i+1}</td><td>${x.name}</td><td>${x.cat.toUpperCase()}</td><td><b>${x.score}</b></td><td>${x.date}</td></tr>`).join('')+'</table>'
 :'<p>Abhi koi score save nahi hai. Quiz khelo aur leaderboard me naam lao!</p>';}
renderBoard();

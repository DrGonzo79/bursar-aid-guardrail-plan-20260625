const rows=[
 ['Avery P.','Drop BIO-102: 12→9 credits','$1,420','Maria Chen','Advisor needed'],
 ['Luis R.','Withdraw after census date','$890','Jamal Ortiz','Explaining options'],
 ['Nina W.','SAP pace below 67%','$2,100','Priya Shah','Red review'],
 ['DeShawn M.','Summer aid over-allocation','$740','Maria Chen','Pending docs']
];
function render(){document.getElementById('riskRows').innerHTML=rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><b>${r[2]}</b></td><td>${r[3]}</td><td><span class="pill">${r[4]}</span></td></tr>`).join('')}
render();
document.getElementById('simulate').addEventListener('click',()=>{rows.unshift(['Kai T.','Part-time switch before Pell check','$1,160','Auto-route','New red']);document.getElementById('warnings').textContent=Number(document.getElementById('warnings').textContent)+1;document.getElementById('redCases').textContent=Number(document.getElementById('redCases').textContent)+1;render();});

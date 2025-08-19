document.getElementById("loginForm")?.addEventListener("submit", (e)=>{
  e.preventDefault();
  alert("✅ تم تسجيل الدخول (وهمي حالياً)");
});

document.getElementById("addHive")?.addEventListener("click", ()=>{
  const hiveList = document.querySelector(".hive-list");
  const hiveDiv = document.createElement("div");
  hiveDiv.textContent = `خلية جديدة #${hiveList.children.length+1}`;
  hiveDiv.style.padding = "1rem";
  hiveDiv.style.background = "#fff";
  hiveDiv.style.borderRadius = "8px";
  hiveDiv.style.boxShadow = "0 1px 5px rgba(0,0,0,0.1)";
  hiveList.appendChild(hiveDiv);
});

function updateReadings(){
  document.getElementById("tempValue").textContent = (20 + Math.random()*10).toFixed(1);
  document.getElementById("humidityValue").textContent = (50 + Math.random()*20).toFixed(0);
  document.getElementById("soundValue").textContent = (30 + Math.random()*30).toFixed(0);
  document.getElementById("weightValue").textContent = (10 + Math.random()*5).toFixed(1);
}
setInterval(updateReadings, 3000);
updateReadings();
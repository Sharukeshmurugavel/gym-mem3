// Memberships
const memberships = [
  {name:"Basic Plan", price:"$20", desc:"Access to gym equipment."},
  {name:"Standard Plan", price:"$40", desc:"Gym + group classes."},
  {name:"Premium Plan", price:"$60", desc:"Gym + classes + personal trainer."}
];

function renderMemberships(){
  const container=document.getElementById("membershipList");
  container.innerHTML="";
  memberships.forEach(m=>{
    let div=document.createElement("div");
    div.className="membership";
    div.innerHTML=`<h3>${m.name}</h3><p>${m.desc}</p><p><b>${m.price}</b></p>
    <button onclick="goPayment('${m.name}','${m.price}')">Apply</button>`;
    container.appendChild(div);
  });
}

// Section switching
function showSection(id){
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Go to payment
function goPayment(name,price){
  let user = localStorage.getItem("loggedInUser");
  if(!user){ alert("Login first!"); openLoginModal(); return; }
  showSection("payment");
  document.getElementById("payFor").innerText=`Pay for ${name}`;
  document.getElementById("amount").value = price;
  localStorage.setItem("tempMembership", name);
}

// Pay now
function payNow(){
  const user = localStorage.getItem("loggedInUser");
  const membership = localStorage.getItem("tempMembership");
  if(!membership){ alert("No membership selected"); return; }
  // You can add validation for payment fields here
  localStorage.setItem(user+"_membership", membership);
  document.getElementById("appliedSection").style.display="block";
  document.getElementById("selectedMembership").innerText = membership;
  alert(`Payment successful for ${membership}!`);
  showSection("home");
}

// -------------------- LOGIN/REGISTER --------------------
const modal = document.getElementById("loginModal");
function openLoginModal(){ modal.style.display="flex"; }
function closeLoginModal(){ modal.style.display="none"; }
window.onclick=(e)=>{ if(e.target==modal) modal.style.display="none"; };

let isRegistering=false;
function switchToRegister(){
  isRegistering=true;
  document.getElementById("modalTitle").innerText="Register";
  document.getElementById("authBtn").setAttribute("onclick","register()");
  document.getElementById("authBtn").innerText="Register";
  document.getElementById("toggleAuth").innerHTML=`Already have account? <a href="#" onclick="switchToLogin()">Login here</a>`;
}
function switchToLogin(){
  isRegistering=false;
  document.getElementById("modalTitle").innerText="Login";
  document.getElementById("authBtn").setAttribute("onclick","login()");
  document.getElementById("authBtn").innerText="Login";
  document.getElementById("toggleAuth").innerHTML=`Don't have account? <a href="#" onclick="switchToRegister()">Register here</a>`;
}
function register(){
  let u=document.getElementById("username").value;
  let p=document.getElementById("password").value;
  if(!u||!p){ alert("Fill all fields"); return; }
  if(localStorage.getItem(u)){ alert("User exists!"); return; }
  localStorage.setItem(u,p);
  alert("Registered! Login now."); switchToLogin();
}
function login(){
  let u=document.getElementById("username").value;
  let p=document.getElementById("password").value;
  if(!u||!p){ alert("Fill all fields"); return; }
  if(localStorage.getItem(u)===p){
    alert("Welcome "+u);
    localStorage.setItem("loggedInUser",u);
    closeLoginModal();
    updateUI();
  }else{
    document.getElementById("loginError").style.display="block";
  }
}
function logout(){ localStorage.removeItem("loggedInUser"); updateUI(); }

// Update UI
function updateUI(){
  const user=localStorage.getItem("loggedInUser");
  if(user){
    document.getElementById("loginBtn").style.display="none";
    document.getElementById("logoutBtn").style.display="inline";
    document.getElementById("workoutTab").style.display="inline";
    document.getElementById("dietTab").style.display="inline";

    const membership=localStorage.getItem(user+"_membership");
    if(membership){
      document.getElementById("appliedSection").style.display="block";
      document.getElementById("selectedMembership").innerText=membership;
    }else{
      document.getElementById("appliedSection").style.display="none";
    }
  }else{
    document.getElementById("loginBtn").style.display="inline";
    document.getElementById("logoutBtn").style.display="none";
    document.getElementById("workoutTab").style.display="none";
    document.getElementById("dietTab").style.display="none";
    document.getElementById("appliedSection").style.display="none";
  }
}

// ------------------- WORKOUT -------------------
function addWorkout(){
  const user=localStorage.getItem("loggedInUser");
  if(!user){ alert("Login first!"); return; }
  const exercise=document.getElementById("exerciseInput").value;
  const duration=document.getElementById("durationInput").value;
  const calories=document.getElementById("caloriesInput").value;
  if(!exercise||!duration||!calories){ alert("Fill all fields"); return; }
  let list=JSON.parse(localStorage.getItem(user+"_workout")||"[]");
  list.push({exercise,duration,calories});
  localStorage.setItem(user+"_workout",JSON.stringify(list));
  renderWorkout();
}
function renderWorkout(){
  const user=localStorage.getItem("loggedInUser");
  const listEl=document.getElementById("workoutList");
  listEl.innerHTML="";
  const list=JSON.parse(localStorage.getItem(user+"_workout")||"[]");
  list.forEach((w,i)=>{
    const li=document.createElement("li");
    li.innerHTML=`${w.exercise} - ${w.duration} - ${w.calories} <button onclick="removeWorkout(${i})">Remove</button>`;
    listEl.appendChild(li);
  });
}
function removeWorkout(index){
  const user=localStorage.getItem("loggedInUser");
  let list=JSON.parse(localStorage.getItem(user+"_workout")||"[]");
  list.splice(index,1);
  localStorage.setItem(user+"_workout",JSON.stringify(list));
  renderWorkout();
}

// ------------------- DIET -------------------
function addDiet(){
  const user=localStorage.getItem("loggedInUser");
  if(!user){ alert("Login first!"); return; }
  const meal=document.getElementById("mealInput").value;
  const goal=document.getElementById("goalInput").value;
  if(!meal||!goal){ alert("Fill all fields"); return; }
  let list=JSON.parse(localStorage.getItem(user+"_diet")||"[]");
  list.push({meal,goal});
  localStorage.setItem(user+"_diet",JSON.stringify(list));
  renderDiet();
}
function renderDiet(){
  const user=localStorage.getItem("loggedInUser");
  const listEl=document.getElementById("dietList");
  listEl.innerHTML="";
  const list=JSON.parse(localStorage.getItem(user+"_diet")||"[]");
  list.forEach((d,i)=>{
    const li=document.createElement("li");
    li.innerHTML=`${d.meal} - ${d.goal} <button onclick="removeDiet(${i})">Remove</button>`;
    listEl.appendChild(li);
  });
}
function removeDiet(index){
  const user=localStorage.getItem("loggedInUser");
  let list=JSON.parse(localStorage.getItem(user+"_diet")||"[]");
  list.splice(index,1);
  localStorage.setItem(user+"_diet",JSON.stringify(list));
  renderDiet();
}

// Initialize
renderMemberships();
updateUI();

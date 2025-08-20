const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
if(menuBtn){
  menuBtn.addEventListener('click', () => {
    const open = menu.style.display === 'flex';
    menu.style.display = open ? 'none' : 'flex';
    menuBtn.setAttribute('aria-expanded', String(!open));
  });
}
document.getElementById('year').textContent = new Date().getFullYear();

// Dummy doctor data
const doctors = [
  {name:'Dr. Suman Kumar', dept:'Cardiology', exp:'12+ yrs'},
  {name:'Dr. Meera Shah', dept:'Gynecology', exp:'10+ yrs'},
  {name:'Dr. R. Iyer', dept:'Orthopedics', exp:'9+ yrs'},
  {name:'Dr. Ali Khan', dept:'Pediatrics', exp:'7+ yrs'}
];

const grid = document.getElementById('doctorsGrid');
if(grid){
  doctors.forEach(d => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h4>${d.name}</h4><p>${d.dept}</p><small class="muted">${d.exp} experience</small>`;
    grid.appendChild(card);
  });
}

const form = document.getElementById('bookForm');
if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('bookMsg').textContent = 'Thanks! We will call you shortly.';
    form.reset();
  });
}

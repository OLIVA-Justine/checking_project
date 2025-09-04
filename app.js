const toggleButton = document.getElementById('toggle-btn')
const sidebar = document.getElementById('sidebar')

function toggleSidebar(){
  sidebar.classList.toggle('close')
  toggleButton.classList.toggle('rotate')

  closeAllSubMenus()
}

function toggleSubMenu(button){

  if(!button.nextElementSibling.classList.contains('show')){
    closeAllSubMenus()
  }

  button.nextElementSibling.classList.toggle('show')
  button.classList.toggle('rotate')

  if(sidebar.classList.contains('close')){
    sidebar.classList.toggle('close')
    toggleButton.classList.toggle('rotate')
  }
}


// Highligth sidebar Links
document.addEventListener('DOMContentLoaded', () => {
  // clear previous states
  document.querySelectorAll('#sidebar > ul > li').forEach(li => li.classList.remove('active'));
  document.querySelectorAll('#sidebar .sub-menu a').forEach(a => a.classList.remove('current'));

  const links = document.querySelectorAll('#sidebar a[href]');
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  // mark active from URL
  let matched = null;
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http')) return;
    const file = href.split('/').pop().toLowerCase();
    if (file === current) matched = a;
  });

  if (matched) {
    const subMenu = matched.closest('.sub-menu');
    if (subMenu) {
      // highlight the parent section (Product/Branch)
      const parentLi = subMenu.closest('li');
      if (parentLi) parentLi.classList.add('active');
      // optional: highlight the specific sub-link too
      matched.classList.add('current');
      // ensure its dropdown is open/rotated if you use those classes
      subMenu.classList.add('show');
      const btn = subMenu.previousElementSibling; // the .dropdown-btn
      if (btn) btn.classList.add('rotate');
    } else {
      matched.closest('li')?.classList.add('active');
    }
  }

  // Click highlight (useful if some links don’t navigate)
  document.querySelectorAll('#sidebar a, #sidebar .dropdown-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      // If it’s a submenu link, highlight parent section instead of the small li
      const sub = el.closest('.sub-menu');
      document.querySelectorAll('#sidebar > ul > li').forEach(li => li.classList.remove('active'));
      document.querySelectorAll('#sidebar .sub-menu a').forEach(a => a.classList.remove('current'));

      if (sub) {
        sub.closest('li')?.classList.add('active');
        el.tagName === 'A' && el.classList.add('current');
      } else {
        el.closest('li')?.classList.add('active');
      }
      // let normal navigation happen for real pages
    });
  });
});


function closeAllSubMenus(){
  Array.from(sidebar.getElementsByClassName('show')).forEach(ul => {
    ul.classList.remove('show')
    ul.previousElementSibling.classList.remove('rotate')
  })
}
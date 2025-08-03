
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const navLinks = menu.querySelectorAll('a');

  toggle.addEventListener('click', () => {
    // console.log("Hi");
    menu.classList.toggle('hidden');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault(); // Stop instant jump
      const targetId = this.getAttribute('href'); // get section id
      menu.classList.add('hidden'); // hide the menu

      // Delay scroll until menu is hidden
      setTimeout(() => {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200); // delay to allow menu to close smoothly
    });
  });


  const buttons = document.querySelectorAll('.tab-button');
  const contents = document.querySelectorAll('.tab-content');

  function activateTab(tabName) {
    buttons.forEach(btn => {
    //   btn.classList.toggle('bg-blue-500', btn.dataset.tab === tabName);
      btn.classList.toggle('text-black', btn.dataset.tab === tabName);
      btn.classList.toggle('underline', btn.dataset.tab === tabName);
      btn.classList.toggle('font-semibold', btn.dataset.tab === tabName);
    //   btn.classList.toggle('bg-gray-200', btn.dataset.tab !== tabName);
      btn.classList.toggle('text-gray', btn.dataset.tab !== tabName);
    });

    contents.forEach(content => {
      content.classList.toggle('hidden', content.id !== tabName);
    });

    // Save to localStorage
    localStorage.setItem('activeTab', tabName);
  }

  // On load, check localStorage
  const savedTab = localStorage.getItem('activeTab') || 'general';
  activateTab(savedTab);

  // On button click
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab);
    });
  });
  
})





// document.addEventListener('DOMContentLoaded', () => {
//   const buttons = document.querySelectorAll('.tab-button');
//   const contents = document.querySelectorAll('.tab-content');

//   function activateTab(tabName) {
//     buttons.forEach(btn => {
//     //   btn.classList.toggle('bg-blue-500', btn.dataset.tab === tabName);
//       btn.classList.toggle('text-black', btn.dataset.tab === tabName);
//       btn.classList.toggle('underline', btn.dataset.tab === tabName);
//       btn.classList.toggle('font-semibold', btn.dataset.tab === tabName);
//     //   btn.classList.toggle('bg-gray-200', btn.dataset.tab !== tabName);
//       btn.classList.toggle('text-gray', btn.dataset.tab !== tabName);
//     });

//     contents.forEach(content => {
//       content.classList.toggle('hidden', content.id !== tabName);
//     });

//     // Save to localStorage
//     localStorage.setItem('activeTab', tabName);
//   }

//   // On load, check localStorage
//   const savedTab = localStorage.getItem('activeTab') || 'general';
//   activateTab(savedTab);

//   // On button click
//   buttons.forEach(btn => {
//     btn.addEventListener('click', () => {
//       activateTab(btn.dataset.tab);
//     });
//   });
// });



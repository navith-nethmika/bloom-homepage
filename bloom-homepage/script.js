document.addEventListener('DOMContentLoaded', function() {

  // handle top banner close
  const topBanner = document.getElementById('top-banner');
  const closeBannerBtn = document.getElementById('close-banner');

  if (topBanner && closeBannerBtn) {
    closeBannerBtn.addEventListener('click', function() {
      topBanner.style.marginTop = `-${topBanner.offsetHeight}px`;
      setTimeout(function() {
        topBanner.style.display = 'none';
      }, 300);
    });
  }

  // sticky nav shadow on scroll
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.05)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // mobile menu toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', function() {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
        mobileToggle.innerHTML = '☰';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'white';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 10px 15px rgba(0,0,0,0.1)';
        mobileToggle.innerHTML = '✕';
      }
    });
  }

  // simple tab filter logic for featured section
  const tabs = document.querySelectorAll('.tab-btn');
  const grid = document.getElementById('dynamic-grid');

  if (tabs.length > 0 && grid) {
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function(e) {
        
        // remove active class from all
        tabs.forEach(function(btn) {
          btn.classList.remove('active');
        });
        
        // add active to clicked
        e.target.classList.add('active');

        // simple visual effect to simulate content loading
        grid.style.opacity = '0.3';
        setTimeout(function() {
          grid.style.opacity = '1';
        }, 300);
      });
    });
  }

  // newsletter form submission
  const subForm = document.getElementById('subscribe-form');
  
  if (subForm) {
    subForm.addEventListener('submit', function(e) {
      e.preventDefault(); 
      
      const btn = subForm.querySelector('button');
      const input = subForm.querySelector('input');
      
      if (input.value !== '') {
        // Just a simple log to show it works
        console.log('Subscribed with:', input.value);
        
        const oldText = btn.innerText;
        btn.innerText = 'DONE!';
        btn.style.color = '#2ed573';
        input.value = ''; 
        
        setTimeout(function() {
          btn.innerText = oldText;
          btn.style.color = '';
        }, 3000);
      }
    });
  }

});
// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      document.body.classList.toggle('overflow-hidden');
    });
  }
  
  // Dropdown functionality
  const dropdownButtons = document.querySelectorAll('.dropdown-button');
  
  dropdownButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const dropdown = this.nextElementSibling;
      
      // Close all other dropdowns
      dropdownButtons.forEach(otherButton => {
        if (otherButton !== button) {
          otherButton.nextElementSibling.classList.add('hidden');
          otherButton.setAttribute('aria-expanded', 'false');
        }
      });
      
      // Toggle current dropdown
      dropdown.classList.toggle('hidden');
      const isExpanded = dropdown.classList.contains('hidden') ? 'false' : 'true';
      this.setAttribute('aria-expanded', isExpanded);
    });
  });
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown-container')) {
      dropdownButtons.forEach(button => {
        button.nextElementSibling.classList.add('hidden');
        button.setAttribute('aria-expanded', 'false');
      });
    }
  });
  
  // Sticky header
  const header = document.getElementById('main-header');
  const headerHeight = header ? header.offsetHeight : 0;
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    if (!header) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > headerHeight) {
      header.classList.add('sticky-header');
      
      if (scrollTop > lastScrollTop) {
        // Scrolling down
        header.classList.add('header-hidden');
      } else {
        // Scrolling up
        header.classList.remove('header-hidden');
      }
    } else {
      header.classList.remove('sticky-header');
    }
    
    lastScrollTop = scrollTop;
  });
});

// Dark mode toggle
function setupDarkMode() {
  const darkModeToggle = document.getElementById('dark-mode-toggle');
  const htmlElement = document.documentElement;
  
  // Check for saved theme preference or use system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial theme
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    htmlElement.classList.add('dark');
    if (darkModeToggle) {
      darkModeToggle.checked = true;
    }
  }
  
  // Toggle theme when button is clicked
  if (darkModeToggle) {
    darkModeToggle.addEventListener('change', function() {
      if (this.checked) {
        htmlElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        htmlElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    });
  }
}

// Back to top button
function setupBackToTopButton() {
  const backToTopButton = document.getElementById('back-to-top');
  
  if (backToTopButton) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopButton.classList.remove('opacity-0');
        backToTopButton.classList.add('opacity-100');
      } else {
        backToTopButton.classList.remove('opacity-100');
        backToTopButton.classList.add('opacity-0');
      }
    });
    
    backToTopButton.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', function() {
  setupDarkMode();
  setupBackToTopButton();
});

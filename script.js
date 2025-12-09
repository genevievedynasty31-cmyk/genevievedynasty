
document.addEventListener('DOMContentLoaded', function(){
  const year = document.getElementById('year');
  if(year){ year.textContent = new Date().getFullYear(); }
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if(form && status){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      status.hidden = false;
      status.textContent = 'Thanks — your message has been recorded (demo mode).';
      form.reset();
    });
  }
});

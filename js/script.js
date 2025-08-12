/* Lightweight script: smooth-scroll and simple interactions */
document.getElementById('start-now').addEventListener('click', function(e){
  e.preventDefault();
  document.querySelector('#app').scrollIntoView({behavior:'smooth'});
});

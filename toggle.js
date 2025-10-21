const myToggle = document.getElementById('myToggle');
const myContent = document.getElementById('myContent');

myToggle.addEventListener('change', function() {
  if (this.checked) {
    myContent.style.display = 'block'; // Show content
  } else {
    myContent.style.display = 'none'; // Hide content
  }
});

window.addEventListener("DOMContentLoaded",function () {
    document.getElementById("myMenu").style.display= "none";
  });

  function anyLetter() {
  var input, filter, ul, li, a, i;
  var input = document.getElementById("myInput");
  input = document.getElementById("mySearch");
  filter = input.value.toUpperCase();
  ul = document.getElementById("myMenu");
  li = ul.getElementsByTagName("li");
  if (input && input.value) {
  for (i = 0; i < li.length; i++) {
    a = li[i].getElementsByTagName("a")[0];
    if (a.innerHTML.toUpperCase().indexOf(filter) > -1) {
       document.getElementById("myMenu").style.display= "block";
      li[i].style.display = "";
    } else {
      li[i].style.display = "none";
    }
  }
}
else{
  document.getElementById("myMenu").style.display= "none";
}
}
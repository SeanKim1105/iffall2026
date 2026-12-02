// Pothos select screen: the arrows show the previous or next type.
// Each .picker holds several .type panels; only one has the class "active".

document.querySelectorAll(".picker").forEach(function (picker) {
  var types = picker.querySelectorAll(".type");
  var current = 0;

  function show(number) {
    // % wraps around, so the last type's right arrow goes back to the first
    current = (number + types.length) % types.length;

    types.forEach(function (type, index) {
      type.classList.toggle("active", index === current);
    });
  }

  picker.querySelectorAll(".arrow").forEach(function (button) {
    button.addEventListener("click", function () {
      show(current + Number(button.dataset.step));
    });
  });
});
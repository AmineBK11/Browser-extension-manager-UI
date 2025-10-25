
let rmvBtn = document.querySelectorAll(".rmvBtn");


rmvBtn.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Find the closest parent with the class "box"
        let box = btn.closest(".box");
        if (box) {
            box.style.display = "none";
        }
    });
});
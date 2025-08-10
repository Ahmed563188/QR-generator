let data = document.getElementById("data");
let generate = document.getElementById("generate");
let qrimg = document.getElementById("qrimg");

generate.addEventListener("click", function () {
    if (data.value.trim().length === 0) {
        alert("Please enter text or a link first.");
    } else if (!data.value.includes(".com")) {
        alert("Please, you shoud enter a Link")
    }
    else {
        qrimg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + data.value;
        qrimg.style.height = "200px"
    }
});

let text = prompt("Mətn daxil edin:");
let hasNumber = false;

for (let i = 0; i < text.length; i++) {
    if (text[i] >= "0" && text[i] <= "9") {
        hasNumber = true;
    }
}

if (hasNumber) {
    console.log("Rəqəm var");
} else {
    console.log("Rəqəm yoxdur");
}
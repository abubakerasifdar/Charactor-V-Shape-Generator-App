// 40 line of code 30 line is the logical and other 10 lines is the general line.
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = document.getElementById('input').value;
    let result = "";
    let loopPattern = "";
    let finalPattern = "";
    let inputchar = input.charCodeAt();
    console.log(inputchar - 5, "ya minus karna ka bad wala ha");
    console.log(inputchar, "main charactoer hon ");
    for (i = inputchar; i >= (inputchar - 7); i--) {
        let j = i - 90;
        while (j >= 0) {

            if (j == (i-90)) {
                loopPattern += String.fromCharCode(inputchar) + " "

            }
            if (j != 0 && j != 7) {
                loopPattern += " . "

            }
            if (j == 1) {
                loopPattern += String.fromCharCode(inputchar) + " "
            }
            j--

        }
        finalPattern += loopPattern + "<br>"


        loopPattern = ''
    }
    result = finalPattern
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}
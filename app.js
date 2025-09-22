let spanCount = document.querySelector("#spanCount")
let TapArea = document.querySelector("#tapArea")
let img = document.createElement("img")
let point = 0

img.setAttribute("src", "img/level-1.webp")
TapArea.prepend(img)

img.onclick = function () {
        let plusOne = document.createElement("h1")
        plusOne.innerHTML = '+1'
        plusOne.classList.add("anim")
        TapArea.append(plusOne)

        point++
        console.log(point)
        spanCount.innerHTML = "Рахунок: " + point + "/20"
        if (point > 20) {
                spanCount.innerHTML = "Рахунок: " + point + "/50"
                img.src = "img/level-2.png"
                img.style.width = "256px"
                point = point + 1
                plusOne.innerHTML = '+2'

        }

        if (point > 50) {
                spanCount.innerHTML = "Рахунок: " + point + "/80"
                img.src = "img/level-3.png"
                img.style.width = "256px"
                point = point + 2
                plusOne.innerHTML = '+4'
        }

        if (point > 80) {
                spanCount.innerHTML = "Рахунок: " + point + "/150"
                img.src = "img/level-4.png"
                img.style.width = "256px"
                point = point + 3
                plusOne.innerHTML = '+7'
        }
        if (point > 150) {
                spanCount.innerHTML = "Рахунок: " + point + " Ви пройшли!"
                img.src = "img/level-5.svg"
                img.style.width = "256px"
                point = point + 4
                plusOne.innerHTML = 'Ви пройшли!'
        }

}




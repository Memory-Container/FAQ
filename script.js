let question = document.querySelectorAll(".question")
let icon = document.querySelectorAll(".icon")
let answer = document.querySelectorAll(".answer")
let container = document.querySelectorAll(".faq")
question.forEach((element, idx) => {
    element.addEventListener("click", () => {
        icon[idx].classList.toggle("active")
        if (container[idx].style.height == '') {
            container[idx].style.height = `${answer[idx].getBoundingClientRect().height + 70}px` 
        } else {
            if (parseFloat(container[idx].style.height.replace("px", "")) > 50) {
                container[idx].style.height = `50px` 
            } else {
                container[idx].style.height = `${answer[idx].getBoundingClientRect().height + 70}px` 
            }
        }
    })
})
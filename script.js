document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const buttons = document.querySelectorAll(".next");
    let current = 0;

    buttons.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            // Убираем активный класс у текущего слайда
            slides[current].classList.remove("active");
            
            // Переходим к следующему слайду
            current++;
            if (current >= slides.length) {
                current = 0; // Возврат на первый слайд
            }
            
            // Включаем новый слайд
            slides[current].classList.add("active");
        });
    });

    // Функция создания падающих сердечек
    function createHeart() {
        const heartsContainer = document.querySelector(".hearts");
        if (!heartsContainer) return;

        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = Math.random() > 0.5 ? "💙" : "🤍";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (20 + Math.random() * 25) + "px";
        heart.style.animationDuration = (6 + Math.random() * 4) + "s";
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    setInterval(createHeart, 300);
});
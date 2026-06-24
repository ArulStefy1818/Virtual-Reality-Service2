const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if(navbar.classList.contains("active")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
    }else{
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }

});

const videos = document.querySelectorAll(".bg-video");

if(videos.length > 0){

    let current = 0;

    videos.forEach(video => video.pause());

    videos[0].play();

    setInterval(() => {

        videos[current].classList.remove("active");
        videos[current].pause();

        current = (current + 1) % videos.length;

        videos[current].classList.add("active");
        videos[current].currentTime = 0;
        videos[current].play();

    }, 8000);
}
AOS.init({
    duration: 1200,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});
const counters = document.querySelectorAll('.counter');

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.innerText;
        let count = 0;

        const updateCount = () => {

            const increment = target / 100;

            if(count < target){
                count += increment;
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(updateCount);
            }
            else{
                counter.innerText = target;
            }
        };

        updateCount();
    });
};

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            startCounter();
            observer.disconnect();
        }

    });

},{threshold:0.5});

const achievement = document.querySelector('.achievement');

if (achievement) {
    observer.observe(achievement);
}

const track = document.querySelector('.feedback-track');
const dots = document.querySelectorAll('.dot');

if (track && dots.length > 0) {

    let currentSlide = 0;
    const totalSlides = dots.length;

    function showSlide(index) {

        track.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach(dot =>
            dot.classList.remove('active')
        );

        dots[index].classList.add('active');
    }

    dots.forEach((dot, index) => {

        dot.addEventListener('click', () => {

            currentSlide = index;
            showSlide(currentSlide);

        });

    });

    setInterval(() => {

        currentSlide++;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        showSlide(currentSlide);

    }, 4000);

}


const subscribeBtn = document.querySelector(".subscribe-form button");

if (subscribeBtn) {

    subscribeBtn.addEventListener("click", function () {

        const emailInput = document.querySelector(".subscribe-form input");
        const email = emailInput.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            alert("Please enter your email");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address");
            return;
        }

        alert("Subscribed successfully!");

        setTimeout(() => {
            window.location.href = "404.html";
        }, 500);

    });

}

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => {
            loader.remove();
        }, 800);

    }, 2000);

});
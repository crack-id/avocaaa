
// IMAGE SLIDER //

let currentSlide = 0;

function slide(direction) {
    const slider = document.getElementById("slider");
    const totalSlides = slider.children.length;

    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;

    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// PRODUCT SLIDER //


let currentProduct = 0;

function goToProduct(index) {
    const productSlider = document.getElementById("productSlider");
    const dots = document.querySelectorAll("#sliderDots button");

    currentProduct = index;

    // Slider //
    productSlider.style.transform = `translateX(-${currentProduct * 100}%)`;

    // Indikator slider //
    dots.forEach((dot, i) => {
        dot.className = i === currentProduct
            ? "w-3 h-3 rounded-full bg-green-800"
            : "w-3 h-3 rounded-full bg-gray-300";
    });
}



// PRODUCT NAVIGATION //


function changeProduct(direction) {
    const totalProducts = document.querySelectorAll("#productSlider > *").length;

    const nextProduct = (currentProduct + direction + totalProducts) % totalProducts;

    goToProduct(nextProduct);
}

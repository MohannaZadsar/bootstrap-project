// bootstrap tooltip
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

// slider-2 va gallery modal

document.addEventListener('click',function(e){
    if(e.target.classList.contains("img-slider-two")){
        const src= e.target.getAttribute("src");
        document.querySelector("#img-slider-two-big").src =src;
    }
    else if(e.target.classList.contains("img-gallery")){
        const src= e.target.getAttribute("src");
        document.querySelector("#img-gallery-big").src =src;
        const myModal = new bootstrap.Modal(document.getElementById('myModal'));
        myModal.show();

    }
})


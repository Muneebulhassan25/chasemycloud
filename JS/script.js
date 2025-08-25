// -------------------top_Nav---------------------
function openmenu() {
  document.getElementById("open").style.display = "none";
  document.getElementById("side-menu").style.display = "block";
  document.getElementById("close").style.display = "block";
}
function closemenu() {
  document.getElementById("open").style.display = "block";
  document.getElementById("side-menu").style.display = "none";
  document.getElementById("close").style.display = "none";
}

// -- ----------Animated Slide Bar---------  --
$(document).ready(function () {
  $(".my-anim").owlCarousel({
    loop: true,
    margin: 40,
    // items:8,
    stagePadding: 100,
    dots: false,
    autoplay: true,
    autoplayTimeout: 2000,
    smartSpeed: 500,
    responsive: {
      0: {
        items: 1,
      },
      300: {
        items: 2,
      },
      600: {
        items: 4,
      },
      800: {
        items: 8,
      },
    },
  });
});

// -----------------------AnimationTwo-------------------
$(document).ready(function () {
  $(".animation-two").owlCarousel({
    loop: false,
    margin: 40,
    items: 4,
    stagePadding: 50,
    dots: false,
    smartSpeed: 500,
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      750: {
        items: 3,
      },
      1000: {
        items: 4,
      },
    },
  });
});

// ----------------------Policies--------------------
$(document).ready(function () {
  $(".my-policy").owlCarousel({
    // items: 4,
    dots: false,
    responsive: {
      0: {
        items: 1,
      },
      560: {
        items: 2,
      },
      760: {
        items: 3,
      },
      1180: {
        items: 4,
      },
    },
  });
});

// ---------------product--------------------
$(document).ready(function () {
  $(".my-pro").owlCarousel({
    loop: false,
    margin: 40,
    items: 4,
    stagePadding: 50,
    dots: false,
    smartSpeed: 500,
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      750: {
        items: 3,
      },
      1000: {
        items: 4,
      },
    },
  });
});
// -----------Scrollup------------
$(function () {
  $.scrollUp({
    scrollDistance: 200,
    scrollSpeed: 500,
    scrollImg: true,
  });
});

// ---------------Nav Bar--------------------------
function subnav1() {
  var menu1 = document.querySelector(".nav-menu1");
  var drop1 = document.querySelector(".dropdown1");
  menu1.addEventListener("mouseenter", function () {
    drop1.style.display = "flex";
    gsap.from(".dropdown1", {
      y: 30,
      duration: 0.5,
    });
  });
  menu1.addEventListener("mouseleave", function () {
    drop1.style.display = "none";
  });
}
subnav1();

function subnav2() {
  var menu2 = document.querySelector(".nav-menu2");
  var drop2 = document.querySelector(".dropdown2");
  menu2.addEventListener("mouseenter", function () {
    drop2.style.display = "flex";
    gsap.from(".dropdown2", {
      y: 30,
      duration: 0.5,
    });
  });
  menu2.addEventListener("mouseleave", function () {
    drop2.style.display = "none";
  });
}
subnav2();

function subnav3() {
  var menu3 = document.querySelector(".nav-menu3");
  var drop3 = document.querySelector(".dropdown3");
  menu3.addEventListener("mouseenter", function () {
    drop3.style.display = "flex";
    gsap.from(".dropdown3", {
      y: 30,
      duration: 0.5,
    });
  });
  menu3.addEventListener("mouseleave", function () {
    drop3.style.display = "none";
  });
}
subnav3();

function subnav4() {
  var menu4 = document.querySelector(".nav-menu4");
  var drop4 = document.querySelector(".dropdown4");
  menu4.addEventListener("mouseenter", function () {
    drop4.style.display = "flex";
    gsap.from(".dropdown4", {
      y: 30,
      duration: 0.5,
    });
  });
  menu4.addEventListener("mouseleave", function () {
    drop4.style.display = "none";
  });
}
subnav4();

function subnav5() {
  var menu5 = document.querySelector(".nav-menu5");
  var drop5 = document.querySelector(".dropdown5");
  menu5.addEventListener("mouseenter", function () {
    drop5.style.display = "flex";
    gsap.from(".dropdown5", {
      y: 30,
      duration: 0.5,
    });
  });
  menu5.addEventListener("mouseleave", function () {
    drop5.style.display = "none";
  });
}
subnav5();

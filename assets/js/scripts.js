$(document).ready(function () {
  // navbar fixed
  function myNav() {
    var nav = document.querySelector(".navbar");
    window.onscroll = function () {
      if (document.documentElement.scrollTop > 20) {
        nav.classList.add("scroll-on");
      }
      else {
        nav.classList.remove("scroll-on");
      }
    }
  }
  myNav();

  //Modal
  // $(window).on('load', function () {
  //   setTimeout(function () {
  //     $('#enquire').modal('show');
  //     setInterval(function () {
  //       $('#enquire').modal('show');
  //     }, 120000);

  //   }, 5000);
  // });
  //Custom cursor
  function myCursor() {
    const cursor = document.querySelector(".custom-cursor");
    const navigation = document.querySelector(".nav-contain");
    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      cursor.animate(
        {
          left: e.clientX + "px",
          top: e.clientY + "px",
        },
        { duration: 200, fill: "forwards" }
      );
    });
    $(document).mouseenter((e) => {
      gsap.to(".custom-cursor", {
        scale: 1,
        duration: 0.01,
      });
    });
    $(document).mouseleave((e) => {
      gsap.to(".custom-cursor", {
        scale: 0,
        duration: 0.01,
      });
    });
    $("iframe").mouseenter((e) => {
      gsap.to(".custom-cursor", {
        scale: 0,
        duration: 0.01,
      });
    });

    $("iframe").mouseleave((e) => {
      gsap.to(".custom-cursor", {
        scale: 1,
        duration: 0.01,
      });
    });

  }
  myCursor();

  //banner-slider
  $("#building-slider").owlCarousel({
    margin: 0,
    nav: false,
    autoplay: true,
    autoplayTimeout: 3000,
    loop: true,
    center: true,
    video: true,
    lazyLoad: true,
    mouseDrag: true,
    touchDrag: true,
    // animateOut: 'fadeOut',
    responsive: {
      0: {
        items: 3
      },
      481: {
        items: 3
      },
      801: {
        items: 3
      },
      1200: {
        items: 3
      },
    }
  });

  // Testimonial slider
  ///////////////////////////////////////////////
  $(".placement-slider").slick({
    dots: false,
    arrows: false,
    infinite: true,
    speed: 300,
    slidesToShow: 6,
    variableWidth: false,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 801,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
  });

  // Opening animation code
  if (window.innerWidth >= 360) {
    gsap.from(".heading > h2, .short-desc, .btn-grppp > div", {
      opacity: 0,
      y: 30,
      skewY: "5",
      stagger: 0.15
    });
    gsap.from(".item > img", {
      opacity: 0,
      y: 100,
      skewY: "5",
      stagger: 0.2,
      delay: 1.3
    });

  }

  // Course slider
  ///////////////////////////////////////////////
  $(".course-slider").slick({
    dots: false,
    arrows: true,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    variableWidth: false,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 801,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
  });
  //why slider
  $(".custom1").owlCarousel({
    items: 1, // Number of items to display at once
    loop: true, // Enable looping
    margin: 10, // Space between items
    autoplay: true, // Enable autoplay
    autoplayTimeout: 2500, // Autoplay interval in milliseconds
    autoplayHoverPause: true,
    animateOut: 'fadeOut'// Pause on hover
  });


  // ODOMETER 
  ////////////////////////////////////////////////
  if ($(".odometer").length) {
    $('.odometer').appear();
    $(document.body).on('appear', '.odometer', function (e) {
      var odo = $(".odometer");
      odo.each(function () {
        var countNumber = $(this).attr("data-count");
        $(this).html(countNumber);
      });
    });
  };

});




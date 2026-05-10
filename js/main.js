/*_____ Toggle _____*/
$(document).on("click", ".toggle", function () {
  $(".toggle").toggleClass("active");
  $("body").toggleClass("flow");
  $("nav").toggleClass("active");
  $(".upperlay").toggleClass("active");
  $("nav > ul > li > .sub").slideUp();
});
w = $(window).width();
if (w <= 1024) {
  $(document).on("click", "nav > ul > li.drop > a", function (e) {
    e.preventDefault();
    $(".sub").not($(this).parent().children(".sub").slideToggle()).slideUp();
  });
}
$(window).on("resize", function () {
  $("nav > ul > li > .sub").removeAttr("style");
});

let offset = 0;
$(function () {
  // header fix
  offSet = $("body").offset().top;
  offSet = offSet + 5;
  $(window).scroll(function () {
    scrollPos = $(window).scrollTop();
    if (scrollPos >= offSet) {
      $("header").addClass("fix");
    } else {
      $("header").removeClass("fix");
    }
  });
});

// testi-carousel
$(".testi-carousel").owlCarousel({
  autoplay: true,
  nav: true,
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>',
  ],
  // navText: [ 'prev', 'next' ],
  dots: true,
  loop: true,
  autoWidth: false,
  autoHeight: true,
  smartSpeed: 1000,
  autoplayTimeout: 10000,
  margin: 0,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 1,
      autoplay: true,
      autoHeight: true,
      dots: true,
      nav: false,
    },
    600: {
      items: 1,
    },
    991: {
      items: 1,
    },
    1000: {
      items: 3,
    },
  },
});

// project-carousel
$(".project-carousel").owlCarousel({
  autoplay: true,
  nav: true,
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>',
  ],
  // navText: [ 'prev', 'next' ],
  dots: true,
  loop: true,
  autoWidth: false,
  autoHeight: true,
  smartSpeed: 1000,
  autoplayTimeout: 10000,
  margin: 20,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 1,
      autoplay: true,
      autoHeight: true,
      dots: true,
      nav: false,
    },
    600: {
      items: 2,
    },
    991: {
      items: 3,
    },
    1000: {
      items: 3.5,
    },
    1200: {
      items: 4.5,
    },
  },
});

// partner-carousel
$(".partner-carousel").owlCarousel({
  autoplay: true,
  nav: false,
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>',
  ],
  // navText: [ 'prev', 'next' ],
  dots: true,
  loop: true,
  autoWidth: false,
  autoHeight: true,
  smartSpeed: 1000,
  autoplayTimeout: 10000,
  margin: 10,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 1,
      autoplay: true,
      autoHeight: true,
      dots: true,
      nav: false,
    },
    600: {
      items: 2,
    },
    991: {
      items: 3,
    },
    1000: {
      items: 4,
    },
    1200: {
      items: 5,
    },
  },
});

// interior-carousel
$(".interior-carousel").owlCarousel({
  autoplay: true,
  nav: true,
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>',
  ],
  // navText: [ 'prev', 'next' ],
  dots: false,
  loop: true,
  autoWidth: false,
  autoHeight: true,
  smartSpeed: 1000,
  autoplayTimeout: 10000,
  margin: 0,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 1,
      autoplay: true,
      autoHeight: true,
      dots: true,
      nav: false,
    },
    600: {
      items: 2,
    },
    991: {
      items: 3,
    },
    1000: {
      items: 4,
    },
  },
});

$(document).ready(function () {
  // Make the first faqBlk active when the page loads
  $(".faqBlk").first().addClass("active");
  $(".faqBlk").first().children(".txt").show(); // Show the text of the first faqBlk

  $(document).on("click", ".faqBlk > h5", function () {
    // Toggle active class for the clicked faqBlk
    var $thisFaq = $(this).parent();

    // Remove active class from all except the clicked one and slide up other texts
    $(".faqBlk").not($thisFaq.toggleClass("active")).removeClass("active");

    $(".faqBlk > .txt").not($thisFaq.children(".txt").slideToggle()).slideUp();
  });
});

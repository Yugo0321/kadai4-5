const pageTopBtn = document.querySelector('.page-top');
const access = document.querySelector('.access');
const footer = document.querySelector('.footer');

window.addEventListener('scroll', function () {

  const accessTop = access.offsetTop;

  if (window.scrollY > accessTop - 300) {
    pageTopBtn.classList.add('show');
  } else {
    pageTopBtn.classList.remove('show');
  }

});

pageTopBtn.addEventListener('click', function () {

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});




// // accessが見えたら表示
// const accessObserver = new IntersectionObserver(function(entries){

//   entries.forEach(function(entry){

//     if(entry.isIntersecting){
//       access.classList.add('show');
//     }

//   });

// });

// accessObserver.observe(access);


// // footerが見えたら非表示
// const footerObserver = new IntersectionObserver(function(entries){

//   entries.forEach(function(entry){

//     if(entry.isIntersecting){
//       access.classList.remove('show');
//     }

//   });

// });

// footerObserver.observe(footer);

window.addEventListener('scroll', function () {

  const accessTop = access.offsetTop;
  const footerTop = footer.offsetTop;

  if (
    window.scrollY > accessTop - 500 &&
    window.scrollY < footerTop - 500
  ) {

    access.classList.add('show');

  } else {

    access.classList.remove('show');

  }

});
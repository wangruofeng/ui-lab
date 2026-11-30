// https://codepen.io/GreenSock/pen/ByKrxjE
function details() {
  let details = document.querySelector(".details");
  let detailstl = gsap.timeline({ paused: true });

  Draggable.create(details);

  detailstl.to(".details__inner", {
    height: "auto",
    ease: "expo.inOut"
  });
  detailstl
    .to(
      ".details__inner > *",
      {
        opacity: 1,
        stagger: 0.05
      },
      "-=0.2"
    )
    .reverse();

  details.addEventListener("click", (e) => {
    console.log("click");
    details.classList.toggle('open');
    detailstl.reversed(!detailstl.reversed());
  });
}

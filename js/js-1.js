// window.onload = function(){
//     let images=["url(./img/efkci_desktop_1_v1.jpeg)",
//         "url(./img/ugcmz_desktop_1_v3.jpeg)",
//         "url(./img/TVBG-yaghi.png)"
//     ]
//     let background=document.querySelector(".back-1");
//     let imageIndex=0;
//     function updateImage(){
//         imageIndex=(imageIndex+1)%images.length;
//         background.style.backgroundImage=images[imageIndex];

//     }
//     updateImage();
//     setInterval(updateImage,3000);
// }
// //tablet 768
// //phone 575
// let prevScrollPos = window.pageYOffset;

// // Listen for the scroll event
// window.onscroll = function() {
//     // Get the current scroll position
//     let currentScrollPos = window.pageYOffset;

//     // Compare the current scroll position with the previous one
//     if (prevScrollPos > currentScrollPos) {
//         // If scrolling up, show the menu
//         document.getElementById("menu-sabet-2").style.top = "0";
//     } else {
//         // If scrolling down, hide the menu
//         document.getElementById("menu-sabet-2").style.top = "-60px"; // Adjust based on menu height
//     }

//     // Update the previous scroll position
//     prevScrollPos = currentScrollPos;
// };
// function info(){
//     let img=document.querySelector(".img-4")
//     img.style.backgroundColor=red;
// }
// Add scroll functionality with buttons (optional)
document.getElementById('scroll-left').addEventListener('click', () => {
    document.querySelector('.row[style*="overflow-x:scroll"]').scrollBy({ left: -100, behavior: 'smooth' });
});

document.getElementById('scroll-right').addEventListener('click', () => {
    document.querySelector('.row[style*="overflow-x:scroll"]').scrollBy({ left: 100, behavior: 'smooth' });
});



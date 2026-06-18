let body=document.body;
let leftbtn=document.getElementById('leftBtn');
let rightbtn=document.getElementById('rightBtn');
let allslider=document.querySelectorAll('.slider');

let activeSlide=0;

rightbtn.addEventListener('click',function(){
    activeSlide++;
    console.log(activeSlide);
    chaneingImg();

    setBgtobody();
    setActiveSli();


});




leftbtn.addEventListener('click',function(){
    activeSlide--;
    console.log(activeSlide);
    chaneingImg();

    setBgtobody();
    setActiveSli();

});

function setActiveSli(){
    allslider.forEach(function(e){
        e.classList.remove('active');
    });

    allslider[activeSlide].classList.add('active')


    // allslider.forEach((e)=>{

    // });

}
function setBgtobody(){
    body.style.backgroundImage=allslider[activeSlide].style.backgroundImage
}
setBgtobody()

function chaneingImg(){
console.log("Before:", activeSlide);

    if(activeSlide > allslider.length-1){
        activeSlide=0;
           
    }
    else if(activeSlide<0){
        activeSlide=allslider.length-1;
       
    }
    
}
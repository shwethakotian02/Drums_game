const drumLength=document.querySelectorAll(".drum").length;

for(let i=0;i<drumLength;i++){
    document.querySelectorAll(".drum")[i].addEventListener("click",function(e){
        makeNoise(this.innerHTML);
        animatingButtons(this.innerHTML)
    }
    )};

    function makeNoise(key){
        switch (key) {
            case "w":
                let tom1=new Audio("tom1.wav");
                tom1.play();
                break;
            case "a":
                let tom2=new Audio("tom2.mp3");
                tom2.play();
                break;
            case "s":
                let tom3=new Audio("tom3.wav");
                tom3.play();
                break;
            case "d":
                let tom4=new Audio("tom4.wav");
                tom4.play();
                break;
            case "j":
                let snare=new Audio("tom5.wav");
                snare.play();
                break;
            case "k":
                let crash=new Audio("tom6.wav");
                crash.play();
                break;
            case "l":
                let kick=new Audio("tom7.wav");
                kick.play();
                break;
            default:
                console.log(key);
        
        }
    }
    function animatingButtons(key){
      const activeButton= document.querySelector(`.${key}`) ;
      console.log(activeButton);
      activeButton.classList.add("pressed");
        
      setTimeout(()=>{
        activeButton.classList.remove("pressed");
      },500);
    }
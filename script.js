const el={
colors:[`red`,`green`,`yellow`,`orange`,`blue`],
pAndC:[{url:"images/Chili.jpg" ,color:"red"},
       {url:"images/drop.png" ,color:"blue"},
       {url:"images/Grapes.jpg" ,color:"green"},
       {url:"images/Lemon.jpg" ,color:"yellow"},
       {url:"images/orange.jpg" ,color:"orange"},
       {url:"images/watermelon.png" ,color:"green"}],
blinkColorIndex:0,
points:0
};
const dom={
    header:document.querySelector("#colors-header"),
    board:document.querySelector("#game-board"),
    points:document.querySelector("h2"),
    btn:document.querySelector("#test-controls")
};
const init=(len=el.colors.length)=>{
    for(let i=0;i<len;i++){
        let newDiv=document.createElement("div");
        newDiv.classList.add(el.colors[i]);
        newDiv.dataset.color=el.colors[i];
        dom.header.append(newDiv);
    }
};
init();
 
const blinkColor=()=>{
    dom.header.children[el.blinkColorIndex].classList.remove("blink");
    el.blinkColorIndex=Math.floor(Math.random()*el.colors.length)
    dom.header.children[el.blinkColorIndex].classList.add("blink");
}
const addButton=()=>{
let index=Math.floor(Math.random()*el.pAndC.length);
let img=el.pAndC[index];
let newBtn=document.createElement("button");
newBtn.dataset.color=img.color;
let tagImg =document.createElement("img");
tagImg.src=img.url;
newBtn.append(tagImg);
// newBtn.style.position = 'absolute';
// const randomTop = Math.random() * 100;
// const randomLeft = Math.random() * 100;
// newBtn.style.top = `${randomTop}%`;
// newBtn.style.left =`${randomLeft}%`;
// newBtn.style.transform = 'translate(-100%, -100%)';
newBtn.onclick=()=>{//מחקתי כי מציק למהלך המשחק alert(newBtn.dataset.color);
if(newBtn.dataset.color===el.colors[el.blinkColorIndex]){
    el.points++;
    newBtn.remove();
}
else{
    el.points--;
}
dom.points.innerText=`נקודות: ${el.points}`;
};
dom.board.append(newBtn);
} 
const start=()=>{
    let blinkInterval=setInterval(blinkColor,5000);
   let addButtonInterval=setInterval(addButton,1000);
setTimeout(()=>{
    alert(`המשחק נגמר! צברת ${el.points} נקודות!`);
    clearInterval(blinkInterval);
    clearInterval(addButtonInterval);
},60000);
};
start();


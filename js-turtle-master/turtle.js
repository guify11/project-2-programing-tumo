/// <reference path="./lib/Intellisense/js-turtle_hy.ts" />
//DOCUMENTATION: https://hanumanum.github.io/js-turtle/
/*
showGrid(20);      
forward(distance)  
right(angle)       
left(angle) 	   
goto(x,y) 	       
clear() 	       
penup() 	       
pendown() 	       
reset() 	       
	   
width(width)       

color(r,g,b)
color([r,g,b])
color("red")
color("#ff0000")
*/
function limpar(){
    goto(0,0)
    clear()
    angle(0)
    
}

pendown()

function quadrado(limparv){
    if (limparv == false){
        forward(100)
        right(90)
        forward(100)
        right(90)
        forward(100)
        right(90)
        forward(100)
        right(90) 
    }
    else{
        limpar()
        forward(100)
        right(90)
        forward(100)
        right(90)
        forward(100)
        right(90)
        forward(100)
        right(90) 
    }
    
    
}

function triangolo(limparv){
    if (limparv == false){
        right(30)
        forward(100)
        right(120)
        forward(100)
        right(120)
        forward(100)
    }
    else{
        limpar()
        forward(100)
        right(120)
        forward(100)
        right(120)
        forward(100)
        right(120)
    }

    
    
}

function casas(limparv){
    if (limparv == false){
        quadrado(false)
        goto(0, 100)
        triangolo(false)
    }
    else{
        limpar()
        quadrado(false)
        goto(0, 100)
        triangolo(false)
    }
    
}

function moinho(){
    limpar()
    casas(false)
    casas(false)
    casas(false)
    casas(false)
    casas(false)
}


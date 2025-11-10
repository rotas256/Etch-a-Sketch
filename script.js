
function etchASketch(){
    const container = document.querySelector('#container');
    const newButton = document.querySelector('#new');

    function changeBackgroundColor(event){
        let targetItem = event.target;
        function randomizeRGB(){
            return "rgb("+Math.floor(Math.random() * 256)+","+Math.floor(Math.random() * 256)+","+Math.floor(Math.random() * 256)+")";
        }
        function imprementDarkens(currentOpacity){
            if(Number(currentOpacity) == 1.0) return 1.0;
            return  Number(currentOpacity) + 0.1;
        }
        targetItem.style.opacity = imprementDarkens(targetItem.style.opacity);
        targetItem.style.background = randomizeRGB();

    }

    function createGrid(length){
        const CONTAINER_WIDTH = 960;
        
        for( let i=0; i<length; i++ ){
            for( let j=0; j<length; j++) {
                const gridItem = document.createElement('div');
                gridItem.style.width = (CONTAINER_WIDTH / length)+"px";
                gridItem.style.height = (CONTAINER_WIDTH / length)+"px";
                container.appendChild(gridItem);
                gridItem.addEventListener('mouseover', (e) => changeBackgroundColor(e));
            }
        }
    }

    function removeGrid(){
        while(container.firstChild){
            container.firstChild.removeEventListener('mouseover', changeBackgroundColor);
            container.removeChild(container.firstChild);
        }
    }

    function refreshGrid(){
        function inputLength(){
            let length;
            do{
                length = Number(prompt("Input a number of squares per side(max:100): "));
            }while( !(Number.isInteger(length) && length <= 100 && length >= 1) );
            return length;
        }

        removeGrid();
        let length = inputLength();
        createGrid(length);
    }

    newButton.addEventListener('click',(e) =>{
        e.preventDefault();
        refreshGrid();
    });

    createGrid(16);
}


etchASketch();
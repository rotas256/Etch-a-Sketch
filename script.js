
function etchASketch(){
    const container = document.querySelector('#container');
    const newButton = document.querySelector('#new');

    function changeBackgroundColor(event){
        event.target.style.background = "gray";
    }

    function createGrid(length){
        const CONTAINER_WIDTH = 960;
        
        for( let i=0; i<length; i++ ){
            for( let j=0; j<length; j++) {
                const gridItem = document.createElement('div');
                gridItem.style.width = Math.floor(CONTAINER_WIDTH / length)+"px";
                gridItem.style.height = Math.floor(CONTAINER_WIDTH / length)+"px";
                container.appendChild(gridItem);
                gridItem.addEventListener('mouseover', (e) => changeBackgroundColor(e));
            }
        }
    }
    createGrid(16);

    function removeGrid(){
        while(container.firstChild){
            container.firstChild.removeEventListener('mouseover', changeBackgroundColor);
            container.removeChild(container.firstChild);
        }
    }

    function newGrid(){
        removeGrid();
        createGrid(16);
    }

    newButton.addEventListener('click',(e) =>{
        e.preventDefault();
        newGrid();
    });
}


etchASketch();
function createGrid(){
    const container = document.querySelector('#container');
    const length = 16;
    
    for( let i=0; i<length; i++ ){
        for( let j=0; j<length; j++) {
            const gridItem = document.createElement('div');
            container.appendChild(gridItem);
            gridItem.addEventListener('mouseover', (e) => {
                e.target.style.background = "gray";
            });
        }
    }
}

createGrid();
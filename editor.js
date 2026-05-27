//Make the DIV element draggagle:
dragElement(document.getElementById("mydiv"));

function dragElement(elmnt) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if (document.getElementById(elmnt.id)) {
        /* if present, the header is where you move the DIV from:*/
        document.getElementById(elmnt.id).onmousedown = dragMouseDown;
    } else {
        /* otherwise, move the DIV from anywhere inside the DIV:*/
        elmnt.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        // call a function whenever the cursor moves:
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;

        // set the element's new position:

        const parentElement = document.getElementById('parent');  // Replace with your parent element ID
        const draggableElement = document.getElementById('mydiv');

        const parentRect = parentElement.getBoundingClientRect();
        const dragElementOpt = draggableElement.getBoundingClientRect();

        let movementHorizontal = ((elmnt.offsetLeft - pos1)+dragElementOpt.width)
        let movementVertical = ((elmnt.offsetTop - pos2)+dragElementOpt.height)
        
        console.log(">>>>>>>>>>>>>>>>>>", parentRect, ((elmnt.offsetLeft - pos1)+dragElementOpt.width))
        if(movementHorizontal <= parentRect.width && movementHorizontal > dragElementOpt.width) {
            elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
        }
        if(movementVertical <= parentRect.height && movementVertical > dragElementOpt.height) {
            elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        }

        // elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        // elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        /* stop moving when mouse button is released:*/
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
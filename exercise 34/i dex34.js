function addItem(){
    const list =document.querySelector('#list')
    const newitem = document.querySelector('li')
    newitem.textContent="newitem"
      list.appendChild(newitem);
}
function removeItem() {
    const list = document.querySelector("#list");
            if (list.lastChild) {
                list.removeChild(list.lastChild);
            }
}
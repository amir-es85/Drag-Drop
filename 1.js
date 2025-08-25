const boxItems = document.querySelectorAll(".item") 
const wrapper = document.querySelectorAll(".rapper") 

boxItems.forEach((item)=>{
   item.addEventListener("dragstart" , ()=>{
        item.classList.add("draggable")
    })
    addEventListener("dragend" , ()=>{
        item.classList.remove("draggable")
    })
})

wrapper.forEach(
    (box)=>{box.addEventListener('dragover', ()=>{
        const draggableelement = document.querySelector('.draggable')
        box.append(draggableelement)
    })}
)
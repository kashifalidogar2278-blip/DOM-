const draggable_list = document.getElementById("draggable-list")
const check = document.getElementById("check")

const richestPeople = [
  "Elon Musk",
  "Larry Page",
  "Sergey Brin",
  "Jeff Bezos",
  "Mark Zuckerberg",
  "Larry Ellison",
  "Jensen Huang",
  "Bernard Arnault",
  "Rob Walton",
  "Warren Buffett"
];

const listItems = []
let dragStartIndex;

//Create function
createList();

function createList(){
    [...richestPeople]                              //to copy the exist array or list
    .map(a=>({value:a, sort:Math.random()}))  
    .sort((a,b) =>a.sort - b.sort)                      //for shuffling
    .map((a) => a.value)        
    .forEach((person, index)=>{ 
            //  console.log(person);                  

            const listItem = document.createElement("li");
            listItem.classList.add('over')

            listItem.setAttribute("data-index", index);
            listItem.innerHTML= `
            <span class="Number">${index+1}</span>
            <div class = "draggable" draggable="true">
            <p class= "person-name">${person}</p>
            <i class="fa-solid fa-grip-lines"></i>
            </div>
            `;
            listItems.push(listItem)
            draggable_list.appendChild(listItem);
    });
    addEventListener()     
}
function dragStart(){
  // console.log('Event', "dragstart")
  dragStartIndex = +this.closest("li").getAttribute('data-index')
  // console.log(typeof(dragStartIndex));
  
}
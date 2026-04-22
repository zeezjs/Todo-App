//Global variables
//Buttons
const themeBttn = document.querySelector('.theme-changer');
const removeBttn = document.querySelector('.suffix');
const allBttn = document.querySelector('.All-Todos');
const ActiveBttn = document.querySelector('.Active-Todos');
const compeletedBttn = document.querySelector('.Completed-Todos');

//Sections
const todoForm = document.querySelector('.form');
const TodoList = document.querySelector('.list-All');
const emptyList = document.querySelector('.list-empty');
const allList = document.querySelector('.list-All');
//Elements
const todo = document.querySelector('.todo-wrapper');
const todoInput = document.querySelector('.new-Todo');
const itemLeft = document.querySelector('.footer-items-left');

//states
const allTodoArray = [];
const activeTodoArray = [];
const completedTodoArray = [];
let itemLeftCounter = 0;

//Functions
const updateLIst = (Todo)=>{
    let html = `
    <div class="todo-wrapper">
        <span class="prefix"></span>
        <li>${Todo}</li>
        <span class="suffix"><img src="images/icon-cross.svg" alt=""></span>
    </div>        
    `
    allList.innerHTML += html;
    allBttn.classList.add('active');
    allTodoArray.push(Todo);
    console.log(allTodoArray);
    itemLeftCounter = allTodoArray.length
    itemLeft.textContent = `${itemLeftCounter} items left`;
}

const activeList = ()=>{
    if(todo.contains('removed')){
        return;
            
    }
};

//Events
todoForm.addEventListener('submit', e=>{
    e.preventDefault();
    updateLIst(todoInput.value);
    todoForm.reset();
    emptyList.style.display = 'none'
    allList.style.display = 'block'
});

allList.addEventListener('click', e=>{
    if(e.target.tagName === 'IMG'){
        e.target.parentElement.parentElement.classList.add('removed');
    }
});

allBttn.addEventListener('click', e=>{
    allList.style.display = 'block'
});

ActiveBttn.addEventListener('click', e=>{

});
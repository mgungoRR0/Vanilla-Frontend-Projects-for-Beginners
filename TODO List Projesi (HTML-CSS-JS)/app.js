const form = document.querySelector('#todoAddForm');
const addInput = document.querySelector('#todoName');
const todoList = document.querySelector('.list-group');
const firstCardBody = document.querySelectorAll('.card-body')[0];
const secondCardBody = document.querySelectorAll('.card-body')[1];
const clearButton = document.querySelector('#clearbutton');

let todos = [];

runEvents();

function runEvents() {
  form.addEventListener('submit', addTodo);
  document.addEventListener('DOMContentLoaded', pageLoaded);
  secondCardBody.addEventListener('click', removeTodoToUI);
}

function pageLoaded() {
  checkTodosFromStorage();
  todos.forEach(function (todo) {
    addTodoToUI(todo);
  });
}

function removeTodoToUI(e) {
  if (e.target.className === 'fa fa-remove') {
    //Ekrandan Silme
    const todo = e.target.parentElement.parentElement;
    todo.remove();

    //Storage'dan Silme
    removeTodoToStorage(todo.textContent);
    showAlert('danger', 'Todo Başarıyla Silindi.');
    e.preventDefault();
  }
}

function removeTodoToStorage(RemoveTodo) {
  checkTodosFromStorage();
  todos.forEach(function (todo, index) {
    if (RemoveTodo === todo) {
      todos.splice(index, 1);
    }
  });
  localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo(e) {
  const inputText = addInput.value.trim();
  if (inputText == null || inputText == '') {
    showAlert('warning', 'Lütfen Geçerli Bir Değer Girin.');
  } else {
    addTodoToUI(inputText);
    addTodoToStorage(inputText);
    showAlert('success', 'Todo Eklendi');
  }

  console.log('Submit Eventi Çalıştı');

  e.preventDefault();
}

function addTodoToUI(newTodo) {
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between';
  li.textContent = newTodo;

  const a = document.createElement('a');
  a.href = '#';
  a.className = 'delete-item';

  const i = document.createElement('i');
  i.className = 'fa fa-remove';

  a.appendChild(i);
  li.appendChild(a);
  todoList.appendChild(li);

  addInput.value = '';
}

function addTodoToStorage(newTodo) {
  checkTodosFromStorage();
  todos.push(newTodo);
  localStorage.setItem('todos', JSON.stringify(todos));
}

function checkTodosFromStorage() {
  if (localStorage.getItem('todos') == null) {
    todo = [];
  } else {
    todos = JSON.parse(localStorage.getItem('todos'));
  }
}

function showAlert(type, message) {
  const div = document.createElement('div');
  div.className = `alert alert-${type}`;
  div.textContent = message;
  firstCardBody.appendChild(div);
  setTimeout(() => {
    div.remove();
  }, 1500);
}

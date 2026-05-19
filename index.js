const demo = document.getElementById("demo"); //seleccionamos el elemento "demo" a través de su id.
const title = document.querySelector("#title"); // seleccionamos el elemento "title" a través de su id con el querySelector.

const students = [ 
  "Janett",
  "Dani",
  "Edu",
  "Isabel",
  "Stephanie",
  "Estel",
  "Silvia",
  "David",
  "Francisco",
  "Maite",
  "Ihor",
  "Yenny"
];

title.classList.add("bg-emerald-400"); // añadimos una clase de Tailwind al título

demo.addEventListener("click", showStudents); //añadimos un evento click sobre demo que ejecutará la función showStudents.

function addStudents() {
  if (!document.querySelector("ul")) { //si no hay ningún elemento ul en el document, haz esto:
    input.value = ""; 
    alert("please, check your students first")
    return;
  }
  document.querySelector("ul").appendChild(newLi); //si hay un elemento ul en el documento, haz esto:
}

function showStudents() {
  const studentList = document.createElement("ul"); // creamos el ul "studentList"
  document.body.appendChild(studentList);// Lo añadimos al document
  
}
let age, name;
const ageForm = document.querySelector("#age");
const nameForm = document.querySelector("#name");
const form = document.querySelector(".contacto");
const write = document.querySelector("#vacio");
const welcome = document.querySelector("#saludar");
const deleteForm = document.querySelector("#reset");
const cssButton  = document.querySelector("#cssButton");
const applyCss = document.querySelectorAll("*");
form.addEventListener("submit", function (event){
    event.preventDefault();
    name = nameForm.value;
    age = ageForm.value;
});
welcome.addEventListener("click", function(event){
    write.textContent = "";
    if (name != null && age != null){
        alert(`Hola ${name}!`);
        write.innerHTML = "<p><strong>Brindemos con </strong></p>";
        if (age < 18){
            for (let i = 1; i<=age;i++){
            write.textContent += "🥛";
            } 
        } else {
            for (let i = 1; i<=age;i++){
            write.textContent += "🍺";
            }
        }
    } else {
        alert("Introduce y envia los datos antes de pedir el saludo.");
    }
});
deleteForm.addEventListener("click", function (event){
    name = null;
    age = null;
    write.textContent = "";
    for (const item of applyCss){
        item.style.backgroundColor = 'white';
        item.style.color = 'black';
    }
});
cssButton.addEventListener("click", function (event){
    for (const item of applyCss){
        item.style.backgroundColor = 'green';
        item.style.color = 'blue';
    }
});
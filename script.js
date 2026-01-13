let age, name;
const ageForm = document.querySelector("#age");
const nameForm = document.querySelector("#name");
const form = document.querySelector(".contacto");
const write = document.querySelector("#vacio");
const welcome = document.querySelector("#saludar");
const deleteForm = document.querySelector("#reset");
form.addEventListener("submit", function (){
    event.preventDefault();
    name = nameForm.value;
    age = ageForm.value;
    alert("Se han almacenado los datos.");
});
welcome.addEventListener("click", function(){
    write.textContent = "";
    if (name != null && age != null){
        alert(`Hola ${name}!`);
        write.innerHTML = "<p><strong>Brindemos con </strong></p>";
        if (age < 18){
            for (let i = 1; i<=age;i++){
            write.textContent += "🥛";
            } 
        } else {
            write.textContent.replaceAll
            for (let i = 1; i<=age;i++){
            write.textContent += "🍺";
            }
        }
    } else {
        alert("Introduce y envia los datos antes de pedir el saludo.");
    }
});
deleteForm.addEventListener("click", function (){
    name = null;
    age = null;
    write.textContent = "";
    alert("Se han borrado los datos, limpiado la página y el formulario.");
});
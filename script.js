const inputPath = document.querySelector(".input-path");
const nameImg = document.querySelector(".name-img");
const selectValue = document.querySelector(".select-value");
const textArea = document.querySelector("textarea");
const copy = document.querySelector(".copy");

let paths = [];

function addPath(){

    const convertedValue = nameImg.value.split(".")[0];

    if(!inputPath.value == ""){
    switch(selectValue.value){
            case "last": paths.push(`0000000000000000${convertedValue.slice(-8)}=${inputPath.value}`); break;
            case "middle": paths.push(`00000000${convertedValue.slice(8, -8)}00000000=${inputPath.value}`); break;
            case "first": paths.push(`${convertedValue.slice(8)}0000000000000000=${inputPath.value}`); break;
            case "all": paths.push(`${convertedValue}=${inputPath.value}`); break;
        }
    }

    textArea.value = paths.join("\n");
    nameImg.value = "";
    nameImg.focus();
}
function barBtn(){
    inputPath.value += "/";
    inputPath.focus();
}
function deleteTextField(){
    const deleteOrNotDelete = confirm("Você quer mesmo deletar o campo de texto?");
    if(deleteOrNotDelete) inputPath.value = "";
}
function deletePath(){
    paths.pop();
    textArea.value = paths.join("\n");
}
function deleteAllPath(){
    const deleteOrNotDeletePaths = confirm("Você tem certaza que quer apagar tudo?");
    if(deleteOrNotDeletePaths){
        paths = []; 
       textArea.value = "";
    }
}
copy.addEventListener("click", function(){
    navigator.clipboard.writeText(textArea.value);
    copy.textContent = "Copiado ✅";

    setTimeout(function(){
        copy.textContent = "Copiar";
    }, 2000);
});
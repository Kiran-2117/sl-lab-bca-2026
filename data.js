const countries=["India", "USA", "Germany", "Nepal", "Japan"];
const dataList= document.getElementById("dataList");

 for(name of countries){
    dataList.innerHTML += `<li>${name}</li>`;
 }

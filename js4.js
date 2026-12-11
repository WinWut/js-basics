let readings = [
  { id: 1, sensor: "EC", value: 1900, unit: "µS/cm" },
  { id: 2, sensor: "Temperature", value: 28, unit: "°C" },
  { id: 3, sensor: "Humidity", value: 65, unit: "%" },
  { id: 4, sensor: "EC", value: 1100, unit: "µS/cm" },
];

const title = document.querySelector("#title");
const list = document.querySelector("#list");
const toggleBtn = document.querySelector("#toggle-btn");

let showOnlyEC=false;
const isEcInRange = (ec) => ec >= 1200 && ec <= 2000;
const countText=document.querySelector("#count");
function render(){
    list.innerHTML="";

    let visible;
    if(showOnlyEC){
        visible=readings.filter((r)=>r.sensor==="EC")
    }else{
        visible=readings;
    }

    visible.forEach((r)=>{
        const li=document.createElement("li");
        li.textContent=`${r.sensor}: ${r.value} ${r.unit}`;

        if(r.sensor=="EC" && !isEcInRange(r.value)){
            li.classList.add("red");
        }

        const deleteBtn =document.createElement("button");
        deleteBtn.textContent="Delete";
        deleteBtn.addEventListener("click",()=>{
            readings=readings.filter((item)=>item.id!==r.id);
            render();
        })
        



        li.append(deleteBtn);
        list.append(li);
    });

    countText.textContent=`Showing ${visible.length} of ${readings.length} readings`;
}


toggleBtn.addEventListener("click",()=>{
    showOnlyEC=!showOnlyEC;
    if(showOnlyEC){
        toggleBtn.textContent="Show all";
    }else{
        toggleBtn.textContent="Show only EC";
    }
    render();
});
render();


const form = document.querySelector("#add-form");
const sensorInput = document.querySelector("#sensor-input");
const valueInput = document.querySelector("#value-input");
const message = document.querySelector("#message");

const units = { EC: "µS/cm", Temperature: "°C", Humidity: "%" };
let nextId = 5;

form.addEventListener("submit",(event)=>{
    event.preventDefault();

    const sensor=sensorInput.value;
    const value=Number(valueInput.value);

    if(valueInput.value ===""||Number.isNaN(value)){
        message.textContent="Please enter a valid number."
        return;
    }

    readings.push({id:nextId,sensor,value,unit:units[sensor]});
    nextId++;
    message.textContent=`Added ${sensor}: ${value}`;
    valueInput.value="";
    render();
})
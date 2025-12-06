


function addUser(){

    // Get input values form each textboxes
    let nameElement = document.getElementById('fname');
    let lastnameElement = document.getElementById('lname');
    let ageElement = document.getElementById('age');

    
    let fname = nameElement.value;
    let lname = lastnameElement.value;
    let age = ageElement.value;

   

      if(!fname || !lname || !age){
        alert('กรอกอเกน!!!!!!!!!')
        return;
    }

   
    let table = document.getElementById('user-table')
    let row = document.createElement('tr');
    let cell1 = document.createElement('td');
    cell1.innerText = fname;
    let cell2 = document.createElement('td');
    cell2.innerText = lname;
    let cell3 = document.createElement('td');
    cell3.innerText = age;


 
    let cell4 = document.createElement('td');
    let deleteButton = document.createElement('button');
    deleteButton.innerText = 'Delete';
    deleteButton.onclick = function(){
        table.removeChild(row);


    };

    cell4.appendChild(deleteButton);
    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);
    row.appendChild(cell4);


    table.appendChil(row);





    


    
}

// for(let i = 0; i<5; i++){
//     alert(i);

// }
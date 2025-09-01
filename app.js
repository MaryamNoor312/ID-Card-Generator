function submitForm() {
      let name = document.getElementById("name").value;
let age = document.getElementById("age").value;
      let qualification = document.getElementById("qualification").value;
       let number = document.getElementById("number").value;
      let gender = document.getElementById("gender").value;

      document.getElementById("result").innerHTML = `
        <h3>ID card:</h3>
           <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Qualification:</strong> ${qualification}</p>
        <p><strong>Number:</strong> ${number}</p>
        <p><strong>Gender:</strong> ${gender}</p>
      `;
    }






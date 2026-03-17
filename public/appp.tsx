const API_URL =  http://localhost:8080/;
fetch(`${API_URL}/api`)
  .then(res => res.json())
  .then(data => console.log(data));
const response = await fetch("http://localhost:4000/api", {
    method: "DELETE"
});
const data = await response.json();

console.log("data", data);

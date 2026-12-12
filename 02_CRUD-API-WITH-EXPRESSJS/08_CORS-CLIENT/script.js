const response = await fetch("http://localhost:4000/api", {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
});
const data = await response.json();

console.log("data", data);

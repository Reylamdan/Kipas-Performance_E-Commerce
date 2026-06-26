const binId = "682743228a456b79669ef833";
const apiKey = "$2a$10$Ps5wRidX4C2H8yFCWFjLA.Mw/InTpc5D7X.v.btgcY3Sxst1WU1py";
const url = `https://api.jsonbin.io/v3/b/${binId}`;

fetch(url, {
  method: "GET",
  headers: {
    "X-Master-Key": apiKey,
  },
})
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error("Error:", error));

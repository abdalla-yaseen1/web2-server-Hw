const http = require("http");

http.get("http://localhost:3000/api", (res) => {

    let data = "";

    res.on("data", (chunk) => {
        data += chunk;
    });

    res.on("end", () => {
        try {
            const parsedData = JSON.parse(data);
            console.log("Response from API:");
            console.log(parsedData);
        } catch (error) {
            console.log("Error parsing JSON");
        }
    });

}).on("error", (err) => {
    console.log("Error:", err.message);
});
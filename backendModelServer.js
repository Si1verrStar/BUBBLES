const express = require("express");
const cors = require("cors");

const app = express();
//Allow dev and production origins for CORS
const allowedOrigins = [
    "https://bubblesrexus.co.uk",
    "http://localhost:8080"
]



//Use cors to request resources from seperate origins
//Checks if origin is either empty or in allowed origins before proceeding
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(new Error("Not allowed by CORS"));
        }
    }
}));



//Route handler
app.get("/api/auth/token", async (req, res) => {
    const clientID = "4LAlFXAYgKIBU4lR7PsNTz9MuRq2EOFPyGFxCq2IG32yBLI7";
    const clientSecret = "jHBQlCwGMdURcFRyfaT0AARZzZSkvXxFSwwTAA78bXd9zi7713ZXGM01QO701BiU";

    //Returns APS token
    const response = await fetch("https://developer.api.autodesk.com/authentication/v2/token", {
        //Options
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            //Converts clientID and clientSecret to one base 64 string
            "Authorization": "Basic " + Buffer.from(`${clientID}:${clientSecret}`).toString("base64")
        },
        //URL body
        body: "grant_type=client_credentials&scope=viewables:read data:read bucket:read"
    });

    const data = await response.json();
    //Route handler response is json file of the data
    res.json(data);
});



//Start server, binding Express to port 3000
app.listen(3000, () => console.log("Token server running on port 3000"));
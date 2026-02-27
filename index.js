const axios = require("axios");

const API_KEY = "MIDTERM_KEY_123";

const api = axios.create({
    baseURL: "http://localhost:5052/api",
    headers: {
        "X-Api-Key": API_KEY
    }
});

async function run(){
    try{
        console.log("GET Plants: ");
        let getResponse = await api.get("/plants");
        console.log(JSON.stringify(getResponse.data, null, 2));

        console.log("\nPOST Create Plant: ");
        let createResponse = await api.post("/plants", {
            name: "Tulip",
            age: 1,
            quantity: 2,
            type: "Flower",
            description: "Cute White flower plant",
            sensitivity: "Medium"
        });
        console.log(JSON.stringify(createResponse.data, null, 2));

        console.log("\nTransfer Success: ");
        let transferSuccess = await api.post("/plants/transfer", {
            fromId: 1,
            toId: 2,
            amount: 50
        });
        console.log(JSON.stringify(transferSuccess.data, null, 2));

        console.log("\nTransfer Failure: ");
        let transferFail = await api.post("/plants/transfer", {
            fromId: 1,
            toId: 2,
            amount: 600
        });
        console.log(JSON.stringify(transferFail.data, null, 2));
    }
    catch(error){
        if(error.response){
            console.log(JSON.stringify(error.response.data, null, 2));
        }
        else{
            console.log(error.message);
        }
    }
}

run();
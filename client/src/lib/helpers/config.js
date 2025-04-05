// Fucntion to check the configuration based on the server type

const checkConfig = (server) =>{
    let config = {};  //Default to an empty object

    switch (server) {
        case "production":
            config = {
                baseUrl: "https://yeenolow.com",
            };
            break;
        case "local":
            config = {
                baseUrl: "http://localhost:8080",
            };
            break;
        default:
            break;
    }

    return config;
};

// Select the server type
export const selectServer = "local";

// Get the config based on the selected server
export const config = checkConfig(selectServer);
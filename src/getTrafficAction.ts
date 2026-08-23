const getTrafficAction = (light: "red" | "yellow" | "green"):string | void => {
    if (light  === "red"){
        return "Stop"
    }
    else if (light === "yellow"){
        return "Slow Down"
    }
    else if (light === "green"){
        return "Go"
    }

};

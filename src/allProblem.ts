//Problem-01: Battery Level Status
const getBatteryStatus = (percentage:number):string => {
    if (percentage > 100 || percentage < 0 ){
        return "Invalid Percentage"
    }
    else
        if (percentage >= 0 && percentage <= 20 ){
            return "Low"
        }
        else if ( percentage >= 21 && percentage <= 50 ){
            return "Medium"
        }
        else if ( percentage >= 51 && percentage <= 90 ){
            return "High"
        }
        else
            return "Full"
};

//Problem-02: Table Booking Confirmation
const formatBookingConfirmation = (booking:{name:string,guests:number,time:string}):string => {
    return `${booking.name}'s table for ${booking.guests} guests is confirmed at ${booking.time}.`

};

//Problem-03: Weekly Expense Tracker
const calculateWeeklyTotal = (expenses:number[]):number => {
    if (expenses.length === 0 ){
        return 0;
    }
    else{
        const total:number = expenses.reduce((sum, num) => sum + num, 0)
            return total;

    }

};

//Problem-04: Traffic Light Action

const getTrafficAction = (light: "red" | "yellow" | "green" ):string => {
    if (light  === "red"){
        return "Stop"
    }
    else if (light === "yellow"){
        return "Slow Down"
    }
    else{
        return "Go"
    }
};

//Problem-05: Quiz Score Summary
const getQuizSummary = (scores:number[]):{total:number,average:number} => {


        let total:number = scores.reduce((sum,num)=> sum + num,0)
        let avg:number = total / (scores.length)

        return {
            total,
            average: isNaN(avg) ? 0 : avg
        }




};


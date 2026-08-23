const getQuizSummary = (scores:number[]):{total:number,average:number} => {


        let total:number = scores.reduce((sum,num)=> sum + num,0)
        let avg:number = total / (scores.length)

        return {
            total,
            average: isNaN(avg) ? 0 : avg
        }




};

function analyzeWeather(){

    const input =
        document.getElementById("temps").value;

    const temps = input
        .split(",")
        .map(t => parseFloat(t.trim()))
        .filter(t => !isNaN(t));

    if(temps.length < 2){
        alert("Enter at least 2 temperature values.");
        return;
    }

    const n = temps.length;

    let x = [];
    for(let i=0;i<n;i++){
        x.push(i+1);
    }

    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumXX = 0;

    for(let i=0;i<n;i++){
        sumX += x[i];
        sumY += temps[i];
        sumXY += x[i]*temps[i];
        sumXX += x[i]*x[i];
    }

    const slope =
        (n*sumXY - sumX*sumY) /
        (n*sumXX - sumX*sumX);

    const intercept =
        (sumY - slope*sumX) / n;

    const nextDay = n + 1;

    const predictedTemp =
        slope*nextDay + intercept;

    const average =
        temps.reduce((a,b)=>a+b,0)/n;

    const minTemp =
        Math.min(...temps);

    const maxTemp =
        Math.max(...temps);

    document.getElementById("results").innerHTML =
    `
    <h3>Analysis Results</h3>

    <p><b>Average Temperature:</b>
    ${average.toFixed(2)} °C</p>

    <p><b>Minimum Temperature:</b>
    ${minTemp.toFixed(2)} °C</p>

    <p><b>Maximum Temperature:</b>
    ${maxTemp.toFixed(2)} °C</p>

    <p><b>Trend:</b>
    ${slope > 0 ? "Increasing 📈" : "Decreasing 📉"}</p>

    <p><b>Predicted Next Day Temperature:</b>
    ${predictedTemp.toFixed(2)} °C</p>
    `;

    drawChart(temps,slope,intercept);
}

function drawChart(actual,slope,intercept){

    const canvas =
        document.getElementById("weatherChart");

    const ctx =
        canvas.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const padding = 50;

    const width =
        canvas.width - padding*2;

    const height =
        canvas.height - padding*2;

    let predicted = [];

    for(let i=0;i<actual.length;i++){
        predicted.push(
            slope*(i+1)+intercept
        );
    }

    const values =
        [...actual,...predicted];

    const min =
        Math.min(...values);

    const max =
        Math.max(...values);

    function scaleX(index){
        return padding +
        index*(width/(actual.length-1));
    }

    function scaleY(value){
        return canvas.height -
        padding -
        ((value-min)/(max-min))*height;
    }

    ctx.strokeStyle="#000";
    ctx.lineWidth=1;

    ctx.beginPath();
    ctx.moveTo(padding,padding);
    ctx.lineTo(
        padding,
        canvas.height-padding
    );
    ctx.lineTo(
        canvas.width-padding,
        canvas.height-padding
    );
    ctx.stroke();

    ctx.strokeStyle="blue";
    ctx.lineWidth=3;

    ctx.beginPath();

    actual.forEach((temp,i)=>{

        const x=scaleX(i);
        const y=scaleY(temp);

        if(i===0)
            ctx.moveTo(x,y);
        else
            ctx.lineTo(x,y);

    });

    ctx.stroke();

    ctx.strokeStyle="red";
    ctx.lineWidth=3;

    ctx.beginPath();

    predicted.forEach((temp,i)=>{

        const x=scaleX(i);
        const y=scaleY(temp);

        if(i===0)
            ctx.moveTo(x,y);
        else
            ctx.lineTo(x,y);

    });

    ctx.stroke();

    ctx.fillStyle="black";
    ctx.font="16px Arial";

    ctx.fillText(
        "Blue = Actual Temperatures",
        60,
        25
    );

    ctx.fillText(
        "Red = Prediction Trend",
        300,
        25
    );
}
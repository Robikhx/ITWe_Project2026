const canvas = document.getElementById('popChart');
const ctx = canvas.getContext('2d');

const years = ['1992', '2002', '2011', '2021'];
const pops = [39.1, 34.6, 31.0, 27.4]; 

var barColor='#1b365d';
var lineColor='#64748b';
var nrColor='#8c6b12';

ctx.fillStyle = '#ffffff';
ctx.fillRect(0, 0, 380, 220);

ctx.strokeStyle = lineColor;
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(30, 180);  
ctx.lineTo(350, 180); 
ctx.stroke();

for (let i = 0; i < years.length; i++) {
    const x = 50 + (i * 75); 
    
    const barHeight = pops[i] * 3.5; 
    const y = 180 - barHeight; 

    ctx.fillStyle = barColor;
    ctx.fillRect(x, y, 40, barHeight);

    ctx.fillStyle = barColor;
    ctx.font = '12px sans-serif';
    ctx.fillText(years[i], x + 5, 200);

    ctx.fillStyle = nrColor;
    ctx.fillText(pops[i] + 'k', x + 5, y - 8);
}
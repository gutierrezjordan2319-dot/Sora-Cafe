// Reportes demostrativos de ventas, gastos y rangos porcentuales por producto.
document.addEventListener("DOMContentLoaded", () => {
    if (typeof Chart === "undefined") return;
    const lienzoVentas = document.getElementById("graficoVentas");
    if (lienzoVentas) {
        const ventas = [1250,1480,1320,1750,1890,1680,2150,2280,2050,2470,2690,2980];
        const gastos = [790,850,850,1080,1190,1050,1200,1410,1280,1490,1600,1750];
        const porcentaje = valores => { const total=valores.reduce((s,v)=>s+v,0); return valores.map(v=>+(v/total*100).toFixed(2)); };
        new Chart(lienzoVentas, {
            type:"line",
            data:{
                labels:["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],
                datasets:[
                    {label:"Ventas (%)",data:porcentaje(ventas),borderColor:"#C79A46",backgroundColor:"rgba(199,154,70,.12)",borderWidth:3,pointRadius:4,pointHoverRadius:7,pointBackgroundColor:"#A36C08",fill:false,tension:.35},
                    {label:"Gastos (%)",data:porcentaje(gastos),borderColor:"#7B8C9D",backgroundColor:"rgba(123,140,157,.12)",borderWidth:3,pointRadius:4,pointHoverRadius:7,pointBackgroundColor:"#536575",fill:false,tension:.35}
                ]
            },
            options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:"index"},plugins:{legend:{display:true,labels:{usePointStyle:true,padding:18}},tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${c.parsed.y.toFixed(2)}%`}}},scales:{y:{beginAtZero:true,title:{display:true,text:"Participación del total anual (%)"},ticks:{callback:v=>`${v}%`},grid:{color:"rgba(0,0,0,.06)"}},x:{grid:{display:false}}}}
        });
    }
    const lienzoProductos=document.getElementById("graficoProductos");
    if(lienzoProductos){
        let productos=[];
        try{if(typeof leerProductos==="function") productos=leerProductos();}catch(error){console.warn("No se pudieron leer los productos:",error);}
        if(!Array.isArray(productos)||productos.length===0) productos=[{nombre:"Sin productos",precio:0}];
        const precios=productos.map(p=>Math.max(0,Number(p.precio)||0));
        const total=precios.reduce((s,v)=>s+v,0);
        const base=total>0?precios.map(v=>v/total*100):precios.map(()=>100/precios.length);
        const nombres=productos.map(p=>p.nombre||`Producto ${p.codigo||""}`);
        new Chart(lienzoProductos,{
            type:"bar",
            data:{labels:nombres,datasets:[
                {label:"% mínimo estimado",data:base.map(v=>+(v*.8).toFixed(2)),borderColor:"#7B8C9D",backgroundColor:"rgba(123,140,157,.10)",borderWidth:2,pointRadius:3,tension:.25,fill:false},
                {label:"% máximo estimado",data:base.map(v=>+(v*1.2).toFixed(2)),borderColor:"#C79A46",backgroundColor:"rgba(199,154,70,.12)",borderWidth:2,pointRadius:3,tension:.25,fill:false}
            ]},
            options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:"index"},plugins:{legend:{display:true,labels:{usePointStyle:true,padding:18}},tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${c.parsed.y.toFixed(2)}%`}}},scales:{y:{beginAtZero:true,title:{display:true,text:"Porcentaje estimado (%)"},ticks:{callback:v=>`${v}%`},grid:{color:"rgba(0,0,0,.06)"}},x:{grid:{display:false},ticks:{maxRotation:60,minRotation:35}}}}
        });
    }
});

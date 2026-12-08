export const fixtures = [
 {id:'BI-014',name:'Bomba de infusión 14',area:'Hospitalización 3',hours:143,history:[0,1,1,2,4,6],baseline:96,dueIn:18,backup:true},
 {id:'BI-027',name:'Bomba de infusión 27',area:'Urgencias',hours:101,history:[0,1,0,0,1,0],baseline:95,dueIn:2,backup:true},
 {id:'BI-032',name:'Bomba de infusión 32',area:'Hospitalización 2',hours:22,history:[0,null,null,null,null,null],baseline:null,dueIn:26,backup:false}
];
export function assess(a) {
 const recent=a.history.slice(-2), prior=a.history.slice(0,4);
 const adequate=a.history.length===6&&a.history.every(Number.isFinite)&&Number.isFinite(a.baseline)&&a.baseline>0;
 const up=adequate&&recent.reduce((s,n)=>s+n,0)/2>=prior.reduce((s,n)=>s+n,0)/4+2&&a.hours>=a.baseline*1.25;
 if(up) return {kind:'risk',label:'Revisión prioritaria',reason:'Promedio de alertas de 1 a 5 por periodo y 49% más horas de uso frente a la referencia simulada.'.replace('1 a 5',`${prior.reduce((s,n)=>s+n,0)/4} a ${recent.reduce((s,n)=>s+n,0)/2}`).replace('49%',`${Math.round((a.hours/a.baseline-1)*100)}%`),next:a.backup?'Ventana propuesta: hoy, 16:00–17:00':'Sin ventana: falta un equipo de respaldo.',canPlan:a.backup};
 if(a.dueIn>=0&&a.dueIn<=3) return {kind:'cal',label:'Calibración próxima',reason:`El calendario registra un vencimiento en ${a.dueIn} días. Las señales de uso no modifican esa fecha.`,next:'Verificar la cita con el equipo de metrología.',canPlan:false};
 if(!adequate) return {kind:'gap',label:'Historial insuficiente',reason:'No hay seis periodos completos ni una referencia de uso. No se estima desgaste.',next:'Completar los registros antes de estimar una tendencia.',canPlan:false};
 return {kind:'ok',label:'En seguimiento',reason:'Sin señal que active las reglas de esta simulación.',next:'Mantener el plan programado.',canPlan:false};
}

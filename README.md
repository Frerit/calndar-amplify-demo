# calndar.io · Simulación biomédica
Prototipo estático, independiente. Ayuda a priorizar revisiones a partir de señales operativas y a proponer ventanas cuando hay un equipo de respaldo. No predice la probabilidad de una falla real: aplica reglas explícitas a datos sintéticos.

## Ejecutar
```sh
python3 -m http.server 8000 --directory site
# abrir http://localhost:8000
node --test tests/*.test.mjs
```

## Demostración
1. BI-014: compara el incremento de alertas y horas. Quita el respaldo: la ventana desaparece y se bloquea la propuesta. Repón el respaldo y guarda la propuesta: queda pendiente de aprobación.
2. BI-027: la calibración vence en dos días. El sistema conserva la fecha.
3. BI-032: historial incompleto; se abstiene de estimar desgaste.
4. Reinicia para restaurar todos los datos. No hay cuentas, persistencia, telemetría, ni conexión con equipos o pacientes.


## Licencia
MIT (solo los archivos de este prototipo).

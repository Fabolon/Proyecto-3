Inicio
  │
  ▼
Pedir usuario
  │
  ▼
¿Usuario coincide?
  ├─► NO ─► Mostrar error y finalizar
  └─► SÍ
        │
        ▼
    Pedir PIN
        │
        ▼
    ¿PIN correcto?
        ├─► NO ─► Mostrar error y finalizar
        └─► SÍ
              │
              ▼
     Mostrar mensaje de bienvenida
              │
              ▼
     Pedir monto a retirar (primer retiro)
              │
              ▼
     ¿Monto válido y <= saldo?
              ├─► NO ─► Repetir solicitud
              └─► SÍ
                    │
                    ▼
            Descontar monto del saldo
            Mostrar saldo actualizado
                    │
                    ▼
       ¿Desea hacer otro retiro? (confirm)
            ├─► NO ─► Agradecer y finalizar
            └─► SÍ
                  │
                  ▼
       Pedir monto (segundo retiro)
                  │
                  ▼
       ¿Monto válido y <= saldo?
            ├─► NO ─► Repetir solicitud
            └─► SÍ
                  │
                  ▼
        Descontar del saldo
        Mostrar saldo final y despedida

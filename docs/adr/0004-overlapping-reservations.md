# ADR 0004: Evitar reservas superpuestas

- **Estado:** Propuesto; requiere aprobación junto con el modelo de datos.
- **Propuesta:** En PostgreSQL, proteger cada recurso y tenant con una
  constraint de exclusión sobre `tenant_id`, `resource_id` y un rango
  `tstzrange(start_at, end_at, '[)')`, usando `&&` para detectar solapamientos
  y `btree_gist` para las igualdades. Los rangos semiabiertos permiten reservas
  consecutivas sin considerarlas superpuestas.
- **Consecuencia prevista:** La base de datos rechaza también las colisiones
  concurrentes, sin depender de una comprobación vulnerable a carreras en la
  aplicación. No se instala la extensión ni se crea la constraint en esta fase.

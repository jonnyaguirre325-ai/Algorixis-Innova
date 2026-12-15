# Licencias: cómo cumplirlas en cada entrega

Cada producto Innova basado en software libre lleva su archivo `NOTICE`. Con eso
y las reglas de abajo, se puede cambiar la marca y vender sin problemas de licencia.

> No es asesoramiento legal. Antes de lanzar a la venta, que un abogado de
> propiedad intelectual revise este esquema y el contrato con los clientes.

## Archivos de esta carpeta

| Archivo | Producto | Base | Licencia |
|---|---|---|---|
| `NOTICE-innova-2.0.txt` | Innova 2.0 (plataforma) | Frappe, ERPNext, Superset, Activepieces CE, Chatwoot CE | MIT, GPLv3, Apache 2.0 |
| `NOTICE-innova-finanzas.txt` | Innova Finanzas | Actual Budget | MIT |
| `NOTICE-innova-publica.txt` | Innova Publica | Ghost | MIT |
| `NOTICE-innova-inventario.txt` | Innova Inventario | InvenTree | MIT |
| `NOTICE-innova-social.txt` | Innova Social | Mixpost Lite | MIT |
| `index.html` | Página pública de avisos, enlazada desde el pie de la web | | |

## Qué hacer en cada producto

1. **Copiar su `NOTICE`** a la raíz del producto (por ejemplo
   `C:\ALGORIXIS\innova\innova-finanzas\NOTICE.txt`).
2. **No borrar el `LICENSE` original** del código de base. Queda donde está.
3. **Agregar un enlace "Licencias"** en la pantalla "Acerca de" o en el pie de
   cada producto, que lleve al `NOTICE` o a la página pública `licencias/`.
4. **No usar los nombres ni logos de origen como marca.** Se puede escribir
   "basado en Ghost" para dar crédito, pero el producto se llama Innova Publica.
5. **No copiar carpetas `ee/` ni `enterprise/`.** Antes de cada build, correr:

   ```
   find . -type d \( -name ee -o -name enterprise \) -not -path "*/node_modules/*"
   ```

   Si aparece alguna dentro de un producto Innova, se borra antes de entregar.

## Reglas por licencia

| Licencia | Se puede vender con otra marca | El código propio puede ser cerrado | Obligación al entregar |
|---|---|---|---|
| MIT | Sí | Sí | Conservar el aviso de copyright y la licencia |
| Apache 2.0 | Sí | Sí | Lo mismo, más el archivo `NOTICE` del proyecto y marcar los archivos modificados |
| GPLv3 (ERPNext) | Sí | No, si es parte del programa | Darle al cliente el código fuente con los cambios, bajo GPLv3 |

Las apps propias de Innova sobre Frappe (MIT) pueden quedar cerradas si se
instalan como apps separadas y no modifican el código de ERPNext.

## Repos revisados el 15/12/2026 (clonados en `C:\algorixis\repos`)

| Repo | Licencia | Cuidado con |
|---|---|---|
| frappe, InvenTree, Ghost, bagisto, actual, godot, phaser, MoneyPrinterTurbo, ShortGPT, openshorts, mixpost | MIT | Nada especial |
| superset | Apache 2.0 | Incluir su `NOTICE` |
| appsmith | Apache 2.0 | Tiene carpetas `ee/` y `enterprise/`: revisarlas antes de usar |
| activepieces | MIT | `packages/ee` y `server/api/src/app/ee` son comerciales |
| chatwoot | MIT | `enterprise/` es comercial |
| Flowise | Apache 2.0 | `packages/server/src/enterprise` y archivos como `IdentityManager.ts` son comerciales |
| medusa | MIT | Módulos `rbac`, `auth-oidc` y `audit` son propietarios |
| nocobase | Licencia propia sobre Apache 2.0 | Prohíbe replicar funciones de su edición paga. No usar como base |

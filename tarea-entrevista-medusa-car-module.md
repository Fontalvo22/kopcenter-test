# Tarea de entrevista: Módulo Car en MedusaJS

En pocas palabras: instalar Medusa, crear un módulo Car vinculado a Customer, exponer una API custom en `/custom` con autenticación, y un widget en el dashboard para ver/crear/editar carros.

---

## Objetivo

Evaluar conocimientos de MedusaJS, backends, módulos custom, autenticación y widgets. El candidato debe demostrar:

- Instalar y configurar MedusaJS localmente
- Crear módulos custom con modelos y relaciones
- Desarrollar APIs custom con autenticación
- Extender el dashboard con widgets

---

## 1. Setup inicial

1. Instalar MedusaJS → [docs.medusajs.com](https://docs.medusajs.com/)
2. Correr el proyecto **localmente** (sin Docker). Yarn recomendado pero opcional
3. Verificar que funcione en `localhost:9000/app`

---

## 2. Módulo Car

Módulo custom llamado **Car**.

**Modelo Car** — campos:

- `id` — string, único
- `color` — string
- `plate` — string (placa)
- `model` — string
- `brand` — string
- `year` — number

**Relación con Customer:**

- Link opcional entre Customer y Car
- Un customer puede no tener carro
- Un carro pertenece a un solo customer

---

## 3. API custom en `/custom`

Ruta `/custom` que **no** use middlewares de admin ni store.

**Middleware de autenticación propio** que acepte:

- Customer (actor tipo customer)
- Admin (actor tipo user)
- Rechazar si no cumple los requisitos anteriores

**Endpoints:**

**POST** `/custom/cars`

- Crear carro y vincularlo al usuario
- Admin → debe enviar `customer_id` en el body
- Customer → se usa el autenticado
- Body: `{ customer_id?, color, plate, model, brand, year }`

**GET** `/custom/cars`

- Obtener carro del customer
- Customer → `customer_id` del token
- Admin → `customer_id` en query params (obligatorio); si no lo pasa → mensaje "los admins no tienen carros"

**PATCH** `/custom/cars`

- Editar carro. Misma lógica de `customer_id` que el POST
- Body: `{ customer_id?, color, plate, model, brand, year }`

---

## 4. Widget en el dashboard

En la página de **detalle de Customer** del admin:

- Mostrar el carro (si tiene)
- Crear carro nuevo (si no tiene)
- Editar carro existente
- Consumir la API `/custom`

---

## Bonus (opcional)

Si tienes tiempo y te interesa: crear una **app web o móvil** separada que permita al usuario registrarse, iniciar sesión, y configurar, ver y editar su carro. Consumir la API `/custom` desde la app.

Si es **web app**: tener en cuenta CORS al conectar con el backend de Medusa.

---

## Entregables

- Código en repo accesible
- El código no tiene que ser perfecto; buscamos ver capacidad de resolución de problemas
- No es necesario documentar el código
- Explicación en llamada: fuentes, herramientas de IA y personas que ayudaron (si aplica)

---

## Notas

- Sin Docker para el backend (correr nativo). PostgreSQL puede ir en Docker si quieres
- Priorizar que funcione de punta a punta
- Se valora la UX del widget → [docs.medusajs.com/ui](https://docs.medusajs.com/ui)
- No hace falta dominar todo Medusa; lo importante es terminar y poder explicar qué y cómo se hizo
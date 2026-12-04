# API de Gestión de Pedidos

Proyecto de API REST  diseñado para manejar pedidoS. Permite crear pedidos, leerlos, modificarlos y eliminarlos con persistencia de datos en **Supabase**.

## Reglas de Acceso y Roles 
* **Público:** Cualquier persona puede crear (`POST`) y consultar (`GET`) pedidos.
* **Admin y Empleados:** Pueden modificar un pedido (`PUT`) y actualizar su estado (`PATCH`).
* **Solo Admin:** Puede eliminar un pedido (`DELETE`).

## Tecnologías
*Node.js
*Express
*Supabase (PostgreSQL + Auth) 

## Instalación y Ejecución en Local

1. **Clonar el repositorio:**
```bash
git clone https://github.com/junstacey/api-orders
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar variables de entorno:**
Crea un archivo `.env` en la raíz del proyecto con tus credenciales de Supabase: 
```env
SUPABASE_URL=tu_url_de_supabase
SUPABASE_KEY=tu_clave_anon_public
``` 
4. **Configurar la base de datos en Supabase:**
Crea las tablas `pedidos`, `productos` (con los precios para el cálculo automático del total) y `route_access` (para gestinar los roles de acceso).

5. **Iniciar el servidor:**
```bash
node index.js
```





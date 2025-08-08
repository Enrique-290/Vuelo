# Aéreos Siempre en Conexión — v1 (estático)
Versión de prueba web (estilo Dinamita POS) lista para desplegar en **Vercel**.

## Contenido
- `index.html` — Pantalla de bienvenida, tabs (Reservaciones / Historial)
- `styles.css` — Estilos azul/verde, responsivo móvil/escritorio
- `app.js` — Lógica simple con **localStorage** (demo sin backend)

## Flujo
1) Pantalla de bienvenida con botón **Entrar al sistema**
2) **Reservaciones**: formulario (cliente, origen, destino, aerolínea, fechas, pasajeros)
3) **Historial**: tabla con exportación a CSV, borrar todo

> Nota: Esta versión guarda datos **localmente** en el navegador (localStorage). Para producción real, conectaremos Firebase/Supabase.

---

## Despliegue en Vercel con `enri290@gmail.com`
1. Crea un repositorio en GitHub, por ejemplo: **aereosiempre-v1**
2. Sube estos 3 archivos: `index.html`, `styles.css`, `app.js` (raíz del repo)
3. Ve a **vercel.com** → `New Project` → **Import Git Repository**
4. Selecciona el repo y deja configuración por defecto (Framework = `Other` / Static).
5. Click **Deploy**. Al terminar, asigna dominio:
   - Producción: `aereosiempre.vercel.app` (o el que elijas)

> Si Vercel no detecta build, no pasa nada: es un sitio **estático** y se sirve directo.

---

## Ajustes rápidos
- Cambia colores en `styles.css`
- Cambia frase/logotipo en `index.html`
- Reinicia datos borrando cache del navegador

---

## Próximos módulos
- Login con roles
- PDF de cotización
- Módulo Renta de vehículos
- Backend (Firebase/Supabase) para datos reales

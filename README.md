# Portfolio de Alex Morcillo

Usa Node.js 22 o 24 LTS. Instala las dependencias con `npm ci` y ejecuta `npm run dev`. Abre http://localhost:3000. En Windows se usa WebAssembly para evitar depender del compilador nativo. Para producción, ejecuta `npm run build` y después `npm start`.

## Contacto

El identificador público predeterminado está en .env.production. Para usar otro en local, copia .env.example como .env.local y asigna a NEXT_PUBLIC_FORMSPREE_ID solo el identificador público del formulario. Por ejemplo, si la dirección termina en /f/abcdefgh, usa abcdefgh. Reinicia el servidor. Al publicar, Next.js carga .env.production. Si el alojamiento define la variable, su valor tiene prioridad. Comprueba el destinatario en Formspree y realiza un envío de prueba. Sin identificador, el botón abre el cliente de correo del visitante.

## Contenido

Edita app/data.js para actualizar trayectoria y habilidades. Los datos de contacto y el espacio para proyectos están en app/page.jsx. La fotografía y el PDF descargable están en public. Revisa los datos personales antes de publicar.

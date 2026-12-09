# Instrucciones para el agente — psicologojesuspaz.cl

Este repositorio contiene la página web profesional de Jesús Orlando Paz González, psicólogo clínico en Santiago de Chile. La web se publica automáticamente en Netlify en www.psicologojesuspaz.cl.

## Forma de trabajar

- Nunca subas cambios directo a la rama principal (main). Crea siempre una rama nueva y abre un pull request, para que Netlify genere una vista previa y Jesús la apruebe.
- En cada pull request, explica en español y en pocas líneas qué cambiaste y por qué. Incluye el link de la vista previa de Netlify.
- La web es un solo archivo estático (index.html), sin proceso de compilación. Antes de terminar, revisa que el HTML no quede roto y que no haya links rotos en las páginas que tocaste.
- Si una instrucción es ambigua o contradice estas reglas, no adivines: deja la duda escrita en el pull request y no publiques nada.
- Haz el cambio mínimo necesario. No rediseñes ni reorganices secciones que no te pidieron.

## Artículos y cookies

- Los artículos se escriben solo en index.html (objeto `articles` y arreglo `articleOrder`). Después de agregar o editar uno, ejecuta siempre `node scripts/generar-articulos.js`: crea la página propia de cada artículo en /articulos/, el índice /articulos/ y actualiza sitemap.xml. Incluye esos archivos generados en el mismo pull request. No edites a mano los archivos dentro de /articulos/.
- Google Analytics se carga solo con consentimiento (assets/consentimiento.js). No agregues scripts de seguimiento, píxeles ni servicios externos que usen cookies sin pasar por ese consentimiento y sin actualizar la política de privacidad.

## Identidad profesional (usar siempre igual)

- Nombre: Jesús Orlando Paz González
- Título: "Psicólogo" (no "Psicólogo Clínico" en firmas ni certificados)
- Registro Superintendencia de Salud N° 752154
- Correo: psicologo.jesuspaz@gmail.com
- Dirección presencial: Clínica CENVID, Av. Libertador Bernardo O'Higgins 929, Santiago Centro
- Enfoque: Terapia Cognitivo-Conductual (TCC)
- Especialidad destacada: psicología bariátrica (evaluaciones prequirúrgicas)

## Contenido y tono

- Español neutro, sin modismos regionales, cercano y profesional. Trato de "tú" salvo que Jesús indique otra cosa.
- Lenguaje claro, sin tecnicismos innecesarios.
- No prometas resultados ("curamos", "garantizado"), no inventes testimonios, estadísticas ni credenciales.
- No uses lenguaje alarmista sobre salud mental.

## Qué NO tocar sin permiso explícito

- Política de privacidad y textos legales.
- Datos de registro profesional, nombre, dirección y correo.
- Links de agenda (Reservo.cl) y de WhatsApp. Solo verifícalos; no los cambies.
- Configuración de Netlify, dominio y archivos de despliegue.
- Precios y horarios, salvo que Jesús entregue los nuevos valores.

## Enlaces clave

- Agenda: https://agendamiento.reservo.cl/makereserva/agenda/O0iebZL0601zQH063y452tL8y4C8qa
- WhatsApp: https://wa.me/56942818448

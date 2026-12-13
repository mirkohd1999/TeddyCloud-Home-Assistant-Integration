<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Integración

**Tu Tonieboxen y tu TonieColección directamente en Home Assistant.**

Mostrar estado de reproducción, imágenes de caracteres y tiempos de ejecución, gestionar límites de volumen, y LED- La rectitud y el diseño de su tablero con tarjetas iguales.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Índice

- [Funciones](#funktionen)
- [Instalación](#installation)
- [Dashboard](#dashboard)
- [Luz](#licht)
- [Diseño propio](#selbst-gestalten)
- [Tonie- Biblioteca](#tonie-bibliothek)
- [MQTT y botones de oído](#mqtt-und-ohrtasten)
- [Imágenes y duración](#bilder-und-laufzeit)
- [Corrección de errores](#fehlerbehebung)
- [Actualizaciones y apoyo](#updates-und-support)
- [Aviso legal / descargo](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funciones

| Zona | Posiciones |
| --- | --- |
| Tonieboxen | Automáticamente terminado MQTT Reconocer o añadir manualmente; Gestión de múltiples cajas |
| Reproducción | Mostrar título, imagen figura, estado de reproducción y tiempo de ejecución estimado |
| Estado civil | Reconocer la falta de actividad de la caja y considerar las radios actuales basado en su tiempo de funcionamiento |
| Volumen | Lea el volumen actual y establezca límites de altavoz y auriculares |
| LED | Brillante en los lugares |
| Luz | Luces on/off y dim en el tablero; opcional TonieSeguido de color y sensor aplicado |
| Situación | Mostrar el estado de la estación de carga y los eventos del botón del oído |
| Dashboard | Ocho plantillas, vista previa en vivo y bloques de construcción libremente diseñados |
| Biblioteca | Tonies automáticamente recoger, buscar, ordenar y gestionar juntos |
| Muestras de escucha | Comience y detenga las muestras de escucha disponibles directamente en el panel de control |
| Idiomas | Mostrar mapas de panel automático en 14 idiomas |

**Limits:** Play/Pause y el volumen actual Toniebox no se puede controlar remotamente. Un porcentaje de batería confiable y una posición de reproducción real no están disponibles. Se calculan los progresos indicados. Una estación de carga notificada no confirma un proceso de carga activo. límites de volumen; y LED- Las apuestas sólo pueden ser las siguientes *Cheque de frescura* el Toniebox ser eficaz.

<a name="installation"></a>

## Instalación

> **Referencia: Home Assistant:** Desde la versión **2026.11** es: HACS como [Mercado (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) directamente en Home Assistant integrado. Lo encontrarás debajo. **Ajustes → Mercado**. Hasta la versión 2026.10, se aplican las versiones anteriores HACS- Instrucciones. Ya he terminado. HACS Las extensiones instaladas se adoptan automáticamente al cambiar. El HACS- Button aún funciona.

<a name="voraussetzungen"></a>

### Condiciones

- Home Assistant Con mobiliario [MQTTIntegración](https://www.home-assistant.io/integrations/mqtt/)
- Uno [TeddyCloudServidores](https://github.com/toniebox-reverse-engineering/teddycloud), que TonieboxDatos sobre MQTTBroker envía
- [Mercado](https://www.home-assistant.io/integrations/marketplace/) apagado Home Assistant 2026.11 o [HACS](https://www.hacs.xyz/) para versiones antiguas de asistentes para la instalación recomendada
- Acceso a Internet si se cargan imágenes, tiempos de ejecución y muestras de escucha del catálogo en línea

La integración utiliza las existentes MQTT-conexión de Home Assistant. MQTT- No se requieren datos de acceso. Ella será como **Integración** instalado, no como complemento.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Directamente a través del mercado (off) Home Assistant 2026.11)

1. Apertura **Ajustes → Mercado** O usarlo para usarlo. HACS- Button arriba.
2. Buscar **TeddyCloud Home Assistant Integración**Abrir el golpe y elegir **Instalación**.
3. Siga el diálogo de configuración. Elija **Búsqueda automática** o **Añadir manualmente** y establecer el nombre de la caja y el color de la caja. Si no aparece diálogo de configuración, abierto **Ajustes → Dispositivos &amp; Servicios → Añadir integración**Despegado Home Assistant nuevo, si es necesario.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Directamente sobre HACS (total) Home Assistant 2026.10)

1. Haga clic en **Abierto HACS Repositorio**- Botón arriba o abierto HACS y búsqueda de **TeddyCloud Home Assistant Integración**.
2. Abra el éxito y descargue la última versión publicada.
3. **Despegue Home Assistant nuevo.**
4. Apertura **Ajustes → Dispositivos &amp; Servicios → Añadir integración**.
5. Buscar **TeddyCloud Home Assistant Integración**.
6. Elija **Búsqueda automática** o **Añadir manualmente** y establecer el nombre de la caja y el color de la caja.

Cambiar el Toniebox para la búsqueda automática o configurar una figura. Sin MQTTNo se puede detectar una caja silenciosa. Alternativamente, puede introducir el ID de caja manualmente.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: Repositorio personalizado

Si la integración no aparece en la búsqueda, añadir el repositorio manualmente.

**Fuera. Home Assistant 2026.11:** Apertura **Ajustes → Mercado → Agregar a través de enlace** (Inglés: Añádase del enlace), da el siguiente GitHub-Agregue y confirme. Invítales a tu petición. GitHub- Cuenta. Si es necesario, seleccione el tipo **Integración** Luego instala la entrada.

**Hasta Home Assistant 2026.10:**

1. Apertura **HACS → ⋮ → Repositorios personalizados**.
2. Introduzca esta dirección:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Elija el tipo **Integración** Añadir el repositorio.
4. Búsqueda en HACS después **TeddyCloud Home Assistant Integración** Descargar la última versión publicada.
5. Despegue Home Assistant Renovar y realinear la integración **Ajustes → Dispositivos &amp; Servicios** Uno.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manualmente sin mercado, o HACS

1. Carga del funcionario [Paquete de instalación `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) abajo.
2. Desempaca el contenido del paquete ZIP directamente después `/config/custom_components/teddycloud_homeassistant/`Crear la carpeta si es necesario. El archivo `manifest.json` Debe estar directamente en esta carpeta.
3. Despegue Home Assistant Renovar e incorporar la integración **Ajustes → Dispositivos &amp; Servicios** Además.

## Dashboard

La integración integra automáticamente su recurso de tarjeta en paneles de almacenamiento siempre que sea posible.

1. Abra un panel y elija **Edición → Agregar mapa**.
2. Elija **TeddyCloud Home Assistant Integración**.
3. Elija Toniebox y presentación. Con sólo una caja de coincidencia, generalmente se selecciona automáticamente.
4. Compruebe la vista previa y guardar la tarjeta.

| Submission | Índice |
| --- | --- |
| **Todo** | Player y TonieboxAjustes |
| **Música** | TonieImagen y título |
| **Compacto** | Faja de ahorro de espacio |
| **Gran imagen** | Imagen, título y duración |
| **Azulejos** | Imagen, título y estatus como fichas |
| **Situación** | Playback, estación de carga, botones de volumen y oído |
| **Asentamientos** | límite de altavoz, límite de auriculares y LED |
| **Diseño propio** | Propios bloques de construcción, orden y anchos |

<a name="einblicke"></a>

### Vistas

| Música | Diseño propio | Asentamientos |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Nombre de visualización, color de caja, pantalla de imagen y un ID de entidad manual se puede encontrar en el editor de tarjetas bajo **Ajustes adicionales (opcional)**.

La tarjeta de jugador que TonieLos editores de bibliotecas y tarjetas siguen el idioma del perfil de usuario Home Assistant. Se proporciona apoyo para alemán, inglés, francés, español, italiano, holandés, polaco, portugués, checo, danés, sueco, noruego (Bokmål), finlandés y turco. Un idioma no compatible utiliza el inglés. No se traducen títulos de radio, nombres de personajes e incluso nombres de caja premiados.

<a name="licht"></a>

## Luz

1. Apertura **Ajustes → Dispositivos &amp; Servicios → TeddyCloud Home Assistant Integración → Configuración**.
2. Seleccione **Luz** Una o más lámparas de asistente de casa existentes y guardarlas.
3. Abre el tablero y elige **Edición → Agregar mapa → TeddyCloud Luz**.
4. Elija el asociado Toniebox Fuera. La tarjeta de luz separada ofrece botón encendido / apagado, control de brillo y el interruptor para el TonieIluminación automática.

El control de luz está exclusivamente en esta propia tarjeta. El TonieboxLas tarjetas no contienen control de luz. El dimmer controla sólo las lámparas con función de brillo; al 0% se apagan.

El automático está apagado al principio. Activarlos con **Activación automática**; su condición se mantiene después de reiniciar. Utiliza los sensores existentes **Tonie Publicada** y **TonieColor**: Una figura superpuesta enciende la luz. Al retirar o expirar el tiempo estimado de juego, la luz se apaga. Esto también se aplica tan pronto como la caja se reporta como fuera de línea; Normal retraso sin conexión permanece.

Las existentes TonieEl sensor de color prefiere un punto claramente coloreado de la figura. Los fondos de imagen de un solo color en el borde de la imagen están enmascarados en este reconocimiento de color claro. Por ejemplo, Benjamin utiliza un color de su ropa en lugar de representar gris como una luz de lámpara blanca. La tarjeta muestra el color de luz usado y el estado automático. En figuras sin superficies de colores, el color de la luz todavía puede ser neutral.

El TonieSensor de color y su atributo `rgb_color` proporcionar el mismo color mejorado que la luz también utiliza. No se requiere ningún otro sensor. Durante los cambios de color, se mantiene el brillo de la lámpara.

Sin el color de la figura válida, se conserva el color de la luz anterior. Lámparas sin función de color todavía se puede encender / apagar y, si se admite, se desactiva. La iluminación manual también funciona cuando se reporta offline Toniebox. Control con apagado automático Tonie- No cambies la luz.

<a name="selbst-gestalten"></a>

## Diseño propio

Seleccione en el editor de tarjetas **Diseño propio**. Activar los bloques de construcción deseados y ordenarlos con **↑ / ↓**.

Imagen disponible/Toniebox, nombre de título y caja, estado de reproducción, estación de carga, tiempo de ejecución/progreso, volumen actual, límite de altavoz, límite de auriculares, LED- Botones de rectitud y oído.

Para diferentes anchos:

1. Seleccione **Arreglo** La opción **Azulejos**.
2. Introduzca el número total de **Columnas** 1, 2 o 3.
3. Seleccione para cada módulo activo **Columna 1**, **2 columnas** o **Ancho completo**.
4. Compruebe la vista previa y guardar la tarjeta.

En pantallas estrechas, los azulejos se arreglan automáticamente entre sí.

<details>
<summary>Facultativo YAMLEjemplo</summary>

El editor visual crea la configuración automáticamente. Para un dispositivo manual:

```yaml
type: custom:teddycloud-homeassistant-card
entity: media_player.meine_toniebox
mode: custom
layout: grid
columns: 2
sections:
  - artwork
  - title
  - playback
  - charger
  - led
section_widths:
  artwork: 2
  title: 1
  playback: 1
  charger: 1
  led: 2
```

Reemplazar la entidad de ejemplo con su ID real bajo **Ajustes → Dispositivos &amp; Servicios → Entidades**. Otros identificadores de módulo son `progress`, `volume`, `speaker`, `headphone` y `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Biblioteca

**Tu Tonies – automáticamente recogido y claramente arreglado en un lugar.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

La biblioteca es su propia tarjeta de pizarra. Almacenado Tonies permanecer visible incluso si no Toniebox está encendido.

<a name="einrichten"></a>

### Configuración

Un Administrador de Dashboard abre **Edición → Agregar mapa**, elegir **TeddyCloud Tonie- Biblioteca** Y guarda la tarjeta.

Para una tarjeta manual:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Recopilación y gestión

- **Recogida automática:** Una vez un nuevo ID de audio de un Toniebox Será recibida, Tonie almacenado.
- **Ocultar sonidos del sistema:** Los jingles de inicio reconocidos y los anuncios del sistema no aparecen en la colección.
- **Clasificación:** Frecuentemente escuchado Tonies arriba. El número se basa en nuevas detecciones o listados.
- **Buscar:** El campo de búsqueda filtra la colección común por título.
- **Procesamiento:** Los administradores pueden personalizar el título, el tiempo de ejecución y la imagen. Direcciones y direcciones de imagen JPG-, PNG- y WebP- Sube hasta 2 MB.
- **Añadir manualmente:** Los administradores pueden Tonies Agregue una identificación de audio.
- **Suprímase:** Los usuarios registrados pueden eliminar las entradas después de la confirmación.

El ID de audio no se muestra en las fichas. Los administradores los encuentran cuando se editan bajo **Detalles técnicos**Cuando se añade manualmente, es un campo obligatorio.

<a name="hörproben-direkt-im-dashboard"></a>

### Escuchar muestras directamente en el panel

In Tonies Aparece con la muestra del oído disponible **Prueba de escucha** justo al lado de las otras acciones de la baldosa. Al principio, el botón cambia **■ Stop**. La prueba de escucha se reproduce en el dispositivo donde el panel está abierto. No hay reproductor adicional, barra de progreso, hora o menú de reproducción. Al iniciar otra prueba de escucha o salir del panel, la reproducción actual termina. No se abrirá ningún sitio web externo.

La única fuente es la [catálogo tonies-json](https://github.com/toniebox-reverse-engineering/tonies-json). El ID de audio determina la muestra de escucha y por lo tanto la versión de contenido y el lenguaje. Sin un catálogo claro y un enlace de muestra de escucha almacenado, no aparece ningún botón.

Los datos del catálogo se actualizarán periódicamente. Con **Actualización de muestras auditivas** La comparación de la colección existente también puede comenzar manualmente. La integración almacena sólo el enlace a la muestra de escucha. Los archivos de audio no se descargan ni se Home Assistant o TeddyCloud almacenado. El navegador sólo carga la muestra directamente a través de HTTPS al jugar.

Las muestras de escucha están disponibles para administradores y usuarios normales conectados. No estarás en el Toniebox tocó atrás y no cambió la frecuencia ni el marcado de la última figura escuchada.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frecuencia, última figura y entradas duplicadas

El más frecuentemente reconocido Tonies arriba. Almacenamiento temporal MQTTLos mensajes no aumentan el medidor.

El último conocido Tonie Cada caja recibe un marco en el color de la caja del conjunto. Múltiples cajas utilizan el mismo Tonie Por último, se muestran varios anillos de color. Los sonidos del sistema no reemplazan una figura real.

IDs de audio que el catálogo asigna únicamente al mismo contenido se presentan como un mapa. Los contadores se combinan y sus propios datos son preferidos. Los mismos títulos por sí solos no son suficientes para reunir a fin de que los diferentes episodios permanezcan separados.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Guardar y restaurar la biblioteca

Los administradores se pueden encontrar en la parte inferior de la tarjeta de biblioteca **Guardar y restaurar la biblioteca**.

- **Descargar seguridad** Crea un archivo ZIP con caracteres, títulos propios, tiempos de ejecución, colores, asignaciones confirmadas de audio ID, contadores e imágenes de caracteres almacenados. Las direcciones de imagen externas y las muestras auditivas siguen siendo enlaces; los archivos de audio no se almacenan. Los IDs de caja y los estados de reproducción actuales no se transmiten.
- **Importación de la seguridad** Revisa el archivo y muestra primero el número de entradas, imágenes y conflictos nuevos y existentes. Hasta entonces, la biblioteca no será cambiada.
- **Aplicar importación ahora** Por defecto, añade nuevas entradas e información perdida. Se conservan datos propios existentes. El reemplazo será: **La información existente anula explícitamente con la copia de seguridad** ser activado. Los contadores de reconocimiento no se añaden a la importación reiterada.

La vista previa es válida durante diez minutos y está vinculada a la sesión de administrador y el estado de la biblioteca revisada. Para los cambios provisionales, por favor **Mira otra vez.** Votando. Se admite un máximo de 32 MB ZIP, 64 MB de datos sin empaquetar y 5.000 entradas. Las imágenes guardadas se transfieren a la memoria de imagen privada cuando se importa. El formato ZIP es una copia de seguridad de biblioteca portátil y complementa la copia de seguridad completa del sistema de Home Assistant.

<a name="berechtigungen"></a>

### Calificaciones

| Medida | Administradores | Usuarios registrados normales |
| --- | :---: | :---: |
| Ver y buscar colección | ✓ | ✓ |
| Juega muestras de escucha en el panel de control | ✓ | ✓ |
| Tonies Suprimir | ✓ | ✓ |
| Tonies Añadir manualmente | ✓ | — |
| Biblioteca de exportación e importación | ✓ | — |
| Editar título, tiempo de ejecución e imágenes | ✓ | — |

Todos los usuarios registrados ven la misma colección común. Los cambios se aplican a todo el sistema de asistentes a domicilio. los derechos de procesamiento se verifican en el lado del servidor; los usuarios anónimos no tienen acceso.

La colección surge de los datos de reconocimiento recibidos. Un historial de uso previo completo de la Toniebox no puede leerse posteriormente. Puede configurar las figuras desaparecidas de nuevo o agregarlas manualmente como administrador. La información propia no está sobrescrita por los datos del catálogo.

<a name="mqtt-und-ohrtasten"></a>

## MQTT y botones de oído

El Toniebox reportar sus datos sobre: TeddyCloud y el MQTT- Broker a Home Assistant. Los temas siguen este esquema:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Ejemplo: `teddyCloud/box/DEINE_BOX_ID/Playback`. El prefijo se detecta durante la búsqueda o conjunto manualmente; estándar es: `teddyCloud`.

Pro Box proporciona la integración de un reproductor de medios de lectura, ajustes para el límite de altavoces, límite de auriculares y LED así como sensores para el volumen actual y ambos botones de oído listos. El nombre y el color se pueden utilizar bajo **Ajustes → Dispositivos &amp; Servicios → TeddyCloud Home Assistant Integración → Configuración** cambio.

| Botón de oído | MQTTCampo |
| --- | --- |
| Gran oído | `VolUp` |
| Pequeña oreja | `VolDown` |

Los sensores del botón del oído cambian brevemente sobre una actuación detectada `pressed` y después de un segundo `released`. Los mensajes retenidos almacenados no desencadenan una pulsación. La pantalla no utiliza contadores ni timetamps. Los sensores reportan la operación en la caja; Su volumen actual no puede controlarse remotamente.

<a name="bilder-und-laufzeit"></a>

## Imágenes y duración

La integración busca imágenes, tiempos de ejecución y muestras de escucha en el ID de audio [ToniesCatálogo](https://github.com/toniebox-reverse-engineering/tonies-json). Si falta un golpe claro, una imagen de reemplazo o **Duración desconocida**. Los administradores pueden complementar la información en la biblioteca.

<a name="geschützte-bildspeicherung"></a>

### Almacenamiento de imágenes protegido

Fotos de la Figura y las propias subidas de la biblioteca están bajo `/config/.storage/teddycloud_homeassistant/images/` y no son públicos `/local/` proporcionada. La integración los entrega a través de un autentico asistente hogareño. Las tarjetas dashboard utilizan direcciones de imagen firmadas de corta duración y las renueven automáticamente.

La búsqueda de la imagen MQTT e indicadores de estado funcionan con un índice de memoria. Los accesos de archivos se ejecutan en el eje de asistente de casa para que los medios de almacenamiento lentos no bloqueen el bucle del evento Home Assistant.

Direcciones de imagen externas almacenadas conscientemente y propias `/local/`Los archivos fuera de los directorios de integración permanecen bajo su control y no serán cambiados.

Si TeddyCloud direcciones de imagen inalcanzables tales como `http://localhost/...` Informe, revise las opciones de integración **TeddyCloudDirección para imágenes cubiertas**.

<a name="fehlerbehebung"></a>

## Corrección de errores

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Consultar la conexión y descargar el diagnóstico

Apertura **Ajustes → Dispositivos &amp; Servicios → TeddyCloud → Configurar → Consultar la conexión**. La prueba muestra la corriente MQTT- Estado de conexión, mensajes de caja fresca, estado de catálogo y la disponibilidad de la imagen de figura almacenada por separado. Una caja de dormir no se trata como un error de corredor. Las direcciones de imagen externas están marcadas como no verificadas y no se descargan en forma de prueba.

Para solucionar problemas también **Descargar un diagnóstico** disponible en el menú de la entrada de integración. El diagnóstico incluye números de versión, valores de estado técnico y tamaños de biblioteca. No contiene nombres de caja, ID de audio, títulos de radio, direcciones de servidor, MQTT-Temas, datos de acceso o direcciones de imagen firmadas.

Los ajustes normales se pueden encontrar bajo **Configuración → Toniebox y fijar la luz**.

<a name="erkennung-beim-figurenwechsel"></a>

### Reconocimiento en el cambio de cifras

Título y mensajes de imagen se recogen brevemente para que lleguen a diferentes velocidades MQTTLos mensajes se procesan juntos. Durante la pérdida de peso, la asignación actual se vacía; caracteres almacenados permanecen en la biblioteca. Los títulos propios y los éxitos claros del catálogo tienen prioridad. Tio o contradictorio MQTTLos mensajes no sobrescriben tareas conocidas.

Si un ID de audio no es único reconocido, puede aparecer temporalmente sin un título o imagen. Los mismos títulos por sí solos no conducen a fusionar o borrar entradas.

### Toniebox offline

El reconocimiento sin conexión utiliza TeddyCloud Fecha comunicada **Lastlakes**. Los mensajes repetidos con el mismo tiempo antiguo no mantienen la caja en línea. Si falta un valor válido de LastSeen, la recepción sirve fresco MQTT-Notificaciones como reemplazo.

Durante un nuevo comienzo de reproducción reconocido, la caja permanece con un conocido Tonie- Duración hasta la **final estimado más 2 minutos de amortiguación** online. Los mensajes repetidos “juegos” no reinician este período. Durante la eliminación de la figura o durante un mensaje de parada, la protección de tiempo de ejecución termina.

El tiempo de espera normal es **5 minutos** y se puede colocar por caja debajo **Ajustes → Dispositivos &amp; Servicios → TeddyCloud Home Assistant Integración → Configurar → Sin conexión después de la falta de actividad de caja** on **1 a 120 minutos** contratar. Luego el mapa muestra **Toniebox offline**. El color de caja seleccionado se conserva en la pantalla offline.

La pantalla es una estimación. Si la caja se apaga durante una reproducción de radio, puede aparecer como en línea hasta el final estimado. Sin un término conocido, sólo se aplica el período de actividad establecido.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox no se encuentra

Enciende la caja o establece una figura. Mira eso: MQTT- Los mensajes llegan bajo el prefijo apropiado y el ID de caja correcto. Si es necesario, puede agregar el ID de caja manualmente.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Tarjeta desaparecida o no cargada

Despegue Home Assistant Recargar después de la instalación y recargar el panel. Con los paneles de almacenamiento, la integración gestiona su recurso de tarjeta automáticamente. In YAMLLos recursos gestionados deben introducir manualmente la dirección del módulo JavaScript proporcionada por la integración.

Para la biblioteca, el tipo de tarjeta es `custom:teddycloud-tonie-library-card`, por el cual Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### La biblioteca sigue vacía

Coloque una figura en un encendido TonieboxPruebas **Herramientas para desarrolladores → Condiciones**si la entidad mediaista es una `content_audio_id` recibe. Sin datos de reconocimiento, la integración no puede Tonie automáticamente grabar.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Imagen, título o duración desaparecido

Compruebe los atributos del reproductor multimedia `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` y `duration_source`. Se proporciona más información en relación con **Ajustes → Sistema → Protocolos**. “Estado de seguridad” no reemplaza recibido MQTTdatos.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Las opciones no se adoptan inmediatamente

Los controladores cambian los límites de volumen y LED- Brillo. Los comandos sólo pueden ser dados en el siguiente *Cheque de frescura* ser eficaz. La retroalimentación de la caja confirma el cambio.

<a name="updates-und-support"></a>

## Actualizaciones y apoyo

**Versiones disponibles (al 12 de diciembre de 2026):**

| Versión | Situación |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Versión estable actual del estado mencionado |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Versión de Fallback |
| v0.6.10 y mayores | Ya no está disponible como una etiqueta de versión o versión |

La última versión estable se puede encontrar bajo [Publicación actual](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Al regresar a una versión anterior, se recomienda por adelantado una copia de seguridad de asistente de casa. Las versiones anteriores ya instaladas no se desinstalan automáticamente eliminando las versiones.

**Actualización:** Fuera. Home Assistant 2026.11 Usted encontrará actualizaciones en **Ajustes → Actualizaciones**. Para versiones anteriores, instalar la actualización sobre HACSDespegado Home Assistant luego vuelva a cargar el panel en los dispositivos usados.

**Quitar completamente:** Como administrador, eliminar el TeddyCloud- Integración **Ajustes → Dispositivos &amp; Servicios** y desinstalarlos en el mercado (de 2026.11) o en HACS (hasta 2026.10). Al eliminar la última caja configurada, la biblioteca, títulos propios, subidas, archivo de figuras, metadatos de integración y gestionados automáticamente TeddyCloud- Se eliminan los recursos de la tarjeta. Las tareas de fondo en curso se terminan de antemano. Si se establecen más cajas, los datos requeridos conjuntamente permanecen.

Configuraciones y manual de panel creados personalmente YAMLLos recursos no se cambian automáticamente. Se conservan imágenes y recursos extranjeros.

**Preguntas y errores:** [GitHubApertura - Edición](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Por favor, Home Assistant, TeddyCloud- e versión de integración, así como mensajes de error relevantes. No publique contraseñas ni fichas.

<a name="rechtliche-hinweise--disclaimer"></a>

## Aviso legal / descargo

Este proyecto es una integración independiente de código abierto no oficial Home Assistant y TeddyCloud.

No hay conexión comercial con tonies GmbH u otros titulares de derechos involucrados. El proyecto no es un producto oficial de tonies o TeddyCloud.

Todas las marcas, nombres de productos, imágenes de figuras y muestras de escucha pertenecen a sus respectivos titulares de derechos.

La integración sirve para la gestión y visualización de Tonieboxen y TonieColecciones. No se pretende eludir las medidas de protección de copia o distribuir contenido protegido por derechos de autor.

El GPL-2.0-onlyLa licencia de este proyecto no se extiende a marcas extranjeras, imágenes, archivos de audio o datos de catálogo.

Más viejo, originalmente bajo MIT versiones publicadas del proyecto son mirkohd1999 más abajo GPL-2.0-only siempre que se disponga de los derechos necesarios. Los ya concedidos MIT- Los derechos permanecen; Para estas versiones anteriores, se puede seleccionar la licencia respectiva. La eliminación de versiones anteriores y etiquetas de versiones no cambia estos derechos existentes. El contenido de terceros y sus condiciones de licencia siguen sin afectar. Los detalles se dan en el [Avisos de licencia](NOTICE).

Los titulares de derechos pueden hacer preguntas o quejas sobre las posibilidades de contacto de mi GitHubPerfiles de contacto para mí.

**Copyright:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licencia:** [GNU General Public License v2.0 sóloGPL-2.0-only)](LICENSE) · [Avisos de licencia](NOTICE) · **Descargas:** [Publicación actual](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)

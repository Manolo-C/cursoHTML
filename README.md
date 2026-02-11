# curstoHTML
## ¿Qué significa 'HTML'?
HTML son las siglas de ``Hyper Text Markup Language``, o ``Lenguaje de Marcado de Hipertexto``. Es un lenguaje de marcado que se utiliza para la creación de documentos web.
HTML describe la estructura y el contenido de un documento web.
## Elements HTML.
- ``<!DOCTYPE html>`` -> Define que el documento es HTML5.
- ``<html>`` -> Elemento raiz de la pagina HTML.
- ``<head>`` -> No es un elemento visual, contiene los metadatos acerca de la pagina HTML (Los metadatos pueden ser el titulo, links de estilos [CSS], favicon, autor, etc).
- ``<title>`` -> Define el titulo de la pagina HTML.
- ``<body>`` -> Contenedor paadre de todos los elementos visuales de la pagina HTML, como header, paragraphs, images, hyperlinks, etc.
- ``<h1>`` -> Encabezado grande.
- ``<p>`` -> Parrafo.
## ¿Qué es un elemento HTML?
Un elemento esta definido por un tag de apertura, contienido y tag de cierre.  

    <tagApertura> Aca va el contenido </tagCierre>

>❗ Algunos elementos no tienen tag de cierre o contenido, como ``<br>``.

## Tengo mi estructura HTML, ¿Ahora que hago?
Teniendo tu estructura HTML lista para "publicar", se puede simplemente guardar como ``miPrimerDoc.html`` y abrirlo en el navegador.
Pero llamandolo ``index.html`` es mas comun, es una convención especial, reservado y convensionalmente reconocido por la mayoria de servidores WEB como documento por defecto.
>❗ Llamar a tu archivo ``index.html`` cuando lo subas a un servidor.

## 2 formas de especificar una URL en el atributo src.
- **Relativa**: ``<img src="imagen.jpg">``, la imagen se encuentra en la misma carpeta que el archivo HTML.
- **Absoluta**: ``<img src="https://picsum.photos/104/142">``, la imagen se encuentra en una URL externa.
>❗ Tip: It is almost always best to use relative URLs. They will not break if you change domain.

## Atributos HTML
Todos los elementos HTML pueden tener atributos, proveen información adicional, siempre se encuentran dentro de los tags de apertura, y usualmente tienen la estructura ``<elemento atributo="valor"> ... </elemento>``.
>❗ Se recomienda usar lowerCase para los nombres de los atributos.
### Atributos comunes
- ``<a href="https://www.google.com">`` -> El elemento ``<a>`` representa un hipervinculo, el atributo ``href`` define la URL del hipervinculo.
- ``<img src="https://picsum.photos/104/142">`` -> El elemento ``<img>`` representa una imagen, el atributo ``src`` define la URL de la imagen.
- ``<img width="104" height="142">`` -> El elemento ``<img>`` representa una imagen, el atributo ``width`` define el ancho de la imagen, el atributo ``height`` define el alto de la imagen.
- ``<img alt="imagen aleatoria">`` -> El elemento ``<img>`` representa una imagen, el atributo ``alt`` define el texto alternativo de la imagen.
- ``<p style="color:red;">`` -> El elemento ``<p>`` representa un parrafo, el atributo ``style`` define el estilo del parrafo.

> ❗ Las comillas simples o dobles en los atributos se pueden usar indistintamente, pero se recomienda usar comillas dobles para mantener la consistencia.
    
    <p title='John "ShotGun" Nelson'>
    <p title="John 'ShotGun' Nelson">

## Headings ``<h1> <h2> <h3> <h4> <h5> <h6>``
Los motores de busqueda utilizan los headings para indexar el contenido de la pagina HTML. Es importante el uso de los headings para mostrar la estructura del documento.
> ❗ **NO** utilizar los headings para hacer el texto GRANDE y GRUESO, utilizarlo para darle importancia a la informacion.

## Paragraphs ``<p>``
Un parrafo siempre comienza en una nueva linea, y los navegadores agregan automaticamente un margen antes y despues del parrafo.
Es normal el uso de reglas horizontales ``<hr>`` para separar parrafos y saltos de linea con ``<br>``.
> ❗ Se puede utilizar ``<pre>`` para mantener el formato de los espacios y tabulaciones.

<hr>

    <p>This is<sub> subscript</sub> and <sup>superscript</sup></p>

> <p>This is<sub> subscript</sub> and <sup>superscript</sup></p>

    <i>This text is italic</i>

> <i>This text is italic</i>

> Otros pueden ser ``<small>``, ``<em>``, ``<strong>``, ``<b>``, ``<mark>``, ``<del>``, ``<ins>``.

## HTML ``<blockquote>`` para citas
    <p>Esta es una cita</p>
> <p>Esta es una cita</p>
    <p>La <abbr title="Organizacion Mundial de la Salud">OMS</abbr> recomienda comer 2 litros de agua por dia.</p>
> <p>La <abbr title="Organizacion Mundial de la Salud">OMS</abbr> recomienda comer 2 litros de agua por dia.</p>
    <address>John "ShotGun" Nelson</address>
> <address>John "ShotGun" Nelson</address>
    <q>Esto es una cita corta</q>
> <q>Esto es una cita corta</q>

    <cite>Esto es una cita corta</cite>
> <cite>Esto es una cita corta</cite>

    <bdo dir="rtl"> -> Esta cita esta al revez</bdo>
> <bdo dir="rtl"> -> Esta cita esta al revez</bdo>

## Estilos
Estilos en linea  
``<elemento`` **style="color:blue;** ``>...</elemento>``

Estilos internos  

    <html>
        <head>
            <style>
                h1 {color:blue;}
            </style>
        </head>
        <body>
        ...
        </body>
    </html>
 
 Estilos externos

    <html>
        <head>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
        ...
        </body>
    </html>

    # vvv DOCUMENTO EXTERNO vvv
    body {
        background-color: powderblue;
    }
    h1 {
        color: blue;
    }
    p {
        color: red;
    }

## Abrir link's en una nueva pestaña
Un link puede abrir una pagina en una **_nueva pestaña_** haciendo su propiedad ``target="_blank"``.

    <a href="https://www.w3schools.com/" target="_blank">Visit W3Schools!</a>

## Link absoluto vs. relativo
Hasta ahora indicamos las url's con el link **absoluto**, pero si colocamos un link que inicia con la misma direccion que nuestra pagina, podemos colocar el relativo. 

    <p><a href="/miPrimerCss.css">miCss</a></p>

## Bookmarks - saltar a una sección de la pagina
Los bookmarks son utilies para paginas de gran tamaño, cuando se hace click en un bookmark, el navegador se mueve a la seccion de la pagina.

    <p><a href="#seccion1">Ir a la seccion 1</a></p>
    <p><a href="#seccion2">Ir a la seccion 2</a></p>

    <h1 id="seccion1">Seccion 1</h1>
    <h1 id="seccion2">Seccion 2</h1>

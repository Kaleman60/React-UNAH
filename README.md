# React-UNAH

## Tarea 1: Arquitectura y Configuración

## **1. Investigación:** El Virtual DOM
El Virtual DOM es una representación ligera y en memoria del DOM real (la estructura de objetos del navegador). React lo utiliza como una "copia de seguridad" para comparar cambios.

**Eficiencia:** En lugar de manipular el DOM del navegador directamente —lo cual es una operación costosa en términos de rendimiento—, React usa un algoritmo de "reconciliación". Este identifica exactamente qué nodos cambiaron en el Virtual DOM y aplica únicamente esos cambios específicos al DOM real (un proceso llamado patching), evitando recargar toda la interfaz innecesariamente.

## Capturas de pantalla
- **Captura de pantalla del navegador**
![imagen_de_pagina_web](images/capturadeweb.png)
- **Captura de pantalla de terminal**
![imagendeConsola](images/capturaTerminal.png)


## Tarea 2: Modularización de Interfaz

- **Captura de pantalla**
![mensaje_por_pantalla](images/image.png)

## Tarea 3: Comunicación de Datos

![props y reutilizacion](images/image1.png)

## Tarea 4: Dinamismo y Eventos

![dinamismo](images/image2.png)
[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/jNE5fuo5)
# Aspectos a tener en cuenta

En el archivo `.env.example` se encuentran las variables de entorno necesarias para el correcto funcionamiento del proyecto. Es importante que cada desarrollador cree un archivo `.env` a partir del ejemplo y configure las variables según sus necesidades.

## Docker

Para ejecutar la base de datos ejecute el siguiente comando en una terminal separada:

```bash
docker-compose up
```

## Configuración de Nest para TypeORM

Ya se encuentra una configuración básica para TypeORM en el archivo `src/app.module.ts`. Asegúrate de que las variables de entorno estén correctamente configuradas para que la conexión a la base de datos funcione sin problemas.

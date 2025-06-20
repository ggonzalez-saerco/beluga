# Desarrollo local usando Docker compose

Instrucciones sobre cómo arrancar una versión de desarrollo local además de lo que pone en la documentación de Beluga sobre el [proceso de instalación](https://github.com/amnesica/BelugaProject/blob/master/doc/INSTALL.md#install-process)

1. Copia el fichero env a la raíz del proyecto
   ```
   cp envs/env.dev BelugaProject/.env
   ```
1. Si es la primera vez, instala
   ```
   ./run.sh install
   ```
1. Actualiza datos 
   ```
   ./run.sh update-db
   ```

Para las siguientes veces, ejecuta con:
```
./run.sh run
```

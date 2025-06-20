# beluga

# ADSB 

## Información general

- ADS-B es un sistema automático de vigilancia en modo broaadcast. Se fundamenta en la transmisión recurrente y regular de informes ADS vía radio.
    
- Los informes ADS-B se envían periódicamente sin que nadie los pida (generalmente se envían cada 4 seg.). De esta forma, cualquier receptor que le llegue la señal puede procesar el mensaje.

- ADS-B permite enviar información aire-tierra o aire-aire, este último modo permite a los pilotos conocer el tráfico a su alrededor sin necesidad de comunicarse con nadie.
- ADS-B proporciona información de su posición 3D y diferentes datos como la identificación del avión, la velocidad o el rumbo, entre otras.

## Conectar la antena ADS-B de la oficina a Beluga
La antena está conectada a un router configurado para sacar los datos de la antena en:
- JSON:                         
   - IP 80.27.4.120  
   - puerto: 50005
- Hexadecimal: 
   - IP 80.27.4.120 
   - puerto: no lo sé

Gracias a esto se pueden acceder a estos datos sin estar presente en la oficina.

La configuración de Beluga debe tener:
- LOCATION_LATITUDE: latitud del lugar donde se quiere situar la antena en el mapa de Beluga.
- LOCATION_LOGITUDE: longitud del lugar donde se quiere situar la antena en el mapa de Beluga.
- FEEDER_IP: Dirección http de la web donde se sacan los datos con el formato de Beluga (dirección de la web local que se nombrará en este documento más adelante).
- FEEDER_TYPE: Cualquier feeder configurado para Beluga (con airsquitter funciona).
- FEEDER_NAME: Nombre del feeder que se va a ver en Beluga (avionix_oficina por ejemplo).
- FEEDER_AMOUNT: cantidad de feeders (uno de momeno).
- Estos datos y otros se pedirán en la instalación, aunque se pueden modificar más adelante desde un fichero en la raíz del proyecto llamado“.env”.
- Durante la instalación será necesario dar una API KEY de una pagina en la que te tienes que registrar y un token de CESIUM para disponer de todos sus mapas.

Para conectar estos datos a Beluga he creado un script de Python [api_url.py](./api_url.py), que levanta un mini servidor web en local con Flask. A través de sockets se conecta a la IP y puertos de arriba de JSON. La función que recibe por ese socket (`data_receiver`) está en un hilo separado para que se encargue solo de recibir los datos de la antena ADS-B. Esta función guarda en un buffer global del script los datos. Otra función es la que se encarga de sacar los datos a la web local (`collect_data`). Esta función también va borrando los datos ya leídos para no saturar el buffer.

Por otro lado, estoy ahora implementando la funcionalidad del simulador, que crea aviones que no existen con las coordenadas deseadas. Por el momento está puesto sin sentido con randoms para probar que se pinten en el mapa de Beluga, más adelante deberían tener una ruta lógica.

Para ejecutar simplemente se ejecuta el fichero de Python y luego Beluga con `sudo ./run.sh run`

Resultado: ahora mismo, en Beluga conectado a la antena local se muestran entre 15 y 20 aviones. Antes, cuando no estaba tan optimizado el script, solo se veían alrededor de 5. Creo que como está ahora saca todos los que detecta la antena, pero es posible que se esté perdiendo algún dato aún. Por una prueba simple que hice, el router envía 15-20 aviones por segundo, así que parece que al menos está cogiendo la mayoría.

# Development

Ver [dev](./doc/dev.md)

# Estructura de directorios

  - [BelugaProject](./BelugaProject/)

    El código del proyecto en el que está basado, añadido como submodule

  - [envs](./envs/)

    Directorio con Docker compose environments para distintas configuraciones

  - [doc](./doc/)

     Documentación del proyecto




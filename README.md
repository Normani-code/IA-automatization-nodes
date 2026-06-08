# IA-nodes 🧠🔗

¡Bienvenido a **IA-nodes**! Esta es una plataforma interactiva y visual para la creación y ejecución de flujos de trabajo (pipelines) basados en nodos. Permite diseñar arquitecturas de procesamiento de texto e instrucciones que se ejecutan localmente utilizando el modelo de lenguaje de última generación **Gemma 3 (4B)**.

El sistema cuenta con un editor visual intuitivo en el Frontend (React + React Flow) y un potente motor de ejecución en el Backend (FastAPI + Python + Llama.cpp) que procesa los flujos de manera síncrona, validando que el gráfico sea un Grafo Acíclico Dirigido (DAG) y resolviendo las dependencias de los nodos.

---

## 🚀 Guía Paso a Paso para la Ejecución

Sigue estos sencillos pasos para configurar y ejecutar **IA-nodes** en tu máquina local junto al modelo **Gemma 3**.

### Requisitos Previos
Asegúrate de tener instalado en tu sistema:
- **Node.js** (versión 16 o superior) y **npm**.
- **Python** (versión 3.8 o superior) y **pip**.
- Herramientas de compilación de C/C++ (necesarias para instalar `llama-cpp-python` de forma nativa).

---

### Paso 1: Configurar e Instalar el Backend (FastAPI)

1. Abre una terminal (o PowerShell en Windows) y navega a la carpeta del backend:
   ```bash
   cd backend
   ```

2. (Recomendado) Crea y activa un entorno virtual de Python para mantener las dependencias limpias:
   ```powershell
   # En Windows:
   python -m venv venv
   .\venv\Scripts\activate
   ```

3. Instala las dependencias necesarias:
   ```bash
   pip install -r requirements.txt
   ```
   *Nota: Si encuentras problemas compilando `llama-cpp-python`, asegúrate de tener las herramientas de desarrollo de C++ instaladas en tu sistema (como Visual Studio Build Tools en Windows).*

---

### Paso 2: Descargar el Modelo Gemma 3

El backend incluye un script automatizado para descargar de forma segura el modelo **Gemma 3 4B (Q2_K GGUF)** directamente desde Hugging Face.

1. Estando en la carpeta `backend` y con tu entorno virtual activo, ejecuta:
   ```bash
   python download_model.py
   ```
2. Espera a que la descarga finalice al 100%. El modelo se guardará en la ruta `backend/models/gemma-3-4b-it-Q2_K.gguf`.

---

### Paso 3: Iniciar el Servidor del Backend

1. Desde la carpeta `backend` (con el entorno virtual activo), inicia el servidor FastAPI usando `uvicorn`:
   ```bash
   uvicorn main:app --reload
   ```
2. Verás un mensaje indicando que el backend está corriendo en:
   `http://localhost:8000`

   *(Si el modelo Gemma se descargó correctamente en el Paso 2, verás en la consola la confirmación de que el modelo se cargó satisfactoriamente).*

---

### Paso 4: Configurar e Iniciar el Frontend (React)

1. Abre una nueva terminal en la raíz del proyecto y navega a la carpeta `frontend`:
   ```bash
   cd frontend
   ```

2. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Inicia la aplicación React en modo de desarrollo:
   ```bash
   npm start
   ```

4. Automáticamente se abrirá tu navegador web en:
   `http://localhost:3000`

---

## 🎨 ¿Cómo usar IA-nodes junto a Gemma 3?

1. **Diseña tu Flujo**: En el canvas de **IA-nodes**, puedes arrastrar y conectar distintos tipos de nodos desde la barra superior:
   - **Custom Input**: Define una variable de entrada con un texto inicial.
   - **Text**: Crea plantillas de texto dinámicas. Si encierras un nombre entre llaves dobles (por ejemplo, `{{mi_variable}}`), el nodo creará automáticamente un conector de entrada para esa variable.
   - **LLM**: El nodo central que se conecta al modelo local **Gemma 3**. Puedes enviarle instrucciones de sistema (System Instructions) y un prompt de usuario.
   - **Custom Output**: Define el punto final del flujo donde se guardará la respuesta procesada.
2. **Conecta los Nodos**: Une la salida de un nodo con la entrada de otro arrastrando los conectores.
3. **Ejecuta el Pipeline**: Haz clic en el botón **Run Pipeline** (Ejecutar Pipeline) en la parte superior derecha.
4. **Visualiza los Resultados**: El backend validará que el flujo no contenga ciclos (DAG) y procesará los datos secuencialmente usando **Gemma 3**. Serás redirigido automáticamente a la pestaña de **Outputs** donde verás el log del servidor y los resultados asignados a cada variable de salida. Puedes guardar y cargar tus pipelines favoritos en la pestaña **My Pipelines**.

---

## 🛠️ Modos de Ejecución del LLM

- **Modo Real (Gemma 3)**: Si tienes instalado `llama-cpp-python` y has descargado el archivo `.gguf` en `backend/models/`, el backend cargará el modelo real en memoria para generar las respuestas.
- **Modo Simulación**: Si no tienes el modelo descargado, el backend utilizará un simulador inteligente que responde simulando el comportamiento de Gemma 3, permitiéndote probar la lógica de la interfaz sin consumir recursos de hardware.

---

## 🐳 Despliegue con Docker y Docker Compose

Si prefieres ejecutar y desplegar la aplicación de manera contenerizada (ideal para entornos de staging o producción), puedes usar Docker. 

### Requisitos previos:
- Tener instalado **Docker** y **Docker Compose**.

### Instrucciones de despliegue:

1. **Compilar y levantar la aplicación**:
   En la raíz del proyecto, ejecuta el siguiente comando:
   ```bash
   docker compose up --build
   ```

2. **Acceder a la aplicación**:
   - **Frontend**: Abre `http://localhost` (puerto 80).
   - **Backend**: Disponible en `http://localhost:8000`.

### Notas sobre el contenedor:
- **Descarga automática**: El contenedor del backend verificará automáticamente si el modelo Gemma existe en la ruta de volúmenes. Si no existe, iniciará la descarga en segundo plano antes de arrancar el servidor FastAPI.
- **Volumen Persistente**: Se mapea la carpeta `./backend/models` del host al contenedor para persistir el archivo `.gguf`, evitando tener que volver a descargar el modelo de 2GB+ cada vez que reinicies los contenedores.

#### Fast instalation
### Backend:
cd backend
pip install -r requirements.txt
python download_model.py
uvicorn main:app --reload

### Frontend:
cd frontend
npm install
npm start

### Docker:
docker compose up --build


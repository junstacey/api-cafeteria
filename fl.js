function readUsers(callback) {
  // Leemos el archivo como texto (utf8).
  readFile(filePath, 'utf8', (err, data) => {
    // Si ocurre un error (por ejemplo, el archivo no existe o no se puede leer),
    // mostramos el error y ejecutamos el callback pasándole un array vacío.
    // Así "no rompemos" el flujo del programa.
    if (err) {
      console.error('Error al leer usuarios:', err);
      callback([]); // Enviamos un array vacío para que el resto del código no falle.
      return; // Terminamos la ejecución de esta función.
    }

    // Si todo va bien, convertimos el texto JSON a un array de objetos JavaScript.
    const users = JSON.parse(data);
    callback(users); // Llamamos a la función callback pasando los usuarios.
  });
}
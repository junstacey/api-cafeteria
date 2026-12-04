//CHALLENGE: “Callback Hell”
// ============================================
// Mostrar tres mensajes, uno después del otro, usando setTimeout:
//
// 1️⃣ "Preparando..."
// 2️⃣ "Cargando datos..."
// 3️⃣ "Listo!"
//
// 👉 Pista: cada mensaje debe mostrarse *después* del anterior.
// (Sugerencia: usá callbacks anidados.)
// ============================================
// SPOILER:

 function showMessages() {
      setTimeout(() => {
   console.log("Preparando...");
   setTimeout(() => {
      console.log("Cargando datos...");
      setTimeout(() => {
        console.log("Mmmmm...");
        setTimeout(() => {
   console.log("Espera un ratito...");
   setTimeout(() => {
      console.log("Esta tomando más de lo que esperamos...");
      setTimeout(() => {
        console.log("Un segundo...");
        setTimeout(() => {
   console.log("...");
   setTimeout(() => {
      console.log("Vaya...");
      setTimeout(() => {
        console.log("Listo...");
     }, 1000);
    }, 1000);
   }, 1000);
   }, 1000);
    }, 1000);
   }, 1000);
   }, 1000);
    }, 1000);
   }, 1000);
 }
 showMessages();

// Reflexión:
// ¿Qué pasaría si tuviéramos 5 o 10 pasos más?
// Este tipo de código anidado se llama “callback hell” (infierno de callbacks).
// En el próximo archivo, veremos cómo las PROMESAS lo simplifican.








async function showData() {
   
   
}
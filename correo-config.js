// Envío del código de verificación por correo (EmailJS, https://www.emailjs.com).
// Cuando estos tres datos estén llenos, el código llega al correo de la persona.
// Mientras estén vacíos, el sitio muestra el código en pantalla.
// La clave pública de EmailJS está hecha para ir en una página web; no es una contraseña.
window.NL_CORREO = {
  servicio: "",   // Service ID, por ejemplo "service_abc123"
  plantilla: "",  // Template ID, por ejemplo "template_xyz789"
  clave: ""       // Public Key, en Account > General
};

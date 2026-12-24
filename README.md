# GUAU · Rosario

Red social hiperlocal para Rosario: la gente que saca al perro ve qué perros están ahora en su plaza, entra al chat de la plaza y se saluda si los dos están ahí. El perro es el permiso para hablar.

**Demo local, sin login real.** Todo se guarda en el navegador (`localStorage`). Los perros, chats y fotos son de ejemplo.

## Qué se puede mostrar
- **Portada:** logo de huesito, GUAU, "Esta tarde hay perros en tu plaza. Acá ves cuáles, y hablás con quien los trajo.", foto de dos perros jugando, cuatro tarjetas (Quién está ahora / Chat de la plaza / Cómo está el día / El saludo) y el formulario con **Sumá a tu perro** y **Completar con un ejemplo** (Ana / Tobi / Golden / Independencia).
- **Mapa:** Rosario con el río Paraná al este y 9 plazas reales en posición relativa. Cada pin muestra cuántos perros hay ahora; las plazas con perros laten.
- **Plaza:** perros presentes (foto, tamaño, energía, insignias), **Saludar** si los dos están en la plaza, **Cómo está el día** firmado por el perro que lo subió, y **Chat de la plaza** solo para quienes están.
- **Yo:** perfil, insignias (Colaborador / Habitual / Del mes), fundadores de plaza y costos transparentes para patrocinadores.

## Técnica
HTML, CSS y JavaScript sin build. Imágenes locales en `assets/`.

```bash
python3 -m http.server 8000
```

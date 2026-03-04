# 🖥️ Sistema de Alquiler de Equipos

## 📌 Descripción del Proyecto

Este proyecto es una aplicación web desarrollada en HTML, CSS y JavaScript que permite simular el proceso de alquiler de equipos tecnológicos.

El sistema valida la información ingresada por el usuario, calcula el costo total del alquiler según las condiciones seleccionadas y genera un resumen detallado de la factura.

---

## 🎯 Funcionalidades

✔ Registro de datos del cliente  
✔ Validación de campos obligatorios  
✔ Validación de correo electrónico (debe contener @ y .)  
✔ Validación de teléfono (exactamente 10 dígitos numéricos)  
✔ Control de números negativos  
✔ Cálculo automático del total de alquiler  
✔ Recargo del 2% por cada día extra  
✔ Ajuste del 5% dependiendo del tipo de servicio  
✔ Generación de resumen mediante alerta  

---

## 🧮 Lógica de Cálculo

- Precio base por día: **$35.000**
- Mínimo de equipos: **2**
- Recargo del **5%** si el servicio es fuera de la ciudad
- Descuento del **5%** si es dentro del establecimiento
- Recargo adicional del **2% por cada día extra**

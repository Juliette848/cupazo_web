# Funcionalidades de la Aplicación Móvil - Cupazo

## 📱 Descripción General

La aplicación móvil de Cupazo está orientada principalmente a **Buyers (Compradores)** que buscan aprovechar ofertas colaborativas. Los usuarios pueden explorar ofertas, formar grupos, hacer match con otros compradores y completar compras colaborativas.

---

## 🔐 1. Autenticación y Registro

### 1.1 Registro de Usuario
- **Registro con Email/Contraseña**
  - Validación de email
  - Contraseña segura (mínimo 8 caracteres)
  - Confirmación de contraseña
  
- **Registro con OAuth** (opcional)
  - Google
  - Facebook
  - Apple (iOS)

- **Datos Iniciales**
  - Nombre completo
  - Email
  - Ciudad de residencia
  - Dirección base (para calcular distancias)
  - Permisos de ubicación (GPS para lat/lng)

### 1.2 Inicio de Sesión
- Login con email/contraseña
- Login con OAuth
- Recordar sesión
- Recuperación de contraseña

### 1.3 Verificación
- Verificación de email
- Código de verificación por SMS (opcional)

---

## 🏠 2. Pantalla Principal (Home)

### 2.1 Feed de Ofertas
- **Listado de Ofertas Activas**
  - Cards con imagen, título, precio, categoría
  - Badge de tipo de oferta (2x1, 3x2, etc.)
  - Distancia desde ubicación del usuario
  - Tiempo restante de la oferta
  - Número de personas necesarias para activar

- **Filtros Rápidos**
  - Por categoría (Comida, Ropa, Tecnología, Hogar, etc.)
  - Por distancia (1km, 5km, 10km, 20km+)
  - Por tipo de oferta (2x1, 3x2, Precio por grupo)
  - Por precio (rangos)

- **Ordenamiento**
  - Más cercanas
  - Más populares
  - Más recientes
  - Mejor precio
  - Recomendadas para ti (IA)

### 2.2 Búsqueda
- Barra de búsqueda
- Búsqueda por texto (título, descripción)
- Búsqueda por categoría
- Historial de búsquedas
- Sugerencias de búsqueda

### 2.3 Recomendaciones Personalizadas (IA)
- Ofertas ordenadas según perfil del usuario
- Basado en:
  - `user_activity` (vistas, clics previos)
  - `deal_interests` (intereses guardados)
  - `feature_embeddings` (gustos del usuario)
  - Ubicación y distancia
  - Categorías preferidas

---

## 📋 3. Detalle de Oferta

### 3.1 Información de la Oferta
- **Imagen principal** (galería si hay múltiples)
- **Título y descripción completa**
- **Precio y tipo de oferta**
  - Precio total
  - Precio por persona
  - Ahorro estimado
  
- **Detalles del vendedor**
  - Nombre del negocio
  - Calificación/confiabilidad
  - Ubicación del negocio
  - Mapa con ubicación
  
- **Información del grupo**
  - Tamaño máximo del grupo
  - Personas necesarias para activar
  - Tiempo restante para unirse

### 3.2 Acciones del Usuario
- **"Me Interesa"** → Crea registro en `deal_interests` con `status = 'interested'`
- **"Quizás"** → Crea registro en `deal_interests` con `status = 'maybe'`
- **"Unirme a Grupo"** → Ver grupos disponibles o crear nuevo
- **Compartir oferta** (WhatsApp, Facebook, etc.)

### 3.3 Tracking de Actividad
- Registrar `user_activity` con:
  - `event_type = 'view_deal'`
  - `source = 'mobile_app'`
  - `metadata = { screen: 'deal_detail', deal_id, category }`

---

## 👥 4. Gestión de Grupos

### 4.1 Ver Grupos Disponibles
- **Listado de grupos activos** para una oferta
  - Estado del grupo (abierto, casi lleno, lleno)
  - Miembros actuales (avatares)
  - Espacios disponibles
  - Tiempo restante para completar
  
- **Filtros**
  - Solo grupos con espacios
  - Grupos cercanos a mi ubicación
  - Grupos con usuarios confiables

### 4.2 Crear Nuevo Grupo
- Botón "Crear Grupo"
- Confirmación de creación
- El usuario se convierte en `owner` del grupo
- Se crea registro en `match_groups` con `status = 'open'`
- Se crea registro en `match_group_members` con `role = 'owner'`

### 4.3 Unirse a Grupo Existente
- Seleccionar grupo disponible
- Confirmar unión
- Se crea registro en `match_group_members` con `role = 'member'`
- Actualizar `deal_interests.status = 'joined_group'`

### 4.4 Abandonar Grupo
- Botón "Abandonar Grupo"
- Confirmación
- Eliminar registro de `match_group_members`
- Si era el owner y hay otros miembros, transferir ownership

### 4.5 Estado del Grupo
- **Open**: Aún se pueden unir personas
- **Full**: Grupo completo, listo para pagar
- **Completed**: Compra completada
- **Cancelled**: Grupo cancelado

---

## 💬 5. Chat de Grupo

### 5.1 Mensajería en Tiempo Real
- **Lista de mensajes**
  - Mensajes de usuarios (nombre, avatar, timestamp)
  - Mensajes del sistema (notificaciones automáticas)
  - Indicador de mensajes leídos/no leídos
  
- **Enviar mensajes**
  - Campo de texto
  - Botón enviar
  - Timestamp automático
  - Guardar en `group_messages`

### 5.2 Notificaciones del Sistema
- "Usuario X se unió al grupo"
- "El grupo está completo, procede al pago"
- "Falta 1 persona para completar el grupo"
- "El grupo fue cancelado"

### 5.3 Información del Grupo
- Lista de miembros con:
  - Nombre
  - Avatar
  - Reliability score
  - Rol (owner/member)
  - Dirección de entrega (si aplica)

---

## 🤝 6. Matching con Otros Usuarios (IA)

### 6.1 Recomendaciones de Match
- **Pantalla de "Encuentra Compañeros"**
  - Lista de usuarios recomendados para hacer match
  - Basado en `match_recommendations`:
    - Distancia (`distance_km`)
    - Similitud de gustos (`similarity`)
    - Confiabilidad (`reliability_score`)
    - Ranking (`rank`)

### 6.2 Perfil de Usuario Recomendado
- Nombre
- Avatar
- Distancia
- Score de confiabilidad
- Intereses similares
- Ofertas en común que les gustan

### 6.3 Acciones de Match
- **"Invitar a Grupo"** → Enviar invitación al usuario
- **"Ver Perfil"** → Ver más detalles
- **"Pasar"** → Omitir recomendación

### 6.4 Grupos Cercanos
- Ver grupos de otras ofertas cercanas
- Sugerir unirse a grupos existentes en lugar de crear nuevos

---

## 💳 7. Proceso de Pago

### 7.1 Checkout
- **Resumen de la compra**
  - Oferta seleccionada
  - Precio total
  - Precio por persona
  - Comisión de plataforma (`platform_fee`)
  - Costo de entrega (`delivery_fee`) si aplica
  - Total a pagar

### 7.2 Información de Entrega
- Dirección de entrega (usar dirección base o nueva)
- Seleccionar ubicación en mapa
- Notas de entrega (opcional)
- Guardar en `match_group_members.delivery_address`

### 7.3 Métodos de Pago
- **Tarjeta de crédito/débito** (Stripe)
- **Billetera digital** (opcional)
- **Efectivo** (si el vendedor lo permite)

### 7.4 Confirmación de Pago
- Procesar pago con Stripe
- Crear registro en `transactions`:
  - `match_group_id`
  - `payer_user_id`
  - `amount_total`
  - `platform_fee`
  - `delivery_fee`
  - `payment_status = 'paid'`
  - `stripe_payment_id`

### 7.5 Estado de Pago
- **Pending**: Pago pendiente
- **Paid**: Pago completado
- **Failed**: Pago fallido
- Notificaciones push cuando cambia el estado

---

## 📊 8. Mis Grupos

### 8.1 Lista de Mis Grupos
- **Grupos Activos**
  - Grupos donde el usuario es miembro
  - Estado actual (open, full, completed)
  - Progreso (X/Y personas)
  - Acción rápida (chat, pagar, etc.)

- **Grupos Completados**
  - Historial de grupos completados
  - Información de entrega
  - Estado de la transacción

- **Grupos Cancelados**
  - Historial de grupos cancelados
  - Razón de cancelación

### 8.2 Detalle de Mi Grupo
- Información completa del grupo
- Lista de miembros
- Chat del grupo
- Estado del pago
- Información de entrega

---

## ❤️ 9. Ofertas Guardadas

### 9.1 Lista de Intereses
- **"Me Interesa"** (`deal_interests.status = 'interested'`)
- **"Quizás"** (`deal_interests.status = 'maybe'`)
- Filtros por categoría
- Ordenar por fecha o relevancia

### 9.2 Acciones
- Ver detalle de oferta
- Eliminar de guardados
- Cambiar estado (de "quizás" a "me interesa")
- Ver si hay grupos disponibles

---

## 👤 10. Perfil de Usuario

### 10.1 Información Personal
- **Editar Perfil**
  - Nombre
  - Email
  - Ciudad
  - Dirección base
  - Foto de perfil/avatar
  - Actualizar `users` table

### 10.2 Estadísticas
- **Reliability Score** (1-5)
  - Basado en comportamiento:
    - Grupos completados vs cancelados
    - Pagos completados
    - Reportes recibidos
  
- **Historial de Actividad**
  - Ofertas vistas
  - Grupos creados/unión
  - Compras completadas
  - Intereses mostrados

### 10.3 Configuración
- **Notificaciones**
  - Push notifications
  - Email notifications
  - Notificaciones de grupos
  - Notificaciones de matches
  
- **Privacidad**
  - Visibilidad del perfil
  - Compartir ubicación
  - Mostrar reliability score

- **Seguridad**
  - Cambiar contraseña
  - Cerrar sesión
  - Eliminar cuenta

---

## 🔔 11. Notificaciones Push

### 11.1 Tipos de Notificaciones
- **Grupos**
  - "Nuevo grupo disponible para [Oferta]"
  - "Te falta 1 persona para completar el grupo"
  - "Tu grupo está completo, procede al pago"
  - "Alguien se unió a tu grupo"
  - "Tu grupo fue cancelado"

- **Matches**
  - "Tienes nuevas recomendaciones de match"
  - "Usuario X quiere hacer match contigo"

- **Ofertas**
  - "Nueva oferta cerca de ti"
  - "Oferta guardada está por expirar"
  - "Hay un grupo disponible para [Oferta que te interesa]"

- **Pagos**
  - "Pago completado exitosamente"
  - "Pago fallido, intenta nuevamente"
  - "Tu pedido está en camino"

- **Sistema**
  - "Bienvenido a Cupazo"
  - "Actualiza tu perfil para mejores recomendaciones"

### 11.2 Configuración de Notificaciones
- Activar/desactivar por tipo
- Horarios de silencio
- Frecuencia de notificaciones

---

## 🗺️ 12. Mapa y Ubicación

### 12.1 Mapa de Ofertas
- Vista de mapa con ofertas cercanas
- Pines en el mapa por categoría
- Al tocar un pin, ver preview de oferta
- Navegación a ubicación del negocio

### 12.2 Selección de Ubicación
- Seleccionar dirección en mapa
- Búsqueda de direcciones
- Guardar direcciones favoritas
- Usar ubicación actual

### 12.3 Cálculo de Distancias
- Distancia desde ubicación del usuario
- Tiempo estimado de viaje
- Filtro por radio de distancia

---

## 🔍 13. Búsqueda Avanzada

### 13.1 Filtros
- **Categoría**: Comida, Ropa, Tecnología, Hogar, Otros
- **Distancia**: 1km, 5km, 10km, 20km, 50km+
- **Precio**: Rangos personalizables
- **Tipo de oferta**: 2x1, 3x2, Precio por grupo
- **Estado**: Activas, Próximas, Por expirar
- **Vendedor**: Por confiabilidad del vendedor

### 13.2 Resultados
- Lista de ofertas filtradas
- Contador de resultados
- Ordenar resultados
- Guardar búsqueda

---

## 📈 14. Historial y Actividad

### 14.1 Historial de Compras
- Lista de transacciones completadas
- Detalles de cada compra:
  - Oferta
  - Grupo
  - Fecha
  - Monto pagado
  - Estado de entrega
  
### 14.2 Actividad Reciente
- Ofertas vistas
- Intereses mostrados
- Grupos unidos/creados
- Búsquedas realizadas

---

## 🎯 15. Funcionalidades de IA

### 15.1 Recomendaciones Personalizadas
- **Algoritmo de ranking** basado en:
  - `user_activity` (historial de vistas/clics)
  - `deal_interests` (intereses guardados)
  - `feature_embeddings` (perfil de gustos del usuario)
  - Ubicación y distancia
  - Similitud con ofertas que le gustaron

### 15.2 Matching Inteligente
- **Sugerencias de usuarios** para hacer match:
  - Basado en `match_recommendations`
  - Considera distancia, similitud, confiabilidad
  - Ranking de mejores candidatos

### 15.3 Ofertas Similares
- "Ofertas parecidas a esta"
- Basado en `feature_embeddings` de deals
- Cálculo de similitud vectorial

### 15.4 Optimización de Búsqueda
- Búsqueda semántica (si se implementa)
- Autocompletado inteligente
- Sugerencias de búsqueda

---

## 🛒 16. Carrito y Wishlist (Opcional)

### 16.1 Wishlist
- Guardar ofertas para después
- Organizar por categorías
- Notificaciones de cambios de precio
- Compartir wishlist

### 16.2 Comparar Ofertas
- Comparar múltiples ofertas
- Comparar precios, distancias, grupos disponibles

---

## 📱 17. Funcionalidades Técnicas

### 17.1 Sincronización en Tiempo Real
- **Supabase Realtime** para:
  - Actualización de grupos en tiempo real
  - Nuevos mensajes en chat
  - Cambios en estado de grupos
  - Nuevas ofertas disponibles
  - Actualización de matches

### 17.2 Offline Mode (Opcional)
- Cache de ofertas vistas
- Sincronización cuando vuelve conexión
- Modo offline básico

### 17.3 Performance
- Lazy loading de imágenes
- Paginación de listas
- Cache inteligente
- Optimización de queries

### 17.4 Tracking y Analytics
- Registrar `user_activity` para:
  - Vistas de ofertas (`view_deal`)
  - Clics en ofertas (`click_deal`)
  - Búsquedas (`search`)
  - Unión a grupos (`join_group`)
  - Abandono de grupos (`leave_group`)
  - Vistas de categorías (`view_category`)

---

## 🎨 18. UI/UX Específicas Móviles

### 18.1 Navegación
- Bottom navigation bar
- Tabs principales:
  - Home (Ofertas)
  - Grupos
  - Chat
  - Perfil
  
### 18.2 Gestos
- Swipe para acciones rápidas
- Pull to refresh
- Swipe para eliminar/archivar

### 18.3 Animaciones
- Transiciones suaves
- Loading states
- Skeleton screens
- Micro-interacciones

### 18.4 Accesibilidad
- Soporte para lectores de pantalla
- Tamaños de fuente ajustables
- Contraste adecuado
- Navegación por teclado

---

## 🔒 19. Seguridad y Privacidad

### 19.1 Autenticación Segura
- Tokens JWT
- Refresh tokens
- Sesiones seguras

### 19.2 Protección de Datos
- Encriptación de datos sensibles
- Permisos de ubicación opcionales
- Política de privacidad
- Términos y condiciones

### 19.3 Reportes
- Reportar ofertas inapropiadas
- Reportar usuarios
- Bloquear usuarios

---

## 📋 20. Checklist de Implementación

### Fase 1: MVP (Mínimo Producto Viable)
- [ ] Autenticación (registro/login)
- [ ] Feed de ofertas
- [ ] Detalle de oferta
- [ ] Crear/unirse a grupos
- [ ] Chat básico de grupo
- [ ] Proceso de pago básico
- [ ] Perfil de usuario básico

### Fase 2: Funcionalidades Core
- [ ] Matching con IA
- [ ] Recomendaciones personalizadas
- [ ] Notificaciones push
- [ ] Mapa de ofertas
- [ ] Búsqueda avanzada
- [ ] Historial de compras

### Fase 3: Mejoras y Optimización
- [ ] Offline mode
- [ ] Mejoras de IA
- [ ] Analytics avanzado
- [ ] Wishlist
- [ ] Comparar ofertas
- [ ] Social features

---

## 📚 Tablas de Base de Datos Utilizadas

### Principales
- `users` - Perfil de usuario
- `deals` - Ofertas disponibles
- `match_groups` - Grupos formados
- `match_group_members` - Miembros de grupos
- `deal_interests` - Intereses en ofertas
- `transactions` - Pagos realizados
- `group_messages` - Mensajes en grupos
- `user_activity` - Tracking de actividad
- `match_recommendations` - Recomendaciones de match
- `feature_embeddings` - Embeddings para IA

---

**Última actualización**: Noviembre 2024  
**Versión**: 1.0.0


# Modelo de datos inicial propuesto

Las entidades previstas son usuario, organización, membresía y marca. Una membresía vincula un usuario a una organización con un rol; una marca pertenece a una organización. Se requieren restricciones únicas para correo normalizado y para cada par usuario-organización, claves foráneas y fechas de creación y modificación.

Todas las operaciones sobre marcas deben comprobar la membresía y permisos en el servidor. Las tablas y migraciones aún no están implementadas; este documento describe una propuesta, no una funcionalidad existente.

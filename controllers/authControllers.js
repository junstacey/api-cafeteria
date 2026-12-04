import { supabase } from "../supabaseClient.js";

export  function checkRole(rolesPermitidos){
  return async (req, res, next) =>
{
  try {
    const token = req.headers.authorization?.replace(
      'Bearer ',
      ''
    );

    if (!token) {
      return res.status(401).json({
        error: 'No autenticado'
      });
    }

    // Validar token contra Supabase Auth
    const { data: { user }, error } =
      await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({
        error: 'Token inválido'
      });
    }

    const { data: permissions, error: permissionError } =
      await supabase
        .from('route_access')
        .select('role')
        .ilike('email', user.email);

    if (permissionError) {
      return res.status(500).json({
        error: 'Error verificando permisos'
      });
    }

    const role = permissions?.[0]?.role;

    if (!role || !rolesPermitidos.includes(role)) {
      return res.status(403).json({ error: 'No tienes permisos para realiar este acción' });
    }

    req.user = user;
    req.routeRole = role;

    next();

  } catch (error) {
    return res.status(500).json({
      error: 'Error interno'
    });
  }
 }
}
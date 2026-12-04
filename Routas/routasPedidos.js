import {Router} from 'express';

import { checkRoutePermission } from '../controllers/authControllers.js';

import {
    getPedidos,
    getPedidosPendientes,
    getPedidosCompletados,
    getPedidosId,
    createPedidos,
    updateEstadoPedidosId,
    updatePedidosId,
    deletePedidosId
} from '../controllers/pedidosControllers.js'

const router = Router ();

router.get('/', getPedidos);
router.get('/pendientes', getPedidosPendientes);
router.get('/completados', getPedidosCompletados);
router.get('/:id',getPedidosId);
router.post('/', createPedidos);
router.patch('/:id', checkRoutePermission, updateEstadoPedidosId);
router.put('/:id',  checkRoutePermission, updatePedidosId );
router.delete('/:id', checkRoutePermission, deletePedidosId);

export default router;


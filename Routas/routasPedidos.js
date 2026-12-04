import {Router} from 'express';

import {checkRole} from '../controllers/authControllers.js';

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
router.patch('/:id', checkRole(['admin', 'empleado']), updateEstadoPedidosId);
router.put('/:id',  checkRole(['admin', 'empleado']), updatePedidosId );
router.delete('/:id', checkRole(['admin']), deletePedidosId);

export default router;


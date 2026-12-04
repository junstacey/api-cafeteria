// Array de pedidos 
import {supabase} from '../supabaseClient.js'


// Recibir todos los pedidos 

export const getPedidos = async (req, res) => {
    try { 
        const { data, error } = await supabase
        .from("pedidos")
        .select("*");

        if (error) throw error;

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Error interno del navigador"});
    }
   
};


// Recibir los pedidos pendientes

export const getPedidosPendientes = async (req, res) => {
    try { 
        const { data, error } = await supabase
        .from("pedidos")
        .select("*")
        .eq("estado" , "pendiente");

        if (error) throw error;

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Error interno del navigador"});
    }
   
};

//Recibir los pedidos terminados 

export const getPedidosCompletados = async (req, res) => {
    try { 
        const { data, error } = await supabase
        .from("pedidos")
        .select("*")
        .eq("estado" , "completado");

        if (error) throw error;

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Error interno del navigador" });
    }
   
};

//Recupar un pedido por su ID

export const getPedidosId = async (req, res) => {
    try { 
        const { id } = req.params;

        const { data, error } = await supabase
        .from("pedidos")
        .eq("id" , id)
        .select()
        .maybeSingle();

        if (error) throw error;
        if(!data) {
            return res.status(404).json({error: " Pedidos no encontrado" })
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({error: "Error interno del navigador"});
    }
   
};

// crear un nuevo pedido

export const createPedidos = async (req, res) => {
    try { 
        const { cliente, item } = req.body;
        // Validar campos obligatorios
        if (!cliente || !item ) {
            return res.status(400).json({
                 error: "Todos los campos son obligatorios"
            });
        }
        
        // Validar que el campo item sea un array y no esté vacío
        if (!Array.isArray(item) || item.length === 0 ) {
            return res.status(400).json({ error: "El campo item no puede estar vacío: envia una lista de productos"});
        }
        //Validar estructura de los producctos en el array item
        if (!item.every(product =>
             product.nombre && 
             typeof product.nombre === "string"  && 
             product.nombre.trim() !== "" &&
            Number.isInteger(product.cantidad) &&
            product.cantidad > 0))
         {
            return res.status(400).json({
                error: "No existen productos con el nombre ingresado o cantidad inválida, por favor verifica el nombre del producto y la cantidad requerida"
            });
        }

        //Normalizar los nombres de los productos para comprobar su existenciua en la base de datos
        const itemNormalized = item.map(product => ({ 
            nombre: product.nombre.trim().toLowerCase(),
            cantidad: product.cantidad
        }))
        
        // Obtener los nombres de los productos del pedido
        const nombres = itemNormalized.map(product => product.nombre);

        // Consultar los productos en la base de datos (Supabase)
        const { data: productos, error: errorProductos } = await supabase
       .from("productos")
       .select("nombre, precio")
       .in("nombres", nombres);

        if (errorProductos) throw errorProductos;

        //Verificar la existencia de los productos
        if (!productos || productos.length !== nombres.length) {
            return res.status(400).json({
                error: "Uno o más productos no existen"
            });
        }

         //Verificar si los precios existen en la base de datos
         if (!productos.every(product =>
            product.precio !== null &&
            Number.isFinite(Number(product.precio)) &&
            Number(product.precio) >= 0
        )) {
            return res.status(400).json({
                error: "Uno o más productos no tienen precio válido"
            });
        }

        // Construir pedido con precios de la base de datos
        const itemsPedido = itemNormalized.map(item => {
            const producto = productos.find(
                p => p.nombre.toLowerCase() === item.nombre
            );

            return {
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: item.cantidad,
                subtotal: producto.precio * item.cantidad
            };
        });


         // totalizar el precio de los proiductos en el pedido
        const total = itemsPedido.reduce((acc, item) => acc + item.subtotal, 0);

        // Insertar el pedido en la base de datos
        const { data, error } = await supabase
        .from("pedidos")
        .insert([{ cliente, item: itemsPedido, total }])
        .select();

        if (error) throw error;
        

        res.status(201).json({message:"Pedido creado con exito", pedido: data});
        

    } catch (error) {
        res.status(500).json({ error: error.message});
    }
   
};

  
// Modificar el estado de un pedido por ID
export const updateEstadoPedidosId = async (req, res) => {
    try { 
        const { id } = req.params;

        const { data, error } = await supabase
        .from("pedidos")
        .update({ estado: "completado"})
        .eq("id" , id)
        .select()

        if (error) throw error;

        res.status(200).json({ message: "Estado del pedido actualizado"});
    } catch (error) {
        res.status(500).json({  error: "Error interno del servidor"});
    }
   
};


// Actualizar un pedido por Id

export const updatePedidosId = async (req, res) => {
    try { 
        const  {cliente, item, total } = req.body;
        const { id } = req.params;

        const { data, error } = await supabase
        .from("pedidos")
        .update(cliente, item, total )
        .eq("id" , id)
        .select()
        .maybeSingle();

        if (error) throw error;

        if(!data) {
            return res.status(404).json({error: " Pedidos no encontrado" })
        }
        res.status(200).json({message: "Pedido actualizado"});
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor"});
    }
   
};

// Eliminar un pedido por Id

export const deletePedidosId = async (req, res) => {
    try { 
        const { id } = req.params;

        const { data, error } = await supabase
        .from("pedidos")
        .delete()
        .eq("id" , id)
        .select()
        .maybeSingle();

        if (error) throw error;

        if(!data) {
            return res.status(404).json({error: " Pedidos no encontrado" })
        }
        res.status(200).json({message: "Pedido eliminado"});
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor"});
    }
   
};



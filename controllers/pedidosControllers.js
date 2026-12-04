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

        if (!cliente || !item ) {
            return res.status(400).json({
                 error: "Todos los campos son obligatorios"
            });
        }

        const { data, error } = await supabase
        .from("pedidos")
        .insert([req.body])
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
        const {cliente, item, total, estado} = req.body;
        const { id } = req.params;

        const { data, error } = await supabase
        .from("pedidos")
        .update(cliente, item, total, estado)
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



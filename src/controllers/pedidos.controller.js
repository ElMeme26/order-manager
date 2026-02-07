const { PedidosRepository } = require("../repositories/pedidos.repository")

const repo = new PedidosRepository()

function getAll(req, res) {
    return res.json(repo.getAll())
}

function getById(req, res) {
    const id = Number(req.params.id)
    const pedido = repo.getById(id)

    if (!pedido) {
        return res.status(404).json({error: 'Pedido no encontrado'})
    }

    return res.json(pedido)
}

function create(req, res) {
    const {producto, cantidad} = req.body

    if (!producto || typeof producto !== "string") {
        return res.status(400).json({error: "Producto inválido"})
    }

    const cantidadNumber = Number(cantidad)
    if (!cantidadNumber || cantidadNumber <= 0) {
        return res.status(400).json({error: "Cantidad inválida"})
    }

    const nuevo = repo.create(producto, cantidadNumber)
    return res.status(201).json(nuevo)
}

function update(req, res) {
    const id = Number(req.params.id)
    const {estado} = req.body

    const pedidoActual = repo.getById(id)

    if (!pedidoActual) {
        return res.status(404).json({error: "Pedido no encontrado"})
    }

    if (pedidoActual.estado !== "pendiente") {
        return res.status(400).json({error: "No fue posible modificar el pedido"})
    }

    const estadosValidos = ["confirmado", "cancelado"]
    if (!estadosValidos.includes(estado)) {
        return res.status(400).json({error: "Estado inválido"})
    }

    const actualizado = repo.update(id, {estado})
    return res.json(actualizado)
}

function remove(req, res) {
    const id = Number(req.params.id)
    const pedidoActual = repo.getById(id)

    if (!pedidoActual) {
        return res.status(404).json({error: "Pedido no encontrado"})
    }

    if (pedidoActual.estado !== "pendiente") {
        return res.status(400).json({error: "No fue posible eliminar el pedido"})
    }

    const ok = repo.delete(id)

    return res.status(204).send()
}

module.exports = { getAll, getById, create, update, remove}
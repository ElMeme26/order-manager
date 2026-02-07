class PedidosRepository {
    constructor() {
        this.pedidos = []
        this.nextId = 1
    }

    getAll() {
        return this.pedidos;
    }

    getById(id) {
        return this.pedidos.find(pedido => pedido.id === id);
    }

    create(producto, cantidad) {
        const nuevoPedido = {
            id: this.nextId++,
            producto,
            cantidad,
            estado: "pendiente"
        }

        this.pedidos.push(nuevoPedido)
        return nuevoPedido
    }

    update(id, data) {
        const pedido = this.getById(id)
        if (pedido) {
            if (data.estado) {
                pedido.estado = data.estado
            }

            return pedido
        }

        return null
    }

    delete(id) {
        const index = this.pedidos.findIndex(pedido => pedido.id === id)
        if (index !== -1) {
            return this.pedidos.splice(index, 1)[0]
        }

        return null
    }
}

module.exports = { PedidosRepository}